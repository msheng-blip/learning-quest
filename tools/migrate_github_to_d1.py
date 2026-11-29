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
    main("--apply" in sys.argv)
