"""One-time move of progress + settings from the GitHub data repo into the Learning Quest D1 database.

Usage (from the repo root, with `gh` and `wrangler` logged in):
    python tools/migrate_github_to_d1.py            # dry run: shows what would be written
    python tools/migrate_github_to_d1.py --apply    # writes to the remote D1 database

- Strips the Anthropic key from settings (the key lives only in the Worker's secrets now).
- Only writes a document that is missing in D1 or still at version 1 (i.e. never changed by the new app),
  so it can be re-run right before switching devices over without clobbering newer data.
"""
import json, os, subprocess, sys, tempfile, time

REPO = "msheng-blip/learning-quest-data"
DB = "learning-quest"
CHUNK = 80_000                      # D1 limits one SQL statement to ~100 KB
WORKER = os.path.join(os.path.dirname(__file__), "..", "worker")
NPX = r"C:\Program Files\nodejs\npx.cmd" if os.name == "nt" else "npx"


def gh_raw(path):
    out = subprocess.run(["gh", "api", f"repos/{REPO}/contents/{path}", "-H", "Accept: application/vnd.github.raw"],
                         capture_output=True, check=True)
    return out.stdout.decode("utf-8")


def d1(sql_or_file, is_file=False):
    """Runs SQL on the remote database. SQL always goes through a file (Windows mangles quotes on the command line)."""
    path = sql_or_file
    if not is_file:
        with tempfile.NamedTemporaryFile("w", suffix=".sql", delete=False, encoding="utf-8") as f:
            f.write(sql_or_file)
            path = f.name
    try:
        out = subprocess.run([NPX, "wrangler", "d1", "execute", DB, "--remote", "--json", "--yes", "--file", path], cwd=WORKER, capture_output=True)
    finally:
        if not is_file:
            os.remove(path)
    if out.returncode:
        raise SystemExit("wrangler failed: " + (out.stderr or out.stdout).decode("utf-8", "replace")[-800:])
    text = out.stdout.decode("utf-8", "replace")
    return json.loads(text[text.index("["):])     # wrangler prints progress lines before the JSON


def d1_rows(sql):
    """Read query (no quotes allowed in sql: it goes on the command line). Returns result rows."""
    out = subprocess.run([NPX, "wrangler", "d1", "execute", DB, "--remote", "--json", "--yes", "--command", sql], cwd=WORKER, capture_output=True)
    text = out.stdout.decode("utf-8", "replace")
    if out.returncode or "[" not in text:
        raise SystemExit("wrangler failed: " + (out.stderr or out.stdout).decode("utf-8", "replace")[-800:])
    return json.loads(text[text.index("["):])[0]["results"]


def q(s):
    return "'" + s.replace("'", "''") + "'"




def merge_kid(local, remote):
    """Same rules as the app's sync (js/sync.js mergeKid): sessions by id (newest updatedAt wins),
    seen = latest, reviews = newest, active minutes = max per device, activity log = union, AI content = union."""
    by = {s["id"]: s for s in local.get("sessions", [])}
    for rs in remote.get("sessions", []):
        ls = by.get(rs["id"])
        if not ls or (rs.get("updatedAt") or 0) > (ls.get("updatedAt") or 0):
            by[rs["id"]] = rs
    local["sessions"] = sorted(by.values(), key=lambda s: s.get("startedAt") or 0)
    seen = local.setdefault("seen", {})
    for k, v in (remote.get("seen") or {}).items():
        if (seen.get(k) or 0) < v: seen[k] = v
    rev = local.setdefault("reviews", {})
    for k, v in (remote.get("reviews") or {}).items():
        if k not in rev or (rev[k].get("at") or 0) < (v.get("at") or 0): rev[k] = v
    days = local.setdefault("days", {})
    for day, subs in (remote.get("days") or {}).items():
        for sub, devs in (subs or {}).items():
            d = days.setdefault(day, {}).setdefault(sub, {})
            for dev, sec in (devs or {}).items():
                if not (d.get(dev, -1) >= sec): d[dev] = sec
    have = {(e.get("t"), e.get("ev"), e.get("dev") or "") for e in local.get("log", [])}
    local["log"] = sorted(local.get("log", []) + [e for e in remote.get("log", []) if (e.get("t"), e.get("ev"), e.get("dev") or "") not in have], key=lambda e: e.get("t") or 0)[-6000:]
    for k in ("aiItems", "aiPassages", "aiLessons", "aiWriting", "aiSetups", "chats"):
        merged = dict(remote.get(k) or {}); merged.update(local.get(k) or {}); local[k] = merged
    local["stars"] = sum(s.get("stars") or 0 for s in local["sessions"])
    return local


def merge_into_d1(keys):
    """--merge: combine the GitHub copy into what's already in D1 (for docs the new app has already changed)."""
    sql = []
    for key in keys:
        if key == "settings": continue                         # the new site's settings are the ones in use
        gh = json.loads(gh_raw(key + ".json"))
        lit = "char(" + ",".join(str(ord(c)) for c in key) + ")"      # no quotes: this goes on the command line
        rows = d1_rows(f"SELECT idx, data FROM doc_chunks WHERE key = {lit} ORDER BY idx")
        meta = d1_rows(f"SELECT version FROM docs WHERE key = {lit}")
        if not rows or not meta: print(f"skip {key}: not in D1 yet (run without --merge first)"); continue
        cur = json.loads("".join(r["data"] for r in rows))
        before = {s["id"]: s.get("updatedAt") for s in cur.get("sessions", [])}
        merged = merge_kid(cur, gh)
        changed = [s["id"] for s in merged["sessions"] if before.get(s["id"]) != s.get("updatedAt")]
        if not changed: print(f"{key}: already up to date"); continue
        text = json.dumps(merged, separators=(",", ":"), ensure_ascii=False)
        parts = [text[i:i + CHUNK] for i in range(0, len(text), CHUNK)]
        v = meta[0]["version"] + 1
        sql.append(f"DELETE FROM doc_chunks WHERE family_id='default' AND key={q(key)};")
        sql.append(f"UPDATE docs SET version={v}, chunks={len(parts)}, bytes={len(text)}, updated_at={int(time.time()*1000)}, updated_by='github-merge' WHERE family_id='default' AND key={q(key)};")
        for i, p in enumerate(parts):
            sql.append(f"INSERT INTO doc_chunks (family_id,key,idx,data) VALUES ('default',{q(key)},{i},{q(p)});")
        print(f"merge {key}: {len(changed)} session(s) newer from the old site -> version {v}")
    if sql:
        d1("\n".join(sql))
        print("done")


def main(apply):
    names = [f["name"] for f in json.loads(subprocess.run(["gh", "api", f"repos/{REPO}/contents"], capture_output=True, check=True).stdout)]
    keys = [n[:-5] for n in names if n.endswith(".json") and (n == "settings.json" or n.startswith("progress-"))]
    existing = {r["key"]: r["version"] for r in d1_rows("SELECT key, version FROM docs")}
    sql = []
    for key in keys:
        data = json.loads(gh_raw(key + ".json"))
        if key == "settings" and isinstance(data.get("ai"), dict):
            data["ai"]["apiKey"] = ""
        if existing.get(key, 0) > 1:
            print(f"skip {key}: already changed by the new app (version {existing[key]})")
            continue
        text = json.dumps(data, separators=(",", ":"), ensure_ascii=False)
        parts = [text[i:i + CHUNK] for i in range(0, len(text), CHUNK)] or ["{}"]
        now = int(time.time() * 1000)
        sql.append(f"DELETE FROM doc_chunks WHERE family_id='default' AND key={q(key)};")
        sql.append(f"DELETE FROM docs WHERE family_id='default' AND key={q(key)};")
        sql.append(f"INSERT INTO docs (family_id,key,version,chunks,bytes,updated_at,updated_by) VALUES ('default',{q(key)},1,{len(parts)},{len(text)},{now},'github-migration');")
        for i, p in enumerate(parts):
            sql.append(f"INSERT INTO doc_chunks (family_id,key,idx,data) VALUES ('default',{q(key)},{i},{q(p)});")
        sessions = len(data.get("sessions", [])) if isinstance(data, dict) else 0
        print(f"{'write' if apply else 'would write'} {key}: {len(text):,} chars, {len(parts)} chunk(s){f', {sessions} sessions' if key != 'settings' else ''}")
    if apply and sql:
        with tempfile.NamedTemporaryFile("w", suffix=".sql", delete=False, encoding="utf-8") as f:
            f.write("\n".join(sql))
            path = f.name
        try:
            d1(path, is_file=True)
        finally:
            os.remove(path)
        print("done")


if __name__ == "__main__":
    if "--merge" in sys.argv:
        names = [f["name"] for f in json.loads(subprocess.run(["gh", "api", f"repos/{REPO}/contents"], capture_output=True, check=True).stdout)]
        merge_into_d1([n[:-5] for n in names if n.startswith("progress-")])
    else:
        main("--apply" in sys.argv)
