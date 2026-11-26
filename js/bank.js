/* Question bank registry + content rendering helpers.
   Data files (data/*.js) call KIDS_BANK.register({...}). */
(function () {
  const banks = {};      // "math-5" -> bank object
  const items = {};      // id -> item
  const passages = {};   // id -> passage
  const skills = {};     // "math|MA.5.FR.2" -> skill
  const lessons = {};    // "math|MA.5.FR.2" -> lesson
  const bySkill = {};    // "math|MA.5.FR.2" -> [items]
  const benchmarks = {}; // "math|MA.5.FR.2.1" -> short description

  function register(b) {
    const key = b.subject + "-" + b.grade;
    banks[key] = b;
    (b.skills || []).forEach(s => {
      s.grade = b.grade; s.subject = b.subject;
      skills[b.subject + "|" + s.id] = s;
    });
    (b.lessons || []).forEach(l => { lessons[b.subject + "|" + l.skill] = l; });
    Object.entries(b.benchmarks || {}).forEach(([code, d]) => { benchmarks[b.subject + "|" + code] = d; });
    (b.skills || []).forEach(s => { if (!benchmarks[b.subject + "|" + s.id] && s.id.split(".").length === 5) benchmarks[b.subject + "|" + s.id] = s.name; });
    (b.passages || []).forEach(p => { p.grade = b.grade; passages[p.id] = p; });
    (b.items || []).forEach(it => {
      it.grade = b.grade; it.subject = b.subject;
      items[it.id] = it;
      const k = b.subject + "|" + it.skill;
      (bySkill[k] = bySkill[k] || []).push(it);
    });
  }

  window.KIDS_BANK = {
    register,
    has: (subject, grade) => !!banks[subject + "-" + grade],
    grades: subject => Object.values(banks).filter(b => b.subject === subject).map(b => b.grade).sort((a, b) => a - b),
    bank: (subject, grade) => banks[subject + "-" + grade],
    skillsFor: (subject, grade) => (banks[subject + "-" + grade] || { skills: [] }).skills,
    skill: (subject, id) => skills[subject + "|" + id],
    lesson: (subject, id) => lessons[subject + "|" + id],
    itemsForSkill: (subject, id) => bySkill[subject + "|" + id] || [],
    itemsForGrade: (subject, grade) => (banks[subject + "-" + grade] || { items: [] }).items,
    passagesFor: (subject, grade) => (banks[subject + "-" + grade] || { passages: [] }).passages || [],
    item: id => items[id],
    benchmark: (subject, code) => benchmarks[subject + "|" + code] || null,
    benchmarksFor: (subject, grade) => {
      const b = banks[subject + "-" + grade]; if (!b) return [];
      const codes = new Set(Object.keys(b.benchmarks || {}));
      (b.items || []).forEach(i => i.standard && codes.add(i.standard));
      return [...codes].sort((x, y) => x.localeCompare(y, undefined, { numeric: true }));
    },
    passage: id => passages[id],
  };
})();

/* ---------- rendering helpers ---------- */
window.K = window.K || {};

K.esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* {{3/4}} -> stacked fraction; {{2 3/4}} -> mixed number */
K.fmt = function (html) {
  if (html == null) return "";
  return String(html).replace(/\{\{\s*(-?\d+)?\s*(-?\d+)\s*\/\s*(\d+)\s*\}\}/g, (m, whole, n, d) =>
    (whole ? `<span class="whole">${whole}</span>` : "") +
    `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`);
};

/* Sanitize untrusted (AI-generated) HTML: drop scripts/handlers/embeds, keep basic markup + svg. */
K.sanitize = function (html) {
  const doc = new DOMParser().parseFromString(`<div>${html == null ? "" : html}</div>`, "text/html");
  doc.querySelectorAll("script,style,iframe,object,embed,link,meta,form,input,button,textarea,select").forEach(n => n.remove());
  doc.querySelectorAll("*").forEach(el => {
    [...el.attributes].forEach(a => {
      const v = a.value.trim().toLowerCase();
      if (a.name.startsWith("on") || v.startsWith("javascript:") || (a.name === "href" || a.name === "src" || a.name === "xlink:href")) el.removeAttribute(a.name);
    });
  });
  return doc.body.firstChild.innerHTML;
};

/* Render content: trusted bank HTML as-is, AI HTML sanitized. */
K.html = (s, untrusted) => K.fmt(untrusted ? K.sanitize(s) : s);

/* ---------- numeric answers ---------- */
K.parseNum = function (s) {
  if (s == null) return null;
  s = String(s).trim().replace(/[,$\s]+$/g, "").replace(/^\$/, "").replace(/,/g, "").replace(/−/g, "-").replace(/%$/, "").trim();
  let m = s.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (m) { const v = +m[2] + (+m[3]) / (+m[4]); return m[1] ? -v : v; }
  m = s.match(/^(-?\d+)\s*\/\s*(-?\d+)$/);
  if (m) return +m[2] === 0 ? null : (+m[1]) / (+m[2]);
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
  return null;
};
K.numEq = (a, b) => a != null && b != null && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

K.isCorrect = function (item, given) {
  if (given == null) return false;
  if (item.type === "mc") return given === item.answer;
  if (item.type === "multi") {
    const a = [...item.answer].sort().join(","), g = [...given].sort().join(",");
    return a === g;
  }
  if (item.type === "numeric") {
    const g = K.parseNum(given);
    if (K.numEq(g, K.parseNum(item.answer))) return true;
    return (item.accept || []).some(x => K.numEq(g, K.parseNum(x)) || String(x).trim().toLowerCase() === String(given).trim().toLowerCase());
  }
  return false;
};

K.answerText = function (item, given) {
  if (given == null || given === "") return "(no answer)";
  if (item.type === "mc") return item.choices[given] != null ? item.choices[given] : "?";
  if (item.type === "multi") return (given || []).map(i => item.choices[i]).join(" • ");
  return String(given);
};
K.correctText = item => K.answerText(item, item.answer);

K.shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
K.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
