"""Combine chatbot batch files into question-bank files.

    python tools/import_batches.py docs            # reads docs/<subject>-g<grade>-bNN.json
    python tools/import_batches.py docs --exclude scratchpad/verify-*.json

Writes data/<subject>-g<grade>.js (KIDS_BANK.register({...})) for every subject/grade found, merging skills
(by id), lessons (by skill), passages and items, and filling "benchmarks" with the official descriptions from
data/benchmarks-ext.js. Items listed as problems in the --exclude files are left out (with any passage that
loses all its items). Run tools/validate_bank.py afterwards.
"""
import glob, json, os, re, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
NODE = r"C:\Program Files\nodejs\node.exe" if os.name == "nt" else "node"


def benchmark_descriptions(subject, grade):
    js = ("global.window=global;global.K={};require('./js/bank.js');require('./data/benchmarks-ext.js');"
          f"const B=KIDS_BANK;console.log(JSON.stringify(Object.fromEntries(B.benchmarksFor('{subject}',{grade}).map(c=>[c,B.benchmark('{subject}',c)]))))")
    out = subprocess.run([NODE, "-e", js], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
    return json.loads(out.stdout or "{}")


def main():
    src = sys.argv[1]
    excluded = set()
    if "--exclude" in sys.argv:
        for pat in sys.argv[sys.argv.index("--exclude") + 1:]:
            for f in glob.glob(pat):
                for p in json.load(open(f, encoding="utf-8")).get("problems", []):
                    excluded.add(p["id"])
    groups = {}
    for f in sorted(glob.glob(os.path.join(src, "*-g*-b*.json"))):
        o = json.load(open(f, encoding="utf-8"))
        g = groups.setdefault((o["subject"], int(o["grade"])), {"skills": {}, "lessons": {}, "passages": {}, "items": [], "files": []})
        g["files"].append(os.path.basename(f))
        for s in o.get("skills", []): g["skills"].setdefault(s["id"], s)
        for l in o.get("lessons", []): g["lessons"].setdefault(l["skill"], l)
        for p in o.get("passages", []):
            if p.get("genre") not in ("literary", "informational", "poem"):     # e.g. "argumentative", "speech" -> nonfiction styling
                p["genre"] = "informational"
            g["passages"].setdefault(p["id"], p)
        g["items"] += o.get("items", [])
    # hand-written supplements (e.g. a skill + lesson whose batch never arrived): docs/supplements.json {"math-8": {skills, lessons}}
    sup_path = os.path.join(src, "supplements.json")
    sup = json.load(open(sup_path, encoding="utf-8")) if os.path.exists(sup_path) else {}
    for key, extra in sup.items():
        subject, grade = key.split("-")[0], int(key.split("-")[1])
        if (subject, grade) not in groups: continue
        g = groups[(subject, grade)]
        for s_ in extra.get("skills", []): g["skills"].setdefault(s_["id"], s_)
        for l in extra.get("lessons", []): g["lessons"].setdefault(l["skill"], l)
        g["files"].append("supplements.json")
    for (subject, grade), g in sorted(groups.items()):
        items = [i for i in g["items"] if i["id"] not in excluded]
        dropped = len(g["items"]) - len(items)
        used = {i.get("passage") for i in items} | {i.get("passage2") for i in items}
        passages = [p for p in g["passages"].values() if p["id"] in used]
        skill_ids = {i["skill"] for i in items}
        skills = [s for s in g["skills"].values() if s["id"] in skill_ids]
        lessons = [g["lessons"][s["id"]] for s in skills if s["id"] in g["lessons"]]
        missing_skill = sorted(skill_ids - {s["id"] for s in skills})
        bank = {"subject": subject, "grade": grade, "benchmarks": benchmark_descriptions(subject, grade),
                "skills": skills, "lessons": lessons, "passages": passages, "items": items}
        path = os.path.join(ROOT, "data", f"{subject}-g{grade}.js")
        with open(path, "w", encoding="utf-8") as fh:
            fh.write("KIDS_BANK.register(" + json.dumps(bank, ensure_ascii=False, indent=1) + ");\n")
        print(f"data/{subject}-g{grade}.js: {len(items)} items ({dropped} excluded), {len(skills)} skills, {len(lessons)} lessons, {len(passages)} passages"
              + (f" — items use skills with no skill entry: {missing_skill}" if missing_skill else ""))


if __name__ == "__main__":
    main()
