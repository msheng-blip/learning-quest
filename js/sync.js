/* Cloud sync: keeps progress + settings in a PRIVATE GitHub repo so every computer shares them.

   - The GitHub token is stored only on this device (its own localStorage key) and is never synced or published.
   - Files in the repo: settings.json, progress-<kidId>.json
   - Merging is by session id (newest update wins), so two computers can be used at the same time.
   - Pulls on startup and when a kid logs in; pushes a few seconds after any change. */
K.sync = (function () {
  const CFG_KEY = "kidsLearn.cloud";
  const API = "https://api.github.com";
  const status = { state: "off", at: 0, msg: "" };
  let timer = null, running = null, again = false;

  function cfg() {
    try { return Object.assign({ repo: K.DEFAULT_DATA_REPO || "", token: "" }, JSON.parse(localStorage.getItem(CFG_KEY) || "{}")); }
    catch (e) { return { repo: K.DEFAULT_DATA_REPO || "", token: "" }; }
  }
  function setCfg(c) { try { localStorage.setItem(CFG_KEY, JSON.stringify(c)); } catch (e) {} }
  const enabled = () => { const c = cfg(); return !!(c.token && c.repo); };

  /* ---- UTF-8 safe base64 ---- */
  function enc(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  function dec(b64) { return new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0))); }

  async function gh(path, opts = {}) {
    const c = cfg();
    const r = await fetch(`${API}/repos/${c.repo}/contents/${path}`, Object.assign({
      cache: "no-store",
      headers: Object.assign({ Authorization: `Bearer ${c.token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }, opts.headers || {}),
    }, opts.init || {}));
    return r;
  }
  function httpError(r, what) {
    if (r.status === 401) return new Error("GitHub token is invalid or expired.");
    if (r.status === 403) return new Error("GitHub token doesn't have write access to the data repo.");
    if (r.status === 404) return new Error("Data repo not found (check the repo name and token access).");
    return new Error(`${what} failed (HTTP ${r.status}).`);
  }

  async function getFile(path) {
    const r = await gh(path);
    if (r.status === 404) {
      // distinguish "file missing" from "repo missing / no access"
      const rr = await fetch(`${API}/repos/${cfg().repo}`, { headers: { Authorization: `Bearer ${cfg().token}` }, cache: "no-store" });
      if (!rr.ok) throw httpError(rr, "Repo check");
      return null;
    }
    if (!r.ok) throw httpError(r, "Download");
    const j = await r.json();
    let text = j.content ? dec(j.content) : null;
    if (text == null) { // > 1 MB: fetch raw
      const raw = await gh(path, { headers: { Accept: "application/vnd.github.raw" } });
      if (!raw.ok) throw httpError(raw, "Download");
      text = await raw.text();
    }
    return { data: JSON.parse(text), sha: j.sha };
  }

  async function putFile(path, obj, sha) {
    const body = { message: `sync ${path} ${new Date().toISOString()}`, content: enc(JSON.stringify(obj)) };
    if (sha) body.sha = sha;
    const r = await gh(path, { init: { method: "PUT", body: JSON.stringify(body) } });
    if (r.status === 409 || r.status === 422) return { conflict: true };
    if (!r.ok) throw httpError(r, "Upload");
    return { sha: (await r.json()).content.sha };
  }

  /* ---- merging (in place, so screens holding a session object keep working) ---- */
  function mergeKid(local, remote) {
    if (!remote) return;
    const resetAt = Math.max(local.resetAt || 0, remote.resetAt || 0);
    local.resetAt = resetAt || undefined;
    const byId = new Map(local.sessions.map(s => [s.id, s]));
    for (const rs of remote.sessions || []) {
      const ls = byId.get(rs.id);
      if (!ls) { local.sessions.push(rs); byId.set(rs.id, rs); }
      else if ((rs.updatedAt || 0) > (ls.updatedAt || 0)) {
        Object.keys(ls).forEach(k => { if (!(k in rs)) delete ls[k]; });
        Object.assign(ls, rs);
      }
    }
    if (resetAt) {
      for (let i = local.sessions.length - 1; i >= 0; i--) if (local.sessions[i].startedAt < resetAt) local.sessions.splice(i, 1);
    }
    local.sessions.sort((a, b) => a.startedAt - b.startedAt);
    for (const [id, t] of Object.entries(remote.seen || {})) if (!local.seen[id] || local.seen[id] < t) local.seen[id] = t;
    ["aiItems", "aiPassages", "aiLessons", "aiSetups", "chats"].forEach(k => { local[k] = Object.assign({}, remote[k] || {}, local[k] || {}); });
    local.reviews = local.reviews || {};
    for (const [k, r] of Object.entries(remote.reviews || {})) if (!local.reviews[k] || (local.reviews[k].at || 0) < (r.at || 0)) local.reviews[k] = r;
  }
  function recomputeStars(kd) {
    K.migrateStars(kd);
    kd.stars = kd.sessions.reduce((a, s) => a + (s.stars || 0), 0);
  }
  const kidFile = id => `progress-${id}.json`;

  async function syncOnce() {
    const st = K.state;
    let changed = false;
    // settings: newest wins
    const rs = await getFile("settings.json");
    if (rs && (rs.data.updatedAt || 0) > (st.settings.updatedAt || 0)) {
      Object.assign(st.settings, rs.data);
      K.migrateSettings(st.settings);
      st.settings.kids.forEach(k => K.kidData(st, k.id));
      changed = true;
    }
    if (!rs || (st.settings.updatedAt || 0) > (rs.data.updatedAt || 0)) {
      if (!st.settings.updatedAt) st.settings.updatedAt = Date.now();
      const p = await putFile("settings.json", st.settings, rs && rs.sha);
      if (p.conflict) throw Object.assign(new Error("conflict"), { conflict: true });
    }
    // progress per kid
    for (const k of st.settings.kids) {
      const kd = K.kidData(st, k.id);
      const before = JSON.stringify(kd);
      const rf = await getFile(kidFile(k.id));
      if (rf) mergeKid(kd, rf.data);
      recomputeStars(kd);
      const after = JSON.stringify(kd);
      if (after !== before) changed = true;
      if (!rf || after !== JSON.stringify(rf.data)) {
        const p = await putFile(kidFile(k.id), kd, rf && rf.sha);
        if (p.conflict) throw Object.assign(new Error("conflict"), { conflict: true });
      }
    }
    if (changed) K.saveLocal();
    return changed;
  }

  /* Run a sync (serialized). Resolves to true if local data changed. */
  async function now() {
    if (!enabled()) { status.state = "off"; return false; }
    if (running) { again = true; return running; }
    status.state = "syncing";
    running = (async () => {
      let changed = false;
      for (let attempt = 0; attempt < 3; attempt++) {
        try { changed = (await syncOnce()) || changed; status.state = "ok"; status.at = Date.now(); status.msg = ""; break; }
        catch (e) {
          if (e.conflict && attempt < 2) continue; // someone else pushed; pull again and retry
          status.state = "error"; status.msg = e.message || String(e); break;
        }
      }
      return changed;
    })();
    try { return await running; }
    finally {
      running = null;
      if (K.onSyncStatus) K.onSyncStatus(status);
      if (again) { again = false; schedule(1000); }
    }
  }

  function schedule(ms = 4000) {
    if (!enabled()) return;
    clearTimeout(timer);
    timer = setTimeout(() => now(), ms);
  }

  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && enabled()) now(); });

  return { cfg, setCfg, enabled, now, schedule, status };
})();
