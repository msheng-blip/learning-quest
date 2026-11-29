/* Runs kids' Python in a Web Worker (Pyodide), so a never-ending loop can be stopped by ending the worker.
   Messages in:  { id, code, stdin }                          -> run once, return { id, stdout, error }
                 { id, code, tests: [{type, expect, stdin, expr}] } -> run every test, return { id, results: [...] }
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
`);
    return py;
  });
  return ready;
}

const clean = s => String(s || "").split("\n").map(l => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");

self.onmessage = async e => {
  const { id, code, stdin, tests } = e.data;
  try {
    const py = await init();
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
