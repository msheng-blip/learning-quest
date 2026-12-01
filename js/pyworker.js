/* Runs kids' Python in a Web Worker (Pyodide), so a never-ending loop can be stopped by ending the worker.
   Messages in:  { id, code, stdin }                          -> run once, return { id, stdout, error }
                 { id, code, tests: [{type, expect, stdin, expr}] } -> run every test, return { id, results: [...] }
                 { id, code, stdin, trace: true }             -> run once, recording each line: { id, steps: [{line, fn, vars, out}], stdout, error }
   input() works like real Python with piped input: the prompt is printed, the typed line is not echoed. */
importScripts("https://cdn.jsdelivr.net/pyodide/v0.28.3/full/pyodide.js");

let ready = null;
function init() {
  if (!ready) ready = loadPyodide().then(py => {
    py.runPython(`
import sys, io, builtins, traceback

class _In:
    def __init__(self, text):
        self.lines = text.split("\\n") if text else []
    def readline(self):
        if not self.lines:
            raise EOFError("Your program asked for more input than was given.")
        return self.lines.pop(0)

def _run(code, stdin, expr=None):
    out = io.StringIO()
    src = _In(stdin)
    real_out = sys.stdout
    sys.stdout = out
    def _input(prompt=""):
        out.write(str(prompt))
        return src.readline()
    ns = {"__name__": "__main__", "input": _input}
    err = None
    val = None
    try:
        exec(compile(code, "your_code.py", "exec"), ns)
        if expr:
            val = repr(eval(expr, ns))
    except Exception as e:
        tb = traceback.format_exception(type(e), e, e.__traceback__)
        # keep only the lines about the kid's own code
        keep = [l for l in tb if "your_code.py" in l or not l.startswith("  File")]
        err = "".join(keep[-4:]).strip()
    finally:
        sys.stdout = real_out
    return out.getvalue(), err, val

class _TooLong(Exception):
    pass

def _short(v):
    if isinstance(v, (bool, int, float, str, type(None), list, tuple, dict, set)):
        r = repr(v)
        return r if len(r) <= 60 else r[:57] + "..."
    return None

def _snap(d):
    o = {}
    for k, v in d.items():
        if k.startswith("_") or k == "input":
            continue
        s = _short(v)
        if s is not None:
            o[k] = s
    return o

def _trace(code, stdin, limit=400):
    import json
    out = io.StringIO()
    src = _In(stdin)
    real_out = sys.stdout
    sys.stdout = out
    def _input(prompt=""):
        out.write(str(prompt))
        return src.readline()
    ns = {"__name__": "__main__", "input": _input}
    events = []
    def snap(frame):
        v = _snap(ns)
        if frame.f_code.co_name != "<module>":
            v.update(_snap(frame.f_locals))
        return v
    def tr(frame, event, arg):
        if frame.f_code.co_filename != "your_code.py":
            return None
        if event in ("line", "return"):
            e = {"kind": event, "fid": id(frame), "line": frame.f_lineno, "fn": frame.f_code.co_name, "vars": snap(frame), "out": out.getvalue()}
            if event == "return" and e["fn"] != "<module>":
                e["ret"] = _short(arg) or "..."
            events.append(e)
            if len(events) > limit:
                raise _TooLong()
        return tr
    err = None
    try:
        c = compile(code, "your_code.py", "exec")
        sys.settrace(tr)
        exec(c, ns)
    except _TooLong:
        err = "Stopped after " + str(limit) + " steps (that's a lot of steps to watch!)."
    except Exception as e:
        tb = traceback.format_exception(type(e), e, e.__traceback__)
        keep = [l for l in tb if "your_code.py" in l or not l.startswith("  File")]
        err = "".join(keep[-4:]).strip()
    finally:
        sys.settrace(None)
        sys.stdout = real_out
    # each step = a line that just ran, with that frame's variables and the output right after it
    final = {"vars": _snap(ns), "out": out.getvalue()}
    steps, pending = [], {}
    def emit(p, after):
        steps.append({"line": p["line"], "fn": p["fn"], "vars": after["vars"], "out": after["out"]})
    for e in events:
        p = pending.pop(e["fid"], None)
        if p:
            emit(p, e)
        if e["kind"] == "line":
            pending[e["fid"]] = e
        elif "ret" in e:
            steps.append({"line": e["line"], "fn": e["fn"], "vars": e["vars"], "out": e["out"], "ret": e["ret"]})
    for p in pending.values():
        emit(p, final)
    return json.dumps(steps), out.getvalue(), err
`);
    return py;
  });
  return ready;
}

const clean = s => String(s || "").split("\n").map(l => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");

self.onmessage = async e => {
  const { id, code, stdin, tests, trace } = e.data;
  try {
    const py = await init();
    if (trace) {
      const [steps, stdout, error] = py.globals.get("_trace")(code, stdin || "").toJs();
      self.postMessage({ id, steps: JSON.parse(steps), stdout, error });
      return;
    }
    const run = py.globals.get("_run");
    if (!tests) {
      const [stdout, error] = run(code, stdin || "", null).toJs();
      self.postMessage({ id, stdout, error });
      return;
    }
    const results = tests.map(t => {
      const [stdout, error, val] = run(code, t.stdin || "", t.type === "expr" ? t.expr : null).toJs();
      const got = t.type === "expr" ? (val == null ? "" : val) : clean(stdout);
      const pass = !error && got === clean(t.expect);
      return { pass, got, expect: t.expect, error, stdin: t.stdin || "", expr: t.expr || null, stdout };
    });
    self.postMessage({ id, results });
  } catch (err) {
    self.postMessage({ id, error: "Python couldn't start: " + (err && err.message || err) });
  }
};
self.postMessage({ hello: true });
init().then(() => self.postMessage({ ready: true }), err => self.postMessage({ loadError: String(err && err.message || err) }));
