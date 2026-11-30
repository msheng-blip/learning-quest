"""Validates nightly-routine content before upload.

    python tools/check_content.py python  batch.json   # {"challenges": [...]}  — runs every solution against its tests
    python tools/check_content.py lessons batch.json   # {"lessons": [...]}
    python tools/check_content.py writing batch.json   # {"texts": [...]}

Prints ALL GOOD and exits 0, or lists every problem and exits 1.
Python tests use the app's rules: stdout tests run the whole program with stdin piped (input(prompt) prints the
prompt, the typed line is not echoed); expr tests run the program then compare repr(eval(expr)).
"""
import json, re, subprocess, sys

problems = []
def bad(id_, msg): problems.append(f"{id_}: {msg}")
clean = lambda s: "\n".join(l.rstrip() for l in str(s).split("\n")).rstrip("\n")


def run_py(code, stdin="", expr=None):
    prog = code if not expr else code + "\nprint('\\x00EXPR\\x00' + repr(" + expr + "))\n"
    try:
        p = subprocess.run([sys.executable, "-I", "-c", prog], input=stdin, capture_output=True, text=True, timeout=10)
    except subprocess.TimeoutExpired:
        return None, "timeout", None
    out, val = p.stdout, None
    if expr and "\x00EXPR\x00" in out:
        out, val = out.split("\x00EXPR\x00", 1)
        val = val.rstrip("\n")
    return out, (p.stderr.strip().splitlines()[-1] if p.returncode else None), val


def passes(code, t):
    out, err, val = run_py(code, t.get("stdin", ""), t.get("expr") if t.get("type") == "expr" else None)
    if err: return False
    got = val if t.get("type") == "expr" else clean(out)
    return got == clean(t["expect"])


def check_python(batch):
    ids = set()
    for c in batch.get("challenges", []):
        i = c.get("id")
        if not i or not re.match(r"^[\w.-]{3,40}$", i): bad(i, "bad id")
        if i in ids: bad(i, "duplicate id")
        ids.add(i)
        for f in ["title", "prompt", "starter", "hint", "solution", "explain", "concept"]:
            if not isinstance(c.get(f), str) or (f != "starter" and not c[f].strip()): bad(i, f"{f} missing")
        if not isinstance(c.get("level"), int) or not 1 <= c["level"] <= 10: bad(i, "level must be 1-10")
        tests = c.get("tests") or []
        if len(tests) < 1: bad(i, "needs at least 1 test (2+ when the program takes input or is a function)")
        for t in tests:
            if t.get("type") not in ("stdout", "expr") or not isinstance(t.get("expect"), str): bad(i, f"bad test {t}"); continue
            if t["type"] == "expr" and not t.get("expr"): bad(i, "expr test without expr")
            if not passes(c.get("solution", ""), t): bad(i, f"solution FAILS test {t}")
        if tests and all(passes(c.get("starter", ""), t) for t in tests if t.get("type") in ("stdout", "expr")):
            bad(i, "starter code passes every test (a kid could pass without coding)")


def check_lessons(batch):
    for l in batch.get("lessons", []):
        i = l.get("skill")
        if l.get("subject") not in ("math", "ela", "cs", "comp"): bad(i, "subject must be math, ela, cs or comp")
        if not i or not re.match(r"^(MA|ELA|CS|COMP)\.[\w.]+$", i): bad(i, "skill code looks wrong")
        words = len(re.sub(r"<[^>]+>", " ", l.get("html", "")).split())
        if not 100 <= words <= 400: bad(i, f"html should be 120-300 words (has {words})")
        for f in ["title", "bigIdea"]:
            if not l.get(f): bad(i, f"{f} missing")
        ex = l.get("example") or {}
        if not ex.get("problem") or not ex.get("answer") or len(ex.get("steps") or []) < 2: bad(i, "example needs problem, 2+ steps, answer")
        if len(l.get("tips") or []) < 1: bad(i, "add 1-3 tips")


def check_writing(batch):
    for t in batch.get("texts", []):
        i = t.get("id")
        if not i or not re.match(r"^[\w.-]{3,60}$", i): bad(i, "bad id")
        if t.get("genre") not in ("literary", "informational"): bad(i, "genre must be literary or informational")
        words = len(re.sub(r"<[^>]+>", " ", t.get("html", "")).split())
        if words < 140: bad(i, f"text too short ({words} words)")
        ps = t.get("prompts") or []
        if len(ps) != 2: bad(i, "needs exactly 2 prompts")
        if len({p.get("type") for p in ps}) < len(ps): bad(i, "prompts must be different types")
        for p in ps:
            pid = p.get("id")
            if p.get("type") not in ("character", "main-idea", "opinion", "explain", "narrative", "compare"): bad(pid, "bad prompt type")
            n = len(re.findall(r"[.!?](?:[\"'”’)])*(?:\s|$)", p.get("sample", "")))
            lo, hi = (3, 5) if t.get("grade", 5) <= 3 else (4, 6) if t.get("grade", 5) <= 5 else (5, 7)
            if not lo <= n <= hi + 1: bad(pid, f"sample must be {lo}-{hi} sentences for grade {t.get('grade')} (has {n})")
            for f in ["text", "skill"]:
                if not p.get(f): bad(pid, f"{f} missing")
            if not 3 <= len(p.get("lookFor") or []) <= 5: bad(pid, "lookFor needs 3-5 points")
            if not 2 <= len(p.get("tips") or []) <= 3: bad(pid, "tips needs 2-3")
            if not 3 <= len(p.get("keywords") or []) <= 8: bad(pid, "keywords needs 3-8")


if __name__ == "__main__":
    kind, path = sys.argv[1], sys.argv[2]
    data = json.load(open(path, encoding="utf-8"))
    {"python": check_python, "lessons": check_lessons, "writing": check_writing}[kind](data)
    n = len(data.get({"python": "challenges", "lessons": "lessons", "writing": "texts"}[kind], []))
    print(f"{n} {kind} item(s)")
    if problems:
        print(f"{len(problems)} PROBLEM(S):\n" + "\n".join(problems)); sys.exit(1)
    print("ALL GOOD")
