/* 🤖 Robot puzzles: the kid builds a program from blocks to guide a robot over every gem to the flag.

   Levels are generated from a hidden reference program, so every puzzle is solvable and the "par"
   (fewest blocks) is known. Tiers teach, in order: sequences -> turns -> loops -> loop patterns ->
   nested loops -> conditionals inside a "repeat until" loop.

   Program AST: [{op:"fwd"|"left"|"right"} | {op:"repeat", n, body:[]} | {op:"until", body:[]} |
                 {op:"ifwall", then:[], else:[]}] */
K.robot = (function () {
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];            // N E S W
  const TIERS = [
    { upTo: 3, name: "Sequences", blocks: ["fwd", "left", "right"], teach: "Put steps in the right order. The robot does exactly what you say, one step at a time." },
    { upTo: 6, name: "Turns", blocks: ["fwd", "left", "right"], teach: "Left and right turn the robot on the spot. Think: which way is it facing now?" },
    { upTo: 10, name: "Loops", blocks: ["fwd", "left", "right", "repeat"], teach: "A repeat block runs the blocks inside it again and again. Use it when you see the same steps over and over." },
    { upTo: 14, name: "Loop patterns", blocks: ["fwd", "left", "right", "repeat"], teach: "Find the pattern that repeats (like a staircase), put one copy inside a repeat, and choose how many times." },
    { upTo: 18, name: "Nested loops", blocks: ["fwd", "left", "right", "repeat"], teach: "A loop can go inside another loop. The inside loop finishes completely every time the outside loop runs once." },
    { upTo: 24, name: "Conditionals", blocks: ["fwd", "left", "right", "repeat", "until", "ifwall"], teach: "An if block lets the robot decide: IF there's a wall ahead, turn; ELSE move forward. Put it inside 'repeat until flag'." },
    { upTo: 999, name: "Challenge mix", blocks: ["fwd", "left", "right", "repeat", "until", "ifwall"], teach: "Use everything you know. Fewer blocks = more stars!" },
  ];
  const tierOf = n => TIERS.find(t => n <= t.upTo);

  /* ---------- tiny seeded random, so a level number always gives the same puzzle ---------- */
  function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909), (s ^= s >>> 16) >>> 0) / 4294967296); }
  const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));

  function count(prog) {
    return prog.reduce((a, b) => a + 1 + (b.body ? count(b.body) : 0) + (b.then ? count(b.then) : 0) + (b.else ? count(b.else) : 0), 0);
  }

  /* Run a program. Returns { trace:[{x,y,d,cell?}], ok, why }. world: {w,h,walls:Set,gems:Set,goal:"x,y",start:{x,y,d}} */
  function run(world, prog, limit = 400) {
    let { x, y, d } = world.start;
    const got = new Set(), trace = [{ x, y, d }];
    let steps = 0, fail = null;
    const key = (a, b) => a + "," + b;
    const blocked = () => { const nx = x + DX[d], ny = y + DY[d]; return nx < 0 || ny < 0 || nx >= world.w || ny >= world.h || world.walls.has(key(nx, ny)); };
    const atGoal = () => key(x, y) === world.goal;
    function exec(list) {
      for (const b of list) {
        if (fail) return;
        if (++steps > limit) { fail = "The robot got tired — too many steps. Is there a loop that never ends?"; return; }
        if (b.op === "fwd") {
          if (blocked()) { fail = "Bonk! The robot hit a wall."; trace.push({ x, y, d, bonk: true }); return; }
          x += DX[d]; y += DY[d];
          if (world.gems.has(key(x, y))) got.add(key(x, y));
          trace.push({ x, y, d });
        } else if (b.op === "left") { d = (d + 3) % 4; trace.push({ x, y, d }); }
        else if (b.op === "right") { d = (d + 1) % 4; trace.push({ x, y, d }); }
        else if (b.op === "repeat") { for (let i = 0; i < (b.n || 1) && !fail; i++) exec(b.body || []); }
        else if (b.op === "until") { let guard = 0; while (!atGoal() && !fail && guard++ < 100) { const before = steps; exec(b.body || []); if (steps === before) { fail = "The loop inside 'repeat until flag' is empty."; } } }
        else if (b.op === "ifwall") exec(blocked() ? (b.then || []) : (b.else || []));
      }
    }
    exec(prog);
    const allGems = got.size === world.gems.size;
    const ok = !fail && atGoal() && allGems;
    return { trace, ok, why: fail || (!atGoal() ? "Not at the flag yet." : !allGems ? `Collected ${got.size} of ${world.gems.size} gems.` : "") };
  }

  /* ---------- level generation from a reference program ---------- */
  function pathOf(prog, start) {
    // walk the reference program on an unbounded grid; return visited cells in order
    let { x, y, d } = start;
    const cells = [[x, y]];
    (function exec(list) {
      for (const b of list) {
        if (b.op === "fwd") { x += DX[d]; y += DY[d]; cells.push([x, y]); }
        else if (b.op === "left") d = (d + 3) % 4;
        else if (b.op === "right") d = (d + 1) % 4;
        else if (b.op === "repeat") for (let i = 0; i < b.n; i++) exec(b.body);
      }
    })(prog);
    return cells;
  }
  const F = n => Array.from({ length: n }, () => ({ op: "fwd" }));
  const rep = (n, body) => ({ op: "repeat", n, body });

  function reference(n, r) {
    const t = tierOf(n).name;
    if (t === "Sequences") return [...F(ri(r, 1, 2)), { op: r() < 0.5 ? "left" : "right" }, ...F(ri(r, 1, 2))].slice(0, n === 1 ? 2 : 99);
    if (t === "Turns") {
      const p = [], turns = ri(r, 2, 3);
      for (let i = 0; i < turns; i++) p.push(...F(ri(r, 1, 3)), { op: r() < 0.5 ? "left" : "right" });
      p.push(...F(ri(r, 1, 2)));
      return p;
    }
    if (t === "Loops") return r() < 0.5 ? [rep(ri(r, 5, 8), F(1))] : [rep(ri(r, 3, 5), F(1)), { op: r() < 0.5 ? "left" : "right" }, rep(ri(r, 3, 5), F(1))];
    if (t === "Loop patterns") {
      const a = ri(r, 1, 2), turn1 = r() < 0.5 ? "left" : "right", turn2 = turn1 === "left" ? "right" : "left";
      return [rep(ri(r, 3, 4), [...F(a), { op: turn1 }, ...F(1), { op: turn2 }])];         // staircase
    }
    if (t === "Nested loops") {
      const s = ri(r, 2, 4);
      return r() < 0.5 ? [rep(4, [rep(s, F(1)), { op: "right" }])]                          // square
        : [rep(2, [rep(s, F(1)), { op: "right" }, ...F(1), { op: "right" }, rep(s, F(1)), { op: "left" }, ...F(1), { op: "left" }])];  // snake
    }
    // Conditionals / mix: a corridor that only turns one way -> "until flag { if wall: turn, else: forward }"
    const p = [], turn = r() < 0.5 ? "right" : "left", legs = ri(r, 3, t === "Conditionals" ? 4 : 6);
    for (let i = 0; i < legs; i++) { p.push(...F(ri(r, 2, 4))); if (i < legs - 1) p.push({ op: turn }); }
    return p;
  }

  function level(n) {
    const r = rng(n * 7919 + 13);
    const tier = tierOf(n);
    let ref, cells, tries = 0;
    do {                                                   // avoid paths that cross themselves
      ref = reference(n, r);
      cells = pathOf(ref, { x: 0, y: 0, d: 1 });
      tries++;
    } while (tries < 30 && new Set(cells.map(c => c.join())).size !== cells.length);
    const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]);
    const ox = -Math.min(...xs) + 1, oy = -Math.min(...ys) + 1;
    const w = Math.max(...xs) + ox + 2, h = Math.max(...ys) + oy + 2;
    const pts = cells.map(([x, y]) => [x + ox, y + oy]);
    const onPath = new Set(pts.map(p => p.join()));
    const cond = tier.name === "Conditionals" || tier.name === "Challenge mix";
    const walls = new Set();
    if (cond) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!onPath.has(x + "," + y)) walls.add(x + "," + y);
    else if (n > 3) { for (let i = 0; i < Math.floor(w * h / 8); i++) { const c = ri(r, 0, w - 1) + "," + ri(r, 0, h - 1); if (!onPath.has(c)) walls.add(c); } }
    const gems = new Set();
    pts.slice(1, -1).forEach((p, i) => { if (tier.name !== "Sequences" || i % 2 === 0) gems.add(p.join()); });
    const goal = pts[pts.length - 1].join();
    const world = { n, w, h, walls, gems, goal, start: { x: pts[0][0], y: pts[0][1], d: 1 } };
    // par: the fewest blocks we know work
    const turnBlock = ref.find(b => b.op === "left" || b.op === "right");
    const condRef = cond && turnBlock ? [{ op: "until", body: [{ op: "ifwall", then: [{ op: turnBlock.op }], else: [{ op: "fwd" }] }] }] : null;
    // only count tricks the kid has blocks for (Turns levels have no repeat block, so "forward x3" is 3 blocks there)
    const best = condRef && run(world, condRef).ok ? condRef : tier.blocks.includes("repeat") ? compress(ref) : ref;
    world.par = count(best); world.solution = best;
    world.maxBlocks = ["Loops", "Loop patterns", "Nested loops", "Conditionals"].includes(tier.name) ? world.par + 2 : null;
    world.blocks = tier.blocks; world.tier = tier.name; world.teach = tier.teach;
    return world;
  }
  /* turn runs of forwards into repeat blocks (for par on sequence-style references) */
  function compress(prog) {
    const out = [];
    for (const b of prog) {
      if (b.op === "repeat") { out.push({ op: "repeat", n: b.n, body: compress(b.body) }); continue; }
      const last = out[out.length - 1];
      if (b.op === "fwd" && last && last.op === "fwd") out[out.length - 1] = { op: "repeat", n: 2, body: [{ op: "fwd" }] };
      else if (b.op === "fwd" && last && last.op === "repeat" && last.body.length === 1 && last.body[0].op === "fwd" && !last.fixed) last.n++;
      else out.push(Object.assign({}, b));
    }
    return out;
  }
  const stars = (world, used) => used <= world.par ? 3 : used <= world.par + 2 ? 2 : 1;

  return { level, run, count, stars, tierOf, TIERS };
})();
