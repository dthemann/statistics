/* Statistics Visual Lab — course shell: registry, routing, labs, formula anatomy, self-checks, progress.
   Content lives in units/*.js; each file registers a unit plus its labs and formulas. */
(function (root) {
"use strict";
const SVL = root.SVL, S = root.SVLStats, el = SVL.el;
const cfg = SVL.config = Object.assign({ repo: "dthemann/statistics", branch: "main", pending: null }, root.SVL_CONFIG || {});
const units = [], labs = {}, formulas = {}, predicts = {}, pages = {}, terms = {};
SVL.units = units;
const PARTS = [null, { name: "Foundations", c: "--s1" }, { name: "Inference", c: "--s3" }, { name: "Modelling", c: "--s2" }, { name: "Beyond", c: "--s7" }, { name: "Extensions", c: "--s5" }];
const ROMAN = ["", "I", "II", "III", "IV", "V"];

/* ------------------------------------------------------------------ registry (used by the content files) */
const addTerms = (list, unit) => (list || []).forEach(t => { terms[t[0].toLowerCase()] = { name: t[0], def: t[1], unit }; });
SVL.unit = def => { units[def.n] = def; addTerms(def.terms, def.n); };
SVL.lab = (id, def) => { labs[id] = def; };
SVL.formula = (id, def) => { formulas[id] = def; };
SVL.predict = (id, def) => { predicts[id] = def; };
SVL.page = (id, def) => { pages[id] = def; addTerms(def.terms, 0); };
/* control shorthands */
SVL.R = (id, label, min, max, step, value, x) => Object.assign({ id, label, min, max, step, value }, x);
SVL.C = (id, label, value, x) => Object.assign({ id, label, check: true, value: !!value }, x);
SVL.B = (id, label, x) => Object.assign({ id, label, button: true }, x);
SVL.O = (id, label, options, value, x) => Object.assign({ id, label, options, value }, x);

/* ------------------------------------------------------------------ progress (kept in this browser only) */
const KEY = "svl.v1";
const store = { data: { units: {} },
  load() { try { const s = root.localStorage.getItem(KEY); if (s) this.data = JSON.parse(s); } catch (e) { /* storage unavailable: progress lives for this visit */ } if (!this.data || !this.data.units) this.data = { units: {} }; },
  save() { try { root.localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ } },
  u(n) { return this.data.units[n] || (this.data.units[n] = {}); } };
const STEPS = [["session", "Interactive session"], ["lesson", "Notebook lesson"], ["exercises", "Notebook exercises"]];
const unitState = n => { const u = store.u(n), k = STEPS.filter(s => u[s[0]]).length; return k === 3 ? "done" : k > 0 || (u.quiz && Object.keys(u.quiz).length) ? "part" : ""; };

/* ------------------------------------------------------------------ text helpers: maths and glossary terms */
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function prose(html) {
  if (!html) return "";
  return html.replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => '<div class="tex block" data-tex="' + esc(t.trim()) + '"></div>')
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, t) => '<span class="tex" data-tex="' + esc(t.trim()) + '"></span>')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, shown) => { if (terms[t.toLowerCase()]) return '<button type="button" class="term" data-term="' + esc(t.toLowerCase()) + '">' + (shown || t) + "</button>"; console.warn("SVL: unknown glossary term [[" + t + "]]"); return shown || t; });
}
const KOPT = { throwOnError: false, strict: false, trust: c => c.command === "\\htmlClass", macros: { "\\p": "\\htmlClass{fp fp-#1}{#2}", "\\E": "\\mathbb{E}", "\\Var": "\\operatorname{Var}", "\\SE": "\\operatorname{SE}" } };
function typeset(node) {
  node.querySelectorAll(".tex").forEach(n => {
    if (n.dataset.done === "1") return; const tex = n.dataset.tex;
    if (root.katex) { try { root.katex.render(tex, n, Object.assign({ displayMode: n.classList.contains("block") }, KOPT)); n.dataset.done = "1"; } catch (e) { n.textContent = tex; } }
    else n.textContent = tex.replace(/\\p\{[^}]*\}/g, "");
  });
}
SVL.prose = prose; SVL.typeset = typeset;
const setHTML = (node, html) => { node.innerHTML = prose(html); typeset(node); return node; };

/* ------------------------------------------------------------------ labs */
let mounted = [];
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function fmtCtl(c, v) { if (typeof c.fmt === "function") return c.fmt(v); const d = c.step >= 1 ? 0 : Math.min(4, Math.ceil(-Math.log10(c.step) - 1e-9)); return SVL.fmt(v, d) + (c.unit ? " " + c.unit : ""); }
function buildControl(L, c) {
  const id = "c-" + L.id + "-" + c.id, changed = () => { if (c.sim && L.def.sim) L.def.sim(L); if (L.def.on && L.def.on[c.id]) L.def.on[c.id](L); L.redraw(); };
  L.s[c.id] = c.value;
  if (c.button) return el("button", { class: "btn" + (c.primary ? " primary" : ""), type: "button", id, text: c.label, onclick: () => { if (c.again) { L.reseed(); if (L.def.sim) L.def.sim(L); } else if (L.def.actions && L.def.actions[c.id]) L.def.actions[c.id](L); L.redraw(); } });
  if (c.check) { const inp = el("input", { type: "checkbox", id }); inp.checked = !!c.value; inp.addEventListener("change", () => { L.s[c.id] = inp.checked; changed(); }); L.ctl[c.id] = { set: v => { inp.checked = !!v; L.s[c.id] = !!v; } }; return el("label", { class: "ctl check", for: id }, [inp, el("span", { html: prose(c.label) })]); }
  if (c.options && c.seg) {
    const box = el("div", { class: "seg", role: "group", "aria-label": c.label.replace(/<[^>]+>/g, "") }), btns = c.options.map(o => el("button", { type: "button", "aria-pressed": String(o[0] === c.value), text: o[1], onclick: () => { L.s[c.id] = o[0]; btns.forEach((b, i) => b.setAttribute("aria-pressed", String(c.options[i][0] === o[0]))); changed(); } }));
    box.append(...btns); L.ctl[c.id] = { set: v => { L.s[c.id] = v; btns.forEach((b, i) => b.setAttribute("aria-pressed", String(c.options[i][0] === v))); } };
    return el("div", { class: "ctl" }, [el("span", { html: prose(c.label) }), box, c.hint ? el("small", { html: prose(c.hint) }) : null]);
  }
  if (c.options) { const sel = el("select", { id }, c.options.map(o => el("option", { value: o[0], text: o[1] }))); sel.value = c.value; sel.addEventListener("change", () => { L.s[c.id] = sel.value; changed(); }); L.ctl[c.id] = { set: v => { sel.value = v; L.s[c.id] = v; } }; return el("div", { class: "ctl" }, [el("label", { for: id, html: prose(c.label) }), sel, c.hint ? el("small", { html: prose(c.hint) }) : null]); }
  const out = el("output", { for: id, text: fmtCtl(c, c.value) }), inp = el("input", { type: "range", id, min: c.min, max: c.max, step: c.step, value: c.value }), lab = setHTML(el("label", { for: id }), c.label);
  inp.addEventListener("input", () => { L.s[c.id] = +inp.value; out.textContent = fmtCtl(c, +inp.value); changed(); });
  const box = el("div", { class: "ctl" }, [el("div", { class: "ctl-top" }, [lab, out]), inp, c.hint ? setHTML(el("small"), c.hint) : null]);
  L.ctl[c.id] = { set: v => { inp.value = v; L.s[c.id] = +inp.value; out.textContent = fmtCtl(c, +inp.value); }, range: (mn, mx) => { inp.min = mn; inp.max = mx; if (+inp.value > mx) L.ctl[c.id].set(mx); if (+inp.value < mn) L.ctl[c.id].set(mn); },
    /** re-purpose a slider: new label, range, step and value (used where one slider means different things in different modes) */
    relabel: (o2) => { Object.assign(c, o2); setHTML(lab, c.label); inp.min = c.min; inp.max = c.max; inp.step = c.step; inp.value = c.value; L.s[c.id] = +inp.value; out.textContent = fmtCtl(c, +inp.value); box.hidden = !!c.hidden; } };
  return box;
}
function mountLab(host, id, num) {
  const def = labs[id]; if (!def) { host.textContent = "Lab not found: " + id; return null; }
  const L = { id, def, s: {}, P: {}, ctl: {}, data: {}, statEls: {}, alive: true, timer: null, seed: def.seed || hashStr(id) };
  L.rng = S.rng(L.seed); L.reseed = () => { L.seed = (Math.imul(L.seed, 1664525) + 1013904223) >>> 0; L.rng = S.rng(L.seed); };
  host.className = "lab"; host.id = "lab-" + id;
  const tag = def.simulated === "real" ? "real data" : def.simulated === false ? null : typeof def.simulated === "string" ? def.simulated : "simulated data";
  host.append(el("header", { class: "lab-head" }, [el("span", { class: "lab-num", text: "Lab " + num }), setHTML(el("h3"), def.title), tag ? el("span", { class: "simtag", text: tag }) : null]));
  if (def.lead) host.append(setHTML(el("p", { class: "lab-lead" }), def.lead));
  const ctrls = (def.controls || []), body = el("div", { class: "lab-body" + (ctrls.length ? "" : " nocontrols") }), stage = el("div", { class: "lab-stage" });
  if (ctrls.length) { const box = el("div", { class: "lab-controls" }); let row = null; ctrls.forEach(c => { const node = buildControl(L, c); if (c.button) { if (!row) { row = el("div", { class: "btn-row" }); box.append(row); } row.append(node); } else { row = null; box.append(node); } }); body.append(box); }
  const pw = el("div", { class: "lab-plots" + (def.cols ? " cols-" + def.cols : "") }); stage.append(pw);
  (def.plots || [{ id: "main" }]).forEach(p => { const h = el("div"); if (p.span) h.style.gridColumn = "1 / -1"; pw.append(h); const P = new SVL.Plot(h, p); P.onResize = () => L.redraw(); L.P[p.id] = P; });
  L.extra = el("div", { class: "lab-extra" }); stage.append(L.extra);
  if (def.stats) { const sb = el("div", { class: "lab-stats" }); def.stats.forEach(st => { const v = el("b", { text: "–" }); L.statEls[st[0]] = v; sb.append(el("div", { class: "stat" }, [setHTML(el("span"), st[1]), v])); }); stage.append(sb); }
  L.out = el("div", { class: "lab-out", "aria-live": "polite" }); stage.append(L.out);
  body.append(stage); host.append(body);
  const notes = el("div", { class: "lab-notes" });
  if (def.read) notes.append(el("div", null, [el("b", { class: "tag", text: "How to read the picture" }), setHTML(el("div"), def.read)]));
  if (def.tryit) notes.append(el("div", null, [el("b", { class: "tag", text: "Try this" }), el("ol", null, def.tryit.map(t => setHTML(el("li"), t)))]));
  if (def.shows) notes.append(el("div", null, [el("b", { class: "tag", text: "What it shows" }), setHTML(el("div"), def.shows)]));
  if (notes.children.length) host.append(notes);
  L.set = (sid, text) => { if (L.statEls[sid]) L.statEls[sid].textContent = text; };
  L.say = html => { if (L._said !== html) { L._said = html; setHTML(L.out, html ? '<div class="verdict">' + html + "</div>" : ""); } };
  L.redraw = () => { if (!L.alive) return; try { def.draw(L); } catch (e) { console.error("Lab " + id + ": " + (e && e.stack || e)); } };
  L.stop = () => { if (L.timer) { root.clearInterval(L.timer); L.timer = null; } };
  /** run step() repeatedly (about every `ms` milliseconds) until it returns false; with reduced motion it runs to the end at once */
  L.loop = (step, ms = 60, maxSteps = 5000) => { L.stop(); if (SVL.reducedMotion()) { let k = 0; while (step() !== false && ++k < maxSteps); L.redraw(); return; } L.timer = root.setInterval(() => { if (!L.alive || step() === false) L.stop(); L.redraw(); }, ms); };
  try { if (def.init) def.init(L); if (def.sim) def.sim(L); } catch (e) { console.error("Lab " + id + " init: " + (e && e.stack || e)); }
  L.redraw();
  if (root.ResizeObserver) { L._w = stage.clientWidth; L.ro = new ResizeObserver(() => { if (L._w !== stage.clientWidth) { L._w = stage.clientWidth; L.redraw(); } }); L.ro.observe(stage); }
  return L;
}
/** icon array: a grid of small squares, coloured by category. cats = [{n, color, label}] */
SVL.icons = function (host, o) {
  const canvas = el("canvas"), wrap = el("div", { class: "plot-wrap", role: "img", "aria-label": o.label || "Icon array" }, canvas); host.append(wrap);
  const api = { draw(cats, cols) {
    const total = cats.reduce((a, c) => a + c.n, 0), w = Math.floor(wrap.clientWidth) || 300, per = cols || o.cols || 50, cell = Math.max(3, Math.floor(w / per)), rows = Math.ceil(total / per), h = rows * cell, dpr = Math.min(root.devicePixelRatio || 1, 3);
    wrap.style.height = h + "px"; canvas.width = w * dpr; canvas.height = h * dpr; canvas.style.width = w + "px"; canvas.style.height = h + "px";
    const c = canvas.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h); let k = 0;
    cats.forEach(cat => { c.fillStyle = SVL.rgba(cat.color, cat.alpha == null ? 1 : cat.alpha); for (let i = 0; i < cat.n; i++, k++) { const x = (k % per) * cell, y = Math.floor(k / per) * cell, g = cell > 6 ? 1.5 : 1; c.beginPath(); if (c.roundRect) c.roundRect(x + g / 2, y + g / 2, cell - g, cell - g, Math.min(2, cell / 4)); else c.rect(x + g / 2, y + g / 2, cell - g, cell - g); c.fill(); } });
  } };
  return api;
};

/* ------------------------------------------------------------------ formula anatomy */
function mountFormula(host, id) {
  const f = formulas[id]; if (!f) { host.textContent = "Formula not found: " + id; return; }
  host.className = "formula";
  const texBox = el("div", { class: "f-tex" }, el("div", { class: "tex block", "data-tex": f.tex }));
  host.append(el("div", { class: "f-head" }, [el("span", { class: "f-tag", text: "Formula" }), setHTML(el("h4"), f.title)]), texBox);
  if (f.say) host.append(setHTML(el("p", { class: "f-say" }), "<b>Read it as:</b> " + f.say));
  const rows = el("div", { class: "f-parts" });
  (f.parts || []).forEach((p, i) => {
    const row = el("div", { class: "f-part", tabindex: "0", "data-part": p[0], style: "--pc: var(--m" + (i % 6 + 1) + ")" }, [el("div", { class: "f-sym" }, el("span", { class: "tex", "data-tex": p[1] })), setHTML(el("div"), "<b>" + p[2] + "</b> — " + p[3])]);
    const hl = on => { row.classList.toggle("hl", on); texBox.querySelectorAll(".fp-" + p[0]).forEach(n => n.classList.toggle("hl", on)); };
    row.addEventListener("pointerenter", () => hl(true)); row.addEventListener("pointerleave", () => hl(false)); row.addEventListener("focus", () => hl(true)); row.addEventListener("blur", () => hl(false));
    rows.append(row);
  });
  host.append(rows);
  if (f.example) host.append(el("div", { class: "f-example" }, [el("b", { text: "With numbers" }), setHTML(el("div"), f.example)]));
  if (f.why) host.append(el("div", { class: "f-why" }, [el("b", { text: "Why it looks like this" }), setHTML(el("div"), f.why)]));
  typeset(host);
  const colour = () => (f.parts || []).forEach((p, i) => texBox.querySelectorAll(".fp-" + p[0]).forEach(n => { n.style.setProperty("--pc", "var(--m" + (i % 6 + 1) + ")"); n.addEventListener("pointerenter", () => { const r = rows.children[i]; r.classList.add("hl"); n.classList.add("hl"); }); n.addEventListener("pointerleave", () => { rows.children[i].classList.remove("hl"); n.classList.remove("hl"); }); }));
  colour(); host._recolour = colour;
}

/* ------------------------------------------------------------------ questions (self-check and predict-first) */
function mountQuestion(host, q, saved, onAnswer, kind) {
  host.className = "q" + (kind === "predict" ? " predict" : "");
  const why = el("div", { class: "q-why", hidden: true }), opts = el("div", { class: "q-opts" });
  const reveal = pick => { [...opts.children].forEach((b, i) => { b.disabled = true; if (i === q.answer) b.classList.add("right"); else if (i === pick) b.classList.add("wrong"); }); setHTML(why, (pick === q.answer ? '<b class="ok">Correct.</b> ' : '<b class="no">Not quite.</b> ') + q.why); why.hidden = false; };
  q.options.forEach((o, i) => opts.append(el("button", { type: "button", onclick: () => { reveal(i); onAnswer(i); } }, [el("span", { class: "k", text: "ABCDEF"[i] }), setHTML(el("span"), o)])));
  host.append(el("span", { class: "tag", text: kind === "predict" ? "Predict first" : q.tag || "Question" }), setHTML(el("div"), q.q), opts, why);
  if (saved != null) reveal(saved);
}

/* ------------------------------------------------------------------ views */
const view = () => document.getElementById("view");
const gh = (file, n) => { const pend = n >= 14 && cfg.pending; return "https://github.com/" + cfg.repo + "/blob/" + (pend ? cfg.pending.branch : cfg.branch) + "/" + file; };
const colab = (file, n) => { const pend = n >= 14 && cfg.pending; return "https://colab.research.google.com/github/" + cfg.repo + "/blob/" + (pend ? cfg.pending.branch : cfg.branch) + "/" + file; };
const mins = m => (m >= 60 ? (m % 60 ? Math.floor(m / 60) + " h " + (m % 60) + " min" : m / 60 + " h") : m + " min");
const hrs = (a, b) => (a / 60).toFixed(a % 60 ? 1 : 0).replace(".0", "") + "–" + (b / 60).toFixed(b % 60 ? 1 : 0).replace(".0", "") + " h";
const all = () => units.filter(Boolean);
function fill(root2) {                                                   // mount labs, formulas, predict boxes inside freshly inserted content
  let k = 0; const unitNo = root2.dataset.unit || "";
  root2.querySelectorAll("[data-lab]").forEach(n => { k++; const L = mountLab(n, n.dataset.lab, (unitNo ? unitNo + "." : "") + k); if (L) mounted.push(L); });
  root2.querySelectorAll("[data-formula]").forEach(n => mountFormula(n, n.dataset.formula));
  root2.querySelectorAll("[data-predict]").forEach(n => { const id = n.dataset.predict, q = predicts[id]; if (!q) return; const st = store.data.predict || (store.data.predict = {}); mountQuestion(n, q, st[id], i => { st[id] = i; store.save(); }, "predict"); });
  typeset(root2);
}
function clear() { mounted.forEach(L => { L.alive = false; L.stop(); if (L.ro) L.ro.disconnect(); Object.values(L.P).forEach(P => P.ro && P.ro.disconnect()); }); mounted = []; const v = view(); v.replaceChildren(); root.scrollTo(0, 0); return v; }
function pageWrap(kids) { const p = el("div", { class: "page" }, kids); view().append(p); return p; }

function showUnit(n) {
  const u = units[n], part = PARTS[u.part], v = clear(), st = store.u(n);
  const head = el("section", { class: "unit-head" }, [
    el("div", { class: "eyebrow", style: "--pc: var(" + part.c + ")" }, [el("i"), "Week " + n + " · Part " + ROMAN[u.part] + " " + part.name]),
    el("h1", { text: u.title }), setHTML(el("p", { class: "ask" }), u.ask),
    el("div", { class: "chips" }, [el("span", { class: "chip", html: "Interactive session <b>about " + mins(u.time[0]) + "</b>" }), el("span", { class: "chip", html: "Notebook lesson and exercises <b>" + hrs(u.time[1], u.time[2]) + "</b>" })])]);
  const content = el("div", { class: "content", "data-unit": n }); content.innerHTML = prose(u.html);
  const goals = el("div", { class: "goals" }, [el("h3", { text: "After this week you can" }), el("ul", null, u.goals.map(g => setHTML(el("li"), g)))]);
  const page = pageWrap([head, goals]);
  const toc = el("div", { class: "toc" }, [el("span", { text: "On this page:" })]); page.append(toc, content);
  if (u.work) { content.append(el("h2", { text: "At work: pharma and market data" }), setHTML(el("aside", { class: "work" }), u.work)); }
  // self-check
  content.append(el("h2", { text: "Check yourself" }));
  const quiz = el("div", { class: "quiz" }), score = el("p", { class: "score" }); st.quiz = st.quiz || {};
  const upd = () => { const ans = Object.keys(st.quiz).length, ok = u.quiz.filter((q, i) => st.quiz[i] === q.answer).length; score.textContent = ans ? ok + " of " + u.quiz.length + " correct" + (ans < u.quiz.length ? " so far (" + (u.quiz.length - ans) + " open)" : "") + "." : "Answer from memory first, then read the explanation. Your answers are remembered in this browser."; };
  u.quiz.forEach((q, i) => { const h = el("div"); quiz.append(h); mountQuestion(h, Object.assign({ tag: "Question " + (i + 1) + " of " + u.quiz.length }, q), st.quiz[i], pick => { st.quiz[i] = pick; store.save(); upd(); buildRail(); }); });
  upd(); content.append(score, quiz);
  // practical
  content.append(el("h2", { text: "Practical: the notebook" }));
  const file = u.nb + ".ipynb", sol = "solutions/" + u.nb + "_solutions.ipynb", pend = n >= 14 && cfg.pending, soon = pend && cfg.pending.soon;
  const prac = el("section", { class: "practical" }, [
    setHTML(el("p"), "This week's hands-on part is notebook <code>" + file + "</code> in the repository <code>" + cfg.repo + "</code>. " + (u.nbnote || "") + " Plan " + hrs(u.time[1], u.time[2]) + " for it; try every exercise before you open the solution."),
    pend ? setHTML(el("p"), soon ? "Notebook " + n + " is new and is not in the repository yet. It arrives with a pull request; the links to it will then appear here." : "Notebook " + n + " is new. Until <a href=\"" + cfg.pending.url + "\">pull request #" + cfg.pending.number + "</a> is merged, the links below open it on the pull-request branch.") : null,
    soon ? null : el("div", { class: "links" }, [el("a", { class: "btn primary", href: gh(file, n), text: "Open the notebook on GitHub" }), el("a", { class: "btn", href: colab(file, n), text: "Run it in Colab" }), el("a", { class: "btn", href: gh(sol, n), text: "Solutions" })]),
    el("ul", { class: "ex-list" }, u.exercises.map(x => el("li", null, [el("span", { class: "n", text: x[0] }), el("div", null, [el("b", { text: x[2] }), el("br"), el("small", { text: x[1] + " · " + x[3] })])]))),
    el("div", { class: "checks" }, STEPS.map(s => { const inp = el("input", { type: "checkbox" }); inp.checked = !!st[s[0]]; inp.addEventListener("change", () => { st[s[0]] = inp.checked; store.save(); buildRail(); }); return el("label", null, [inp, s[1] + " done"]); }))]);
  content.append(prac);
  if (u.traps && u.traps.length) content.append(el("h2", { text: "Traps to remember" }), el("aside", { class: "trap" }, el("ul", null, u.traps.map(t => setHTML(el("li"), t)))));
  if (u.terms && u.terms.length) { content.append(el("h2", { text: "Words of the week" })); content.append(el("dl", { class: "gloss" }, u.terms.map(t => el("div", null, [el("dt", { text: t[0] }), setHTML(el("dd"), t[1])])))); }
  content.append(el("div", { class: "pager" }, [units[n - 1] ? el("a", { class: "btn", href: "#unit-" + (n - 1), text: "← Week " + (n - 1) + ": " + units[n - 1].title }) : el("span"), units[n + 1] ? el("a", { class: "btn primary", href: "#unit-" + (n + 1), text: "Week " + (n + 1) + ": " + units[n + 1].title + " →" }) : el("a", { class: "btn", href: "#plan", text: "Back to the plan" })]));
  fill(content);
  /* jump list: one pill per <h2>. A heading may carry a short label (data-toc); headings with class "grp" open a group of sections. */
  const heads = content.querySelectorAll("h2"); if (heads.length > 14) toc.classList.add("long");
  heads.forEach(h => toc.append(el("button", { type: "button", class: h.classList.contains("grp") ? "grp" : null, text: h.dataset.toc || h.textContent, onclick: () => h.scrollIntoView({ behavior: SVL.reducedMotion() ? "auto" : "smooth", block: "start" }) })));
}
function showPage(id) {
  const p = pages[id], v = clear(); if (!v) return;
  const content = el("div", { class: "content" }); content.innerHTML = prose(p.html);
  pageWrap([el("section", { class: "hero" }, [el("div", { class: "eyebrow", text: p.eyebrow || "Reference" }), el("h1", { text: p.title }), p.lead ? setHTML(el("p", { class: "ask" }), p.lead) : null]), content]);
  fill(content);
}
function showHome() {
  clear(); const us = all(), nLabs = us.reduce((a, u) => a + ((u.html + (u.work || "")).match(/data-lab=/g) || []).length, 0), nForm = us.reduce((a, u) => a + (u.html.match(/data-formula=/g) || []).length, 0);
  const next = us.find(u => unitState(u.n) !== "done") || us[0];
  const hero = el("section", { class: "hero" }, [el("div", { class: "eyebrow", text: "Companion to the Statistics Deep Dive notebooks" }), el("h1", { text: "Statistics Visual Lab" }),
    setHTML(el("p", { class: "ask" }), "Statistics is easier to see than to read. Each unit of this course lets you move sliders, drag points and run simulations until an idea makes sense, and only then shows the formula, with every symbol explained in plain words. It follows the notebooks of <code>" + cfg.repo + "</code> one unit per week."),
    el("div", { class: "chips" }, [el("span", { class: "chip", html: "<b>" + us.length + "</b> units, one per week" }), el("span", { class: "chip", html: "<b>" + nLabs + "</b> interactive labs" }), el("span", { class: "chip", html: "<b>" + nForm + "</b> formulas taken apart" }), el("span", { class: "chip", html: "no maths background assumed" })]),
    el("div", { class: "btn-row" }, [el("a", { class: "btn primary", href: "#unit-" + next.n, text: (unitState(next.n) ? "Continue with week " : "Start with week ") + next.n + ": " + next.title }), el("a", { class: "btn", href: "#notation", text: "First: how to read formulas" })])]);
  const steps = el("div", { class: "steps" }, [["1", "Play", "Work through the unit here: read the plain-words explanation, run the labs, take the formulas apart, answer the self-check. About 45 to 60 minutes; week 3, with its thirteen distributions, is the one long exception."], ["2", "Read and run", "Open the week's notebook. It repeats the ideas with code and many more figures, so you now read it as revision."], ["3", "Do", "Solve the notebook's real-world exercises yourself, then compare with the worked solutions."]].map(s => el("div", { class: "card" }, [el("b", null, [el("i", { text: s[0] }), s[1]]), el("span", { class: "sub", text: s[2] })])));
  const page = pageWrap([hero, el("h2", { text: "How one week works" }), steps, el("h2", { text: "The seventeen weeks" })]);
  for (let pn = 1; pn <= 5; pn++) {
    page.append(el("div", { class: "eyebrow", style: "--pc: var(" + PARTS[pn].c + ")" }, [el("i"), "Part " + ROMAN[pn] + " · " + PARTS[pn].name + (pn === 5 ? " (new notebooks 14–17)" : "")]));
    page.append(el("div", { class: "cards" }, us.filter(u => u.part === pn).map(u => { const k = STEPS.filter(s => store.u(u.n)[s[0]]).length; return el("a", { class: "card", href: "#unit-" + u.n }, [el("span", { class: "eyebrow", text: "Week " + u.n }), el("b", { text: u.title }), setHTML(el("span", { class: "sub" }), u.ask), el("div", { class: "bar", title: k + " of 3 steps done" }, el("i", { style: "width:" + (k / 3 * 100) + "%" }))]); })));
  }
  page.append(el("h2", { text: "Reference" }), el("div", { class: "cards" }, [["#plan", "Study plan", "All 17 weeks with times and your progress."], ["#notation", "How to read formulas", "Σ, bars, hats, Greek letters and P(A | B), explained once."], ["#chooser", "Which method when?", "Pick the kind of question and data, get the method and the unit."], ["#glossary", "Glossary", "Every technical word used in the course, in plain language."], ["#traps", "Traps", "The classic mistakes, collected from all units."], ["#about", "About this course", "How the numbers are made, sources and limits."]].map(c => el("a", { class: "card", href: c[0] }, [el("b", { text: c[1] }), el("span", { class: "sub", text: c[2] })]))));
}
function showPlan() {
  clear(); const us = all(); let tot = [0, 0, 0];
  const rows = us.map(u => { tot[0] += u.time[0]; tot[1] += u.time[1]; tot[2] += u.time[2]; const st = store.u(u.n);
    return el("tr", null, [el("td", { class: "num", text: String(u.n) }), el("td", null, [el("a", { href: "#unit-" + u.n, text: u.title }), el("br"), el("small", { style: "color:var(--ink-2)", text: "Part " + ROMAN[u.part] + " · " + PARTS[u.part].name + " · " + u.nb + ".ipynb" }), u.plan ? el("br") : null, u.plan ? el("small", { text: u.plan }) : null]), el("td", { class: "num", text: mins(u.time[0]) }), el("td", { class: "num", text: hrs(u.time[1], u.time[2]) }), el("td", { class: "num", text: hrs(u.time[0] + u.time[1], u.time[0] + u.time[2]) }),
      el("td", null, el("div", { class: "checks" }, STEPS.map(s => { const inp = el("input", { type: "checkbox", "aria-label": s[1] + ", week " + u.n }); inp.checked = !!st[s[0]]; inp.addEventListener("change", () => { st[s[0]] = inp.checked; store.save(); buildRail(); }); return el("label", { title: s[1] }, [inp, s[1].split(" ")[s[1].split(" ").length - 1]]); })))]); });
  pageWrap([el("section", { class: "hero" }, [el("div", { class: "eyebrow", text: "Reference" }), el("h1", { text: "Study plan" }),
    setHTML(el("p", { class: "ask" }), "One unit per week. Each week has an interactive session on this page and one notebook with its exercises. The notebook times are the repository's own estimate of 3 to 5 hours per module; the session comes on top and makes the notebook's reading part faster. Where a week is planned differently, the table says so.")]),
    el("div", { class: "table-wrap" }, el("table", { class: "table" }, [el("thead", null, el("tr", null, ["Week", "Unit", "Session here", "Notebook", "Week total", "Done"].map(h => el("th", { text: h })))), el("tbody", null, rows),
      el("tfoot", null, el("tr", null, [el("td"), el("td", null, el("b", { text: "All " + us.length + " weeks" })), el("td", { class: "num", text: mins(tot[0]) }), el("td", { class: "num", text: hrs(tot[1], tot[2]) }), el("td", { class: "num", text: hrs(tot[0] + tot[1], tot[0] + tot[2]) }), el("td")]))])),
    setHTML(el("aside", { class: "key" }), "<p>No week needs more than six hours. If a week is tight, do the session and the first two or three exercises, and tick the rest later. Progress is saved in this browser only; it does not follow you to another device.</p>")]);
}
function showGlossary() {
  clear(); const list = Object.values(terms).sort((a, b) => a.name.localeCompare(b.name)), dl = el("dl", { class: "gloss" }), count = el("p", { class: "score" });
  const draw = f => { const hit = list.filter(t => !f || (t.name + " " + t.def).toLowerCase().includes(f)); count.textContent = hit.length + " of " + list.length + " terms"; dl.replaceChildren(...hit.map(t => el("div", null, [el("dt", null, [t.name, t.unit ? el("a", { href: "#unit-" + t.unit, text: "Week " + t.unit }) : el("a", { href: "#notation", text: "Reading formulas" })]), setHTML(el("dd"), t.def.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, b2) => b2 || a))]))); };
  const inp = el("input", { class: "search", type: "search", placeholder: "Search a word, e.g. p-value", "aria-label": "Search the glossary", oninput: ev => draw(ev.target.value.trim().toLowerCase()) });
  pageWrap([el("section", { class: "hero" }, [el("div", { class: "eyebrow", text: "Reference" }), el("h1", { text: "Glossary" }), setHTML(el("p", { class: "ask" }), "Every technical word of the course in plain language. In the units these words are underlined with dots; point at one or tap it to see the same explanation.")]), inp, count, dl]);
  draw("");
}
function showTraps() {
  clear(); const page = pageWrap([el("section", { class: "hero" }, [el("div", { class: "eyebrow", text: "Reference" }), el("h1", { text: "Traps" }), setHTML(el("p", { class: "ask" }), "The classic mistakes of each unit in one place. The notebooks mark them with a warning sign; careful analysts keep a list like this.")])]);
  all().forEach(u => { if (!u.traps || !u.traps.length) return; page.append(el("h3", null, el("a", { href: "#unit-" + u.n, text: "Week " + u.n + " · " + u.title })), el("aside", { class: "trap" }, el("ul", null, u.traps.map(t => setHTML(el("li"), t))))); });
}
function showChooser() {
  clear(); const C = SVL.chooser || { goals: [], outcomes: [], rows: [] }, state = { goal: C.goals[0][0], outcome: "any" }, out = el("div", { class: "cards" });
  const draw = () => { const hits = C.rows.filter(r => r.goal === state.goal && (state.outcome === "any" || r.outcome === state.outcome || r.outcome === "any"));
    out.replaceChildren(...(hits.length ? hits.map(r => el("div", { class: "card" }, [el("span", { class: "eyebrow", text: r.when }), el("b", { text: r.method }), setHTML(el("span", { class: "sub" }), r.note), r.alt ? setHTML(el("span", { class: "sub" }), "<b>If the assumptions look doubtful:</b> " + r.alt) : null, el("a", { href: "#unit-" + r.unit, text: "Week " + r.unit + ": " + units[r.unit].title })])) : [el("p", { text: "No standard method for this combination in the course. Try another outcome type." })])); typeset(out); };
  const seg = (key, opts) => { const box = el("div", { class: "seg", role: "group" }), bs = opts.map(o => el("button", { type: "button", "aria-pressed": String(o[0] === state[key]), text: o[1], onclick: () => { state[key] = o[0]; bs.forEach((b, i) => b.setAttribute("aria-pressed", String(opts[i][0] === o[0]))); draw(); } })); box.append(...bs); return box; };
  pageWrap([el("section", { class: "hero" }, [el("div", { class: "eyebrow", text: "Reference" }), el("h1", { text: "Which method when?" }), setHTML(el("p", { class: "ask" }), "Two questions narrow it down: what you want to find out, and what kind of number the outcome is. The cards name the standard method, a more forgiving alternative and the week that explains it.")]),
    el("div", { class: "filter" }, [el("div", { class: "row" }, [el("span", { text: "1. What do you want to find out?" }), seg("goal", C.goals)]), el("div", { class: "row" }, [el("span", { text: "2. What kind of outcome do you measure?" }), seg("outcome", [["any", "Any"]].concat(C.outcomes))])]), out]);
  draw();
}

/* ------------------------------------------------------------------ routing, navigation rail, glossary pop-over */
function buildRail() {
  const nav = document.getElementById("nav"); if (!nav) return; const cur = (location.hash || "#home").slice(1), kids = [];
  const link = (href, label, extra) => el("a", Object.assign({ class: "nav plain", href: "#" + href, "aria-current": cur === href ? "page" : null, text: label }, extra));
  kids.push(el("div", { class: "group" }, [link("home", "Overview"), link("plan", "Study plan"), link("notation", "How to read formulas")]));
  for (let pn = 1; pn <= 5; pn++) kids.push(el("div", { class: "group" }, [el("span", { style: "--pc: var(" + PARTS[pn].c + ")" }, [el("i"), "Part " + ROMAN[pn] + " · " + PARTS[pn].name])].concat(all().filter(u => u.part === pn).map(u => el("a", { class: "nav", href: "#unit-" + u.n, "aria-current": cur === "unit-" + u.n ? "page" : null }, [el("span", { class: "wk", text: String(u.n).padStart(2, "0") }), el("span", { text: u.short || u.title }), el("span", { class: "dot " + unitState(u.n), title: unitState(u.n) === "done" ? "done" : unitState(u.n) ? "started" : "not started" })])))));
  kids.push(el("div", { class: "group" }, [el("span", null, "Reference"), link("chooser", "Which method when?"), link("glossary", "Glossary"), link("traps", "Traps"), link("about", "About this course")]));
  nav.replaceChildren(...kids);
}
function route() {
  document.body.classList.remove("nav-open"); hidePop();
  const h = (location.hash || "#home").slice(1), m = /^unit-(\d+)$/.exec(h);
  if (m && units[+m[1]]) showUnit(+m[1]); else if (pages[h]) showPage(h); else if (h === "plan") showPlan(); else if (h === "glossary") showGlossary(); else if (h === "traps") showTraps(); else if (h === "chooser") showChooser(); else showHome();
  buildRail(); const mn = document.querySelector("main"); if (mn) mn.focus({ preventScroll: true });
}
let pop = null;
function hidePop() { if (pop) { pop.remove(); pop = null; } }
function showPop(btn) {
  hidePop(); const t = terms[btn.dataset.term]; if (!t) return;
  pop = el("div", { class: "pop", role: "tooltip" }, [el("b", { text: t.name }), setHTML(el("span"), t.def.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, b2) => b2 || a)), el("small", { text: t.unit ? "Week " + t.unit + " · full list in the Glossary" : "From “How to read formulas”" })]);
  document.body.append(pop); const r = btn.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
  let left = r.left + root.scrollX, top = r.bottom + root.scrollY + 6; if (left + pw > root.scrollX + document.documentElement.clientWidth - 8) left = root.scrollX + document.documentElement.clientWidth - pw - 8; if (r.bottom + ph + 12 > root.innerHeight && r.top - ph - 6 > 0) top = r.top + root.scrollY - ph - 6;
  pop.style.left = Math.max(8, left) + "px"; pop.style.top = top + "px";
}
function loadMath() {
  /* KaTeX 0.16.11 from a CDN (jsDelivr, then cdnjs). A copy placed under assets/vendor/katex/ is tried last, for offline use. */
  const src = ["https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/", "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.11/", "assets/vendor/katex/"];
  const css = i => { if (i >= src.length) return; const l = el("link", { rel: "stylesheet", href: src[i] + "katex.min.css" }); l.onerror = () => { l.remove(); css(i + 1); }; document.head.append(l); };
  const js = i => new Promise((res, rej) => { if (i >= src.length) { rej(new Error("KaTeX not available")); return; } const sc = el("script", { src: src[i] + "katex.min.js" }); sc.onload = res; sc.onerror = () => { sc.remove(); js(i + 1).then(res, rej); }; document.head.append(sc); });
  css(0);
  js(0).then(() => { typeset(document.body); document.querySelectorAll(".formula").forEach(f => f._recolour && f._recolour()); }).catch(() => { /* formulas stay readable as plain TeX */ });
}
SVL.start = function () {
  store.load(); loadMath();
  root.addEventListener("hashchange", route);
  document.addEventListener("click", ev => { const t = ev.target.closest && ev.target.closest("button.term"); if (t) { if (pop && pop._for === t) hidePop(); else { showPop(t); pop._for = t; } } else if (!(ev.target.closest && ev.target.closest(".pop"))) hidePop(); if (ev.target.closest && ev.target.closest("#menu, .scrim")) document.body.classList.toggle("nav-open"); });
  document.addEventListener("pointerover", ev => { if (ev.pointerType !== "mouse") return; const t = ev.target.closest && ev.target.closest("button.term"); if (t && !(pop && pop._for === t)) { showPop(t); pop._for = t; pop._hover = true; } });
  document.addEventListener("pointerout", ev => { const t = ev.target.closest && ev.target.closest("button.term"); if (t && pop && pop._hover) hidePop(); });
  document.addEventListener("keydown", ev => { if (ev.key === "Escape") { hidePop(); document.body.classList.remove("nav-open"); } });
  const recolour = () => { SVL.resetColors(); mounted.forEach(L => L.redraw()); };
  if (root.MutationObserver) new MutationObserver(recolour).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  if (root.matchMedia) { const mq = root.matchMedia("(prefers-color-scheme: dark)"); if (mq.addEventListener) mq.addEventListener("change", recolour); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => mounted.forEach(L => L.redraw()));
  route();
};
SVL.mounted = () => mounted;
})(typeof globalThis !== "undefined" ? globalThis : this);
