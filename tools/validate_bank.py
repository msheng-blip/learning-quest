"""Validate Kids question-bank files.

Usage:
    python tools/validate_bank.py                 # all data/*.js bank files
    python tools/validate_bank.py data/math-g5.js # specific file(s)
Exit code 1 if any ERROR is found. WARN lines are advisory.
"""
import glob
import json
import os
import re
import sys
from collections import Counter, defaultdict
from fractions import Fraction

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WRAP = re.compile(r"^\s*KIDS_BANK\.register\(\s*(.*)\s*\)\s*;?\s*$", re.S)
STRANDS = {
    "math": {"Number Sense & Operations", "Fractions", "Algebraic Reasoning", "Measurement",
             "Geometric Reasoning", "Data & Probability"},
    "ela": {"Literary Text", "Informational Text", "Reading Across Genres", "Vocabulary", "Conventions"},
    "cs": {"Algorithms & Programming", "Computing Systems", "Data", "Networks & the Internet", "Impacts of Computing"},
    "comp": {"Clever arithmetic", "Number puzzles", "Word problems", "Logic", "Counting", "Geometry & spatial", "Patterns & sequences"},
}


def parse_num(s):
    s = str(s).strip().replace(",", "").replace("−", "-")
    m = re.fullmatch(r"(-?)(\d+)\s+(\d+)/(\d+)", s)
    if m:
        sign = -1 if m.group(1) else 1
        return sign * (int(m.group(2)) + Fraction(int(m.group(3)), int(m.group(4))))
    m = re.fullmatch(r"-?\d+/\d+", s)
    if m:
        return Fraction(s)
    if re.fullmatch(r"-?(\d+\.?\d*|\.\d+)", s):
        return Fraction(s)
    return None


def check_file(path, seen_ids):
    errs, warns = [], []
    name = os.path.basename(path)
    raw = open(path, encoding="utf-8").read()
    m = WRAP.match(raw)
    if not m:
        return [f"{name}: file must be exactly KIDS_BANK.register({{...}});"], [], None
    try:
        bank = json.loads(m.group(1))
    except json.JSONDecodeError as e:
        return [f"{name}: invalid JSON: {e}"], [], None

    E = lambda msg: errs.append(f"{name}: {msg}")
    W = lambda msg: warns.append(f"{name}: {msg}")
    subj, grade = bank.get("subject"), bank.get("grade")
    if subj not in ("math", "ela", "cs", "comp"):
        E(f"bad subject {subj!r}")
        return errs, warns, None
    if not isinstance(grade, int):
        E("grade must be int")

    skills = {s["id"]: s for s in bank.get("skills", [])}
    bmap = bank.get("benchmarks")
    if bmap is not None:
        if not isinstance(bmap, dict) or not all(isinstance(v, str) and v for v in bmap.values()):
            E("benchmarks must map code -> non-empty description")
        used_std = {i.get("standard") for i in bank.get("items", [])}
        for code in sorted(used_std - set(bmap)):
            W(f"standard {code} used by items but missing from benchmarks map")
        cnt = Counter(i.get("standard") for i in bank.get("items", []))
        for code in bmap:
            if cnt[code] < 4:
                W(f"benchmark {code} has {cnt[code]} items (want >= 4)")
    for s in bank.get("skills", []):
        for k in ("id", "strand", "name", "desc"):
            if not s.get(k):
                E(f"skill missing {k}: {s}")
        if s.get("strand") not in STRANDS[subj]:
            E(f"skill {s.get('id')} bad strand {s.get('strand')!r}")
    lessons = Counter(l.get("skill") for l in bank.get("lessons", []))
    for l in bank.get("lessons", []):
        for k in ("skill", "title", "bigIdea", "html", "example", "tips"):
            if not l.get(k):
                E(f"lesson for {l.get('skill')} missing {k}")
        ex = l.get("example") or {}
        for k in ("problem", "steps", "answer"):
            if not ex.get(k):
                E(f"lesson {l.get('skill')} example missing {k}")
        if l.get("skill") not in skills:
            E(f"lesson for unknown skill {l.get('skill')}")
    for sid in skills:
        if lessons[sid] != 1:
            E(f"skill {sid} has {lessons[sid]} lessons (need exactly 1)")

    passages = {p["id"]: p for p in bank.get("passages", [])}
    for p in bank.get("passages", []):
        for k in ("id", "title", "genre", "html"):
            if not p.get(k):
                E(f"passage missing {k}")
        if p.get("genre") not in ("literary", "informational", "poem"):
            E(f"passage {p.get('id')} bad genre")
        if p["id"] in seen_ids:
            E(f"duplicate id {p['id']}")
        seen_ids.add(p["id"])

    per_skill = defaultdict(list)
    per_passage = Counter()
    for it in bank.get("items", []):
        iid = it.get("id", "?")
        if iid in seen_ids:
            E(f"duplicate id {iid}")
        seen_ids.add(iid)
        for k in ("id", "skill", "standard", "difficulty", "type", "stem", "answer", "explain"):
            if it.get(k) in (None, "", []):
                E(f"{iid} missing {k}")
        if it.get("skill") not in skills:
            E(f"{iid} unknown skill {it.get('skill')}")
        if it.get("difficulty") not in (1, 2, 3):
            E(f"{iid} difficulty must be 1..3")
        if "passage" in it:
            if it["passage"] not in passages:
                E(f"{iid} unknown passage {it['passage']}")
            per_passage[it["passage"]] += 1
        if "passage2" in it and it["passage2"] not in passages:
            E(f"{iid} unknown passage2 {it['passage2']}")
        t = it.get("type")
        ch = it.get("choices")
        if t == "mc":
            if not isinstance(ch, list) or len(ch) != 4:
                E(f"{iid} mc needs exactly 4 choices")
            elif not isinstance(it.get("answer"), int) or not 0 <= it["answer"] < len(ch):
                E(f"{iid} mc answer index out of range")
            elif len(set(c.strip().lower() for c in ch)) != len(ch):
                E(f"{iid} duplicate choices")
        elif t == "multi":
            a = it.get("answer")
            if not isinstance(ch, list) or not 4 <= len(ch) <= 6:
                E(f"{iid} multi needs 4-6 choices")
            elif not isinstance(a, list) or len(a) < 2 or any(not isinstance(x, int) or not 0 <= x < len(ch) for x in a):
                E(f"{iid} multi answer must be list of >=2 valid indices")
            elif not re.search(r"select", it.get("stem", ""), re.I):
                W(f"{iid} multi stem should say 'Select ...'")
        elif t == "numeric":
            if parse_num(it.get("answer")) is None:
                E(f"{iid} numeric answer not parseable: {it.get('answer')!r}")
            for alt in it.get("accept", []):
                if parse_num(alt) is None and not str(alt).strip():
                    E(f"{iid} bad accept value {alt!r}")
        else:
            E(f"{iid} bad type {t!r}")
        if t in ("mc", "multi") and isinstance(ch, list):
            why = it.get("why")
            if not isinstance(why, list) or len(why) != len(ch):
                E(f"{iid} why must have one entry per choice")
            else:
                correct = {it["answer"]} if t == "mc" else set(it["answer"] if isinstance(it["answer"], list) else [])
                for i, w in enumerate(why):
                    if i not in correct and not w:
                        E(f"{iid} why[{i}] missing for wrong choice")
        if not it.get("hint"):
            W(f"{iid} no hint")
        if "{{" in it.get("stem", "") and not re.search(r"\{\{-?\d+(\s+\d+)?/\d+\}\}", it["stem"]):
            W(f"{iid} suspicious {{{{ }}}} fraction markup")
        per_skill[it.get("skill")].append(it)

    need = 6 if subj == "math" else 5
    for sid in skills:
        its = per_skill.get(sid, [])
        if len(its) < need:
            E(f"skill {sid} has {len(its)} items (need >= {need})")
        diffs = Counter(i.get("difficulty") for i in its)
        if its and (not diffs[1] or not diffs[3]):
            W(f"skill {sid} difficulty spread {dict(diffs)} (want some 1s and 3s)")
    for pid in passages:
        if per_passage[pid] < 3:
            W(f"passage {pid} only {per_passage[pid]} items")

    summary = (f"{name}: {subj} g{grade} | skills {len(skills)} | items {len(bank.get('items', []))} | "
               f"passages {len(passages)} | difficulty {dict(sorted(Counter(i.get('difficulty') for i in bank.get('items', [])).items()))}")
    return errs, warns, summary


def main():
    files = sys.argv[1:] or sorted(glob.glob(os.path.join(ROOT, "data", "*-g*.js")))
    seen, all_e, all_w = set(), [], []
    for f in files:
        e, w, s = check_file(f, seen)
        all_e += e
        all_w += w
        if s:
            print(s)
    for w in all_w:
        print("WARN ", w)
    for e in all_e:
        print("ERROR", e)
    print(f"\n{len(all_e)} errors, {len(all_w)} warnings")
    sys.exit(1 if all_e else 0)


if __name__ == "__main__":
    main()
