/* Unit 15 — Causal inference (notebook 15_causal_inference.ipynb, new in the pull request) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;
const sgn = (v, d = 1, unit = "") => (v >= 0 ? "+" : "−") + fmt(Math.abs(v), d) + unit;

/* a small causal diagram: nodes {id: [x, y, label, colour]} in 0..1 coordinates, edges [from, to, {dash, color, width}] */
const dag = (P, nodes, edges) => {
  P.begin([0, 1], [0, 1], { xaxis: false, yaxis: false, grid: false, ml: 4, mr: 4 });
  const c = P.ctx, box = {}; c.save(); c.font = P.font(12.5, 600);
  Object.keys(nodes).forEach(k => { const n = nodes[k], lines = n[2].split("\n"), w = Math.max(...lines.map(s => c.measureText(s).width)) + 20, h = 16 * lines.length + 14; box[k] = { x: P.X(n[0]), y: P.Y(n[1]), w, h, lines, color: n[3] || "ink2", fill: n[4] }; });
  edges.forEach(e => {
    const a = box[e[0]], b = box[e[1]], o = e[2] || {}, dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
    const trim = q => Math.min(Math.abs(ux) > 1e-6 ? (q.w / 2 + 5) / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-6 ? (q.h / 2 + 5) / Math.abs(uy) : 1e9);
    const x0 = a.x + ux * trim(a), y0 = a.y + uy * trim(a), x1 = b.x - ux * trim(b), y1 = b.y - uy * trim(b), ah = 9;
    c.strokeStyle = c.fillStyle = SVL.color(o.color || "ink"); c.lineWidth = o.width || 2; c.setLineDash(o.dash || []); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - ux * 4, y1 - uy * 4); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - ux * ah - uy * ah * 0.5, y1 - uy * ah + ux * ah * 0.5); c.lineTo(x1 - ux * ah + uy * ah * 0.5, y1 - uy * ah - ux * ah * 0.5); c.closePath(); c.fill();
  });
  Object.values(box).forEach(b => {
    const x = b.x - b.w / 2, y = b.y - b.h / 2; c.fillStyle = b.fill ? SVL.rgba(b.color, 0.16) : SVL.color("surface"); c.strokeStyle = SVL.color(b.color); c.lineWidth = b.fill ? 3 : 2;
    c.beginPath(); if (c.roundRect) c.roundRect(x, y, b.w, b.h, 8); else c.rect(x, y, b.w, b.h); c.fill(); c.stroke();
    c.fillStyle = SVL.color("ink"); c.textAlign = "center"; c.textBaseline = "middle"; b.lines.forEach((s, i) => c.fillText(s, b.x, b.y + (i - (b.lines.length - 1) / 2) * 16));
  });
  c.restore();
};

SVL.unit({
  n: 15, part: 5, title: "Cause and effect", short: "Causal inference", nb: "15_causal_inference",
  ask: "When may I say that one thing causes another, and how do I estimate by how much?",
  time: [60, 180, 300],
  goals: [
    "explain a causal effect as a comparison with what would have happened otherwise",
    "say why randomisation allows causal conclusions and why observational data do not by themselves",
    "tell a confounder from a mediator and a collider, and decide which to adjust for",
    "explain propensity scores and weighting, and check balance and overlap",
    "use difference-in-differences and state its key assumption",
    "name what none of these methods can repair: causes that were not recorded"
  ],
  html: T`
<h2>The idea: the road not taken</h2>
<aside class="plain"><p>Customers with the loyalty app spend more than customers without it. Did the app make them spend more? To know, you would have to see the same customers twice in the same month: once with the app and once without. The difference would be the effect of the app. You only ever see one of the two.</p>
<p>That is the whole difficulty of causal questions. A [[causal effect]] is a comparison between what happened and what would have happened otherwise. The second half, the [[counterfactual]], is never observed. Every method in this unit is a way of finding a stand-in for it: another group of people, or the same people at another time, that tells you what would have happened.</p></aside>
<div data-formula="u15-ate"></div>
<p>For one person the effect cannot be known. For a group, the average effect can be estimated, provided the comparison group really shows what would have happened to the treated group without the treatment. Statistics up to here answered “how large is the difference, and could it be chance?”. This unit asks a different question: “is the comparison fair?”</p>

<h2>Why a coin toss is so powerful</h2>
<aside class="plain"><p>Customers who install a loyalty app are not like those who do not: they shopped more to begin with. Comparing the two groups mixes up the effect of the app with the kind of customer who chooses it. This is [[selection bias]]. If a coin decides who gets the app, the two groups are alike in everything, on average: earlier spending, age, enthusiasm, and all the things nobody thought to record. Any later difference can only come from the app, or from chance, and chance is what weeks 5 and 6 taught you to quantify.</p></aside>
<div data-predict="u15-p1"></div>
<div data-lab="u15-rct"></div>
<aside class="key"><p>Randomisation is the only method that balances the causes you did not measure. Everything that follows is for the many situations in which you cannot randomise, and it always rests on assumptions that the data cannot fully check.</p></aside>

<h2>Drawing your assumptions</h2>
<aside class="plain"><p>Without randomisation you need to say how you believe the variables hang together. A [[causal diagram]] does that with arrows: an arrow from A to B means “A influences B”. Three small patterns explain most mistakes.</p>
<ul>
<li>A <b>common cause</b>, or [[confounder]]: a third variable influences both the supposed cause and the outcome. Hot weather raises ice-cream sales and the number of bathing accidents. The two then move together without either causing the other. Remedy: compare like with like, by holding the common cause constant.</li>
<li>A <b>step on the way</b>, or [[mediator]]: the cause works through it. Training improves product knowledge, and product knowledge improves sales. If you hold product knowledge constant, you remove the very path by which training works, and wrongly conclude that it does nothing.</li>
<li>A <b>common effect</b>, or [[collider]]: both variables influence a third. Skill and friendliness both help to get hired. Among those hired, the two are negatively related even if they are unrelated among all applicants: whoever was hired despite little skill must have been very friendly. Holding a common effect constant, or looking only at one of its groups, creates an association out of nothing.</li>
</ul></aside>
<div data-lab="u15-dag"></div>
<aside class="trap"><p>“Adjust for everything you have” is wrong. Adjusting for a confounder removes bias. Adjusting for a mediator hides part of the effect. Adjusting for a collider creates bias. The data cannot tell you which is which: as soon as the first variable may also influence the second directly, the same three columns of numbers are compatible with all three diagrams. Only knowledge of the subject can.</p></aside>
<div data-formula="u15-adjust"></div>

<h2>Making groups comparable: propensity scores</h2>
<aside class="plain"><p>With many characteristics, comparing like with like group by group runs out of data: there are too many groups. The [[propensity score]] packs all recorded characteristics into one number per person: the probability of receiving the treatment, given those characteristics. It is estimated with a logistic regression (week 11).</p>
<p>The score is then used to rebalance the groups. With [[inverse probability weighting]], each person gets a weight: the more surprising it is that this person ended up in their group, the more the person counts. A treated person who had only a 10 % chance of being treated stands for ten similar people, nine of whom are in the other group. After weighting, both groups look like the whole population, and their difference is a fair comparison, as far as the recorded characteristics go.</p></aside>
<div data-formula="u15-ipw"></div>
<div data-lab="u15-ipw"></div>
<aside class="trap"><p>Two checks belong to every such analysis. <b>Balance:</b> after weighting, do the groups agree in the recorded characteristics? <b>[[Overlap]]:</b> are there people of each kind in both groups? If some kind of person is practically always treated, the data contain nobody to compare them with, and their weights explode. A third condition cannot be checked at all: that nothing important went unrecorded.</p></aside>

<h2>Before and after, with a comparison group</h2>
<aside class="plain"><p>Sales in the remodelled stores went up. Was it the remodelling, or would sales have gone up anyway? [[Difference-in-differences]] answers with a second group: stores that were not remodelled. Their change over the same period shows what would have happened without the remodelling. Subtract it from the change in the remodelled stores, and what remains is the effect.</p>
<p>The two groups need not be alike. One may sell more than the other throughout. What the method assumes is that, without the treatment, both would have <i>moved in parallel</i>: the [[parallel trends]] assumption. The period before the change lets you check whether they did so in the past.</p></aside>
<div data-formula="u15-did"></div>
<div data-lab="u15-did"></div>

<h2>When a rule decides: regression discontinuity</h2>
<aside class="plain"><p>Sometimes a treatment is handed out by a threshold: a badge for sellers with at least 4.5 stars, a discount for orders above €100, a therapy for patients above a laboratory value. A seller with 4.49 stars and one with 4.51 are practically the same, and yet one has the badge and the other has not. Close to the threshold, the rule works like a coin toss. A jump in the outcome exactly at the threshold is the effect of the treatment. This is [[regression discontinuity]].</p></aside>
<div data-lab="u15-rd"></div>

<h2>What no method can repair</h2>
<p>Every method for observational data replaces the coin toss by an assumption. Adjustment and weighting assume that all common causes were recorded. Difference-in-differences assumes parallel trends. Regression discontinuity assumes that nothing else changes at the threshold and that nobody can steer precisely to one side of it. A careful analysis states its assumption in plain words, shows the checks that are possible, and says how strong an unrecorded cause would have to be to overturn the result.</p>
`,
  work: T`<p><b>Did the activity work?</b> The most common causal question in commercial analytics, and the one most often answered with a comparison that is not fair.</p>
<ul>
<li><b>Targeting is confounding.</b> Field teams visit the accounts with the highest potential. Visited accounts then sell more than others, whether or not the visits achieve anything. The simple comparison measures the quality of the targeting, not the effect of the visits. The lab “Who gets the app?” is this situation.</li>
<li><b>In treatment data, the same thing is called confounding by indication.</b> A newer medicine is often given to patients for whom the older ones did not work. They are sicker to begin with, so the newer medicine can look worse in raw outcome data even when it is better.</li>
<li><b>Build the comparison into the roll-out.</b> A campaign that starts everywhere on the same day leaves no comparison group. One that starts in some regions first, chosen by lot, is an experiment at almost no cost. If the regions were chosen for other reasons, difference-in-differences with a look at the earlier trends is the next best thing.</li>
<li><b>Accounts chosen because of a bad quarter recover by themselves.</b> That is regression to the mean (week 8), and a comparison group selected by the same rule is the cure.</li>
<li><b>Say what was not recorded.</b> An analysis that adjusts for region, size and past sales has not adjusted for the relationship between a customer and the company. State the gap; do not let the method's name suggest that it was closed.</li>
</ul>`,
  quiz: [
    { q: "People who take vitamin supplements are, on average, healthier than people who do not. Why does this not show that supplements improve health?", options: ["The difference could be chance.", "People who take supplements differ in other ways: they tend to eat better, exercise more and be better off.", "Vitamins cannot be measured.", "It does show it."], answer: 1, why: "The groups chose themselves, and what made them choose also affects their health. This is confounding through self-selection. Large randomised trials of several popular supplements found no benefit." },
    { q: "In an experiment, a coin toss decides who receives the treatment. What does the coin achieve?", options: ["It makes the treatment work better.", "It makes both groups the same size.", "It makes the groups alike on average in all characteristics, recorded or not, so that a difference in outcome can only be the treatment or chance.", "It removes chance from the result."], answer: 2, why: "Randomisation cuts every link between a person's characteristics and the treatment they get. It is the only method that deals with the causes nobody thought of." },
    { q: "Among start-ups that received funding, those with the better business idea tend to have the weaker team. Among all start-ups, idea and team are unrelated. What explains the pattern?", options: ["Good ideas make teams worse.", "Funding goes to start-ups that are strong on idea or team. Among those funded, a weak team must have been made up for by a strong idea.", "Chance.", "Investors prefer weak teams."], answer: 1, why: "Funding is a common effect of both qualities, a collider. Looking only at the funded start-ups creates a negative association that does not exist in general." },
    { q: "Does a training course raise sales? An analyst compares participants with non-participants and “controls for” product knowledge measured after the course. The effect disappears. What went wrong?", options: ["Nothing: the course has no effect.", "Product knowledge is how the course works. Holding it constant removes the very effect that was to be measured.", "The sample was too small.", "Product knowledge is a confounder."], answer: 1, why: "Product knowledge after the course is a mediator, a step on the path from cause to outcome. Adjusting for it answers a different question: does the course help apart from what people learn in it?" },
    { q: "Sales rose by 8 % in regions with the campaign and by 5 % in regions without it. Under which assumption is 3 percentage points the effect of the campaign?", options: ["That the regions had equal sales before.", "That without the campaign, sales in both groups of regions would have changed by the same amount.", "That the campaign regions were larger.", "No assumption is needed."], answer: 1, why: "This is the parallel-trends assumption of difference-in-differences. The groups may differ in level; they must not differ in how they would have developed." }
  ],
  traps: [
    "Reading a difference between self-selected groups as an effect.",
    "Adjusting for a variable that lies on the path from cause to outcome.",
    "Selecting or adjusting on a common effect of cause and outcome.",
    "Believing that adjustment or weighting has dealt with causes that were not recorded.",
    "Using weights without checking balance and overlap.",
    "A before/after comparison without a comparison group.",
    "Difference-in-differences without looking at the trends before the change."
  ],
  terms: [
    ["causal effect", "The difference between what happens with a treatment and what would have happened to the same units without it."],
    ["counterfactual", "The outcome that would have occurred under the alternative that did not take place. It is never observed and must be estimated from a comparison."],
    ["average treatment effect", "The causal effect averaged over a group of people. Individual effects cannot be observed; averages can be estimated."],
    ["selection bias", "A distortion that arises because the groups compared were not formed by chance, so that they differ in ways related to the outcome."],
    ["causal diagram", "A drawing in which arrows show which variables are assumed to influence which. It makes the assumptions behind an analysis explicit."],
    ["mediator", "A variable through which a cause has its effect: a step on the path from cause to outcome."],
    ["collider", "A variable that is influenced by two others: their common effect. Selecting or adjusting on it creates an association between them."],
    ["adjustment", "Comparing treated and untreated units that agree in other characteristics, by forming groups or by regression, in order to remove confounding."],
    ["propensity score", "The probability that a unit receives the treatment, given its recorded characteristics. Usually estimated by logistic regression."],
    ["inverse probability weighting", "Weighting each unit by one over the probability of the treatment it actually received, so that both groups resemble the whole population."],
    ["overlap", "The condition that every kind of unit has a real chance of being in either group. Without it there is nobody to compare with."],
    ["difference-in-differences", "The change over time in a treated group minus the change over the same time in an untreated group."],
    ["parallel trends", "The assumption that, without the treatment, treated and comparison group would have changed by the same amount."],
    ["regression discontinuity", "Estimating an effect from the jump in an outcome at a threshold that decides who is treated."],
    ["natural experiment", "A situation in which circumstances outside the researcher's control assigned a treatment in a way that is as good as random."]
  ],
  nbnote: "It simulates every situation of this page with a known true effect, so that each method can be checked against the truth, and puts comparison within groups and adjustment by regression side by side. Exercise 15.4 adds a placebo test for difference-in-differences.",
  exercises: [
    ["15.1", "Confounding and adjustment", "Does the loyalty app make customers spend more?", "Retail"],
    ["15.2", "Collider bias", "The puzzling trade-off among hired applicants", "HR analytics"],
    ["15.3", "Propensity scores and weighting", "Did the disease-management programme reduce days in hospital?", "Health insurance"],
    ["15.4", "Difference-in-differences", "Did the new store layout raise sales?", "Retail chain"],
    ["15.5", "Regression discontinuity", "What is the “top-rated” badge worth?", "Online marketplace"]
  ]
});

SVL.predict("u15-p1", { q: "A retailer finds that customers with its loyalty app spend €47 more per month than customers without it. What is the most likely size of the app's effect on spending?", options: ["About €47", "More than €47", "Much less than €47, possibly nothing", "It must be negative"], answer: 2, why: "Much less. The customers who install a retailer's app are its keenest customers already; they would spend more than the others with or without it. The €47 is the app's effect plus the difference between the kinds of customer, and the second part is usually the larger one." });

SVL.formula("u15-ate", {
  title: "What a simple comparison measures",
  tex: T`\p{naive}{\bar{y}_{\text{treated}} - \bar{y}_{\text{untreated}}} \;=\; \p{eff}{\text{average effect}} \;+\; \p{sel}{\text{selection bias}}`,
  say: "the difference between the average outcome of the treated and of the untreated equals the average effect of the treatment plus the selection bias.",
  parts: [
    ["naive", T`\bar{y}_{\text{treated}} - \bar{y}_{\text{untreated}}`, "the simple comparison", "What the data show directly: the mean outcome of those who got the treatment minus the mean of those who did not."],
    ["eff", T`\text{average effect}`, "what the treatment does", "How much the outcome of the treated differs, on average, from what it would have been without the treatment."],
    ["sel", T`\text{selection bias}`, "what the choice of people does", "How much the treated would have differed from the untreated anyway, without any treatment. Zero if a coin decided who was treated."]
  ],
  example: T`<p>App users spend €142 a month, other customers €95: a difference of €47.</p>
<p>Suppose the app users would have spent €134 without the app (this cannot be observed). Then the effect of the app is \(142 - 134 = 8\) euros and the selection bias is \(134 - 95 = 39\) euros: \(47 = 8 + 39\).</p>`,
  why: T`<p>All methods of this unit attack the second term: randomisation makes it zero by design, the others try to remove it by comparing like with like.</p>`
});
SVL.formula("u15-adjust", {
  title: "Adjustment: compare within groups, then average",
  tex: T`\p{eff}{\text{adjusted effect}} \;=\; \sum_{\p{z}{z}} \p{diff}{\big(\bar{y}_{\text{treated},\,z} - \bar{y}_{\text{untreated},\,z}\big)} \times \p{w}{P(z)}`,
  say: "the adjusted effect equals the sum, over all groups z of the confounder, of the difference between treated and untreated within that group, multiplied by the share of that group in the population.",
  parts: [
    ["z", "z", "a group of the confounder", "For example light shoppers and heavy shoppers. Within one group, people are alike in this respect."],
    ["diff", T`\bar{y}_{\text{treated},z} - \bar{y}_{\text{untreated},z}`, "the comparison within one group", "Treated against untreated among people of the same kind: a fair comparison, if z is the only common cause."],
    ["w", "P(z)", "the share of the group", "How large the group is in the whole population. Large groups count for more."],
    ["eff", T`\text{adjusted effect}`, "the weighted average", "The within-group differences, averaged over the population."]
  ],
  example: T`<p>Light shoppers are 70 % of customers: with the app they spend €62, without it €55, a difference of €7. Heavy shoppers are 30 %: €190 against €180, a difference of €10.</p>
<p>Adjusted effect: \(0.7 \times 7 + 0.3 \times 10 = 7.9\) euros.</p>
<p>If 10 % of light and 60 % of heavy shoppers have the app, the simple comparison of all app users with all others gives €154 against €75, a difference of €79, ten times too large.</p>`,
  why: T`<p>A multiple regression with the confounder as an extra variable (week 10) does the same job for many variables and for numbers instead of groups.</p>`
});
SVL.formula("u15-ipw", {
  title: "Inverse probability weights",
  tex: T`\p{w}{w_i} \;=\; \begin{cases} \dfrac{1}{\p{e}{e_i}} & \text{if person } i \text{ was treated} \\[2ex] \dfrac{1}{1 - \p{e}{e_i}} & \text{if person } i \text{ was not treated} \end{cases}`,
  say: "the weight of person i equals one divided by their propensity score if they were treated, and one divided by one minus their propensity score if they were not.",
  parts: [
    ["w", "w_i", "the weight of person i", "How many people this person stands for in the weighted comparison."],
    ["e", "e_i", "the propensity score of person i", "The estimated probability, between 0 and 1, that someone with this person's recorded characteristics is treated."]
  ],
  example: T`<p>A treated person with a propensity score of 0.8 gets the weight \(1/0.8 = 1.25\): being treated was the expected thing.</p>
<p>A treated person with a score of 0.1 gets \(1/0.1 = 10\): this person is rare among the treated and stands for ten people of the same kind.</p>
<p>An untreated person with a score of 0.8 gets \(1/(1 - 0.8) = 5\).</p>`,
  why: T`<p>After weighting, each kind of person is represented in both groups in proportion to its share of the whole population. A score close to 0 or 1 produces a huge weight: the warning sign of missing overlap.</p>`
});
SVL.formula("u15-did", {
  title: "Difference-in-differences",
  tex: T`\p{did}{\text{effect}} \;=\; \p{t}{\big(\bar{y}_{\text{treated, after}} - \bar{y}_{\text{treated, before}}\big)} \;-\; \p{c}{\big(\bar{y}_{\text{comparison, after}} - \bar{y}_{\text{comparison, before}}\big)}`,
  say: "the estimated effect equals the change in the treated group, from before to after, minus the change in the comparison group over the same time.",
  parts: [
    ["t", T`\bar{y}_{\text{treated, after}} - \bar{y}_{\text{treated, before}}`, "the change in the treated group", "It contains the effect of the treatment and everything else that changed over time."],
    ["c", T`\bar{y}_{\text{comparison, after}} - \bar{y}_{\text{comparison, before}}`, "the change in the comparison group", "It contains only the “everything else”: what would have happened anyway."],
    ["did", T`\text{effect}`, "the difference of the two differences", "The part of the change that the comparison group does not show."]
  ],
  example: T`<p>Remodelled stores: average monthly sales rise from €100,000 to €118,000, a change of +18. Other stores: from €85,000 to €91,000, a change of +6.</p>
<p>Estimated effect: \(18 - 6 = 12\), that is €12,000 per store and month.</p>`,
  why: T`<p>A lasting difference in level between the groups cancels in each bracket. A change that hits everybody cancels between the brackets. What does not cancel is a difference in trend, which is why the earlier periods must be inspected.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u15-rct", {
  title: "Who gets the app?",
  lead: T`600 customers of a retailer (exercise 15.1). Some have the loyalty app. Does the app make them spend more?`,
  controls: [O("who", "Who gets the app", [["self", "customers decide themselves"], ["coin", "a coin decides"]], "self", { seg: true }), R("eff", "True effect of the app on monthly spending", -10, 30, 1, 8, { fmt: v => "€ " + v }), C("un", "App users also differ in a way that nobody recorded", false), B("again", "Other customers", { again: true })],
  plots: [{ id: "sc", height: 300, title: "Spending before and after the app was offered" }, { id: "est", height: 150, title: "Estimated effect of the app, with 95 % confidence interval" }],
  stats: [["bal", "Earlier spending: no app / app"], ["naive", "Simple comparison"], ["adj", "Comparing customers with the same earlier spending"], ["truth", "True effect"]],
  sim(L) { const r = L.rng; L.data = S.range(600, () => ({ z: r.lnorm(Math.log(80), 0.45), u: r.norm(), e: r.norm(0, 14), v: r.u(), coin: r.u() })); },
  draw(L) {
    const d = L.data, s = L.s, A = d.map(o => (s.who === "coin" ? (o.coin < 0.5 ? 1 : 0) : (o.v < S.expit(1.3 * (o.z - 95) / 40 + (s.un ? 0.9 * o.u : 0)) ? 1 : 0)));
    const y = d.map((o, i) => 12 + 0.9 * o.z + (s.un ? 10 * o.u : 0) + s.eff * A[i] + o.e), z = d.map(o => o.z), P = L.P.sc, E = L.P.est;
    const g = (a, k) => a.filter((_, i) => A[i] === k), w = S.welch(g(y, 1), g(y, 0)), ci = w.ci(0.95), fit = S.ols(d.map((o, i) => [1, A[i], o.z]), y), al = fit.b[1] - 1.96 * fit.se[1], ah = fit.b[1] + 1.96 * fit.se[1];
    P.begin([0, 280], [0, 320], { xlabel: "monthly spending before, in €", ylabel: "monthly spending now, in €" });
    P.dots(g(z, 0), g(y, 0), { color: "blue", r: 3, alpha: 0.5, ring: false }).dots(g(z, 1), g(y, 1), { color: "orange", r: 3, alpha: 0.55, ring: false, shape: "square" });
    P.hline(S.mean(g(y, 0)), { color: "blue", dash: [6, 4] }).hline(S.mean(g(y, 1)), { color: "orange", dash: [6, 4] });
    P.legend([{ label: "no app", color: "blue", kind: "dot" }, { label: "app", color: "orange", kind: "square" }, { label: "dashed: average spending now", color: "ink2", kind: "dash" }]);
    const lo = Math.min(-15, ci[0] - 5, al - 5), hi = Math.max(40, ci[1] + 5, ah + 5);
    E.begin([lo, hi], [-0.7, 1.9], { yaxis: false, grid: false, xgrid: true, xlabel: "effect on monthly spending, in €" });
    E.vline(0, { color: "axis", dash: false }).vline(s.eff, { color: "ink", label: "truth" });
    E.hbar(1.15, ci[0], ci[1], { color: "orange", width: 3, mid: w.diff, r: 5.5 }).hbar(0, al, ah, { color: "blue", width: 3, mid: fit.b[1], r: 5.5 });
    E.textPx(E.m.l + 2, E.Y(1.15) - 11, "simple comparison", { size: 11.5 }).textPx(E.m.l + 2, E.Y(0) - 11, "same earlier spending", { size: 11.5 });
    L.set("bal", "€ " + fmt(S.mean(g(z, 0)), 0) + " / € " + fmt(S.mean(g(z, 1)), 0)); L.set("naive", "€ " + sgn(w.diff, 1) + " (" + fmt(ci[0], 0) + " to " + fmt(ci[1], 0) + ")"); L.set("adj", "€ " + sgn(fit.b[1], 1) + " (" + fmt(al, 0) + " to " + fmt(ah, 0) + ")"); L.set("truth", "€ " + sgn(s.eff, 0));
    const offN = s.eff < ci[0] || s.eff > ci[1], offA = s.eff < al || s.eff > ah;
    L.say(s.who === "coin" ? `A coin decided. Both groups spent about the same before (€ ${fmt(S.mean(g(z, 0)), 0)} and € ${fmt(S.mean(g(z, 1)), 0)})` + (s.un ? ", and they are alike in the unrecorded characteristic too" : "") + `. The simple comparison, € ${sgn(w.diff, 1)}, is a fair estimate of the true effect of € ${s.eff}. No adjustment is needed, though comparing customers with the same earlier spending makes the estimate more precise.`
      : `The customers chose. Those with the app already spent € ${fmt(S.mean(g(z, 1)), 0)} a month before, the others € ${fmt(S.mean(g(z, 0)), 0)}: the orange squares sit further to the right. The simple comparison says € ${sgn(w.diff, 0)}; the truth is € ${s.eff}. ` + (s.un ? `Comparing customers with the same earlier spending gives € ${sgn(fit.b[1], 1)}` + (offA ? ", still wrong: the app users also differ in something that was not recorded, and no analysis of the recorded data can remove that. Only the coin can." : ", close to the truth in this sample, but only by luck: draw other customers.") : `Comparing customers with the same earlier spending gives € ${sgn(fit.b[1], 1)}, close to the truth, because here earlier spending is the only thing in which the groups differ.`));
  },
  read: T`<p>Top: each customer is a marker, placed by spending before (across) and now (up). Bottom: two estimates of the app's effect with their confidence intervals, against the truth (dashed line).</p>`,
  tryit: ["Customers decide: how far is the simple comparison from the truth? Now let the coin decide.", "Set the true effect to 0. What does the simple comparison report when customers decide?", "Tick “differ in a way that nobody recorded”. Does the adjusted comparison still work? Does the coin?"],
  shows: T`<p>When people choose their own treatment, the simple comparison measures who they are as much as what the treatment does. Adjustment repairs this only for what was recorded. Randomisation repairs it for everything.</p>`
});

SVL.lab("u15-dag", {
  title: "Adjust or not? It depends on the arrows",
  lead: T`Three situations with the same kind of data: two variables and a third one in the background. In each, the question is what happens to the outcome if the first variable is changed (the collider case is exercise 15.2).`,
  controls: [O("st", "The third variable is", [["conf", "a common cause"], ["med", "a step on the way"], ["coll", "a common effect"]], "conf", { seg: true }), C("adj", "Hold the third variable constant", false), B("again", "New data", { again: true })],
  plots: [{ id: "dag", height: 250, title: "How the variables hang together" }, { id: "sc", height: 250, title: "The data" }],
  cols: 2,
  stats: [["raw", "Slope, third variable ignored"], ["adj", "Slope, third variable held constant"], ["truth", "What changing the first variable really does"], ["right", "The right analysis"]],
  ST: {
    conf: { x: "ice-cream sales", y: "bathing accidents", z: "temperature", truth: 0, right: "hold it constant" },
    med: { x: "hours of training", y: "sales", z: "product knowledge", truth: 0.9, right: "do not hold it constant" },
    coll: { x: "skill", y: "friendliness", z: "interview score", truth: 0, right: "do not hold it constant" }
  },
  sim(L) { const r = L.rng; L.data = S.range(330, () => [r.norm(), r.norm(), r.norm()]); },
  draw(L) {
    const st = L.s.st, adj = L.s.adj, T0 = L.def.ST[st], G = L.P.dag, P = L.P.sc;
    const V = L.data.map(([a, b, c]) => (st === "conf" ? { z: a, x: a + 0.8 * b, y: a + 0.8 * c } : st === "med" ? { x: a, z: a + 0.6 * b, y: 0.8 * (a + 0.6 * b) + 0.1 * a + 0.6 * c } : { x: a, y: b, z: a + b + 0.5 * c }));
    const x = V.map(v => v.x), y = V.map(v => v.y), z = V.map(v => v.z), zc = adj ? "orange" : "ink2";
    dag(G, { x: [0.17, 0.2, T0.x.replace(" of ", "\nof ").replace("ice-cream ", "ice-cream\n").replace("bathing ", "bathing\n"), "ink2"], y: [0.83, 0.2, T0.y.replace("bathing ", "bathing\n"), "ink2"], z: [0.5, 0.8, T0.z + (adj ? "\n(held constant)" : ""), zc, adj] },
      st === "conf" ? [["z", "x"], ["z", "y"], ["x", "y", { dash: [5, 5], color: "mute" }]] : st === "med" ? [["x", "z"], ["z", "y"], ["x", "y", { width: 1.2 }]] : [["x", "z"], ["y", "z"], ["x", "y", { dash: [5, 5], color: "mute" }]]);
    G.textPx(G.w / 2, G.h - 8, st === "med" ? "thin arrow: a small direct effect" : "dashed: no effect of the first on the second", { align: "center", size: 11.5 });
    const q1 = S.quantile(z, 1 / 3), q2 = S.quantile(z, 2 / 3), grp = z.map(v => (v < q1 ? 0 : v < q2 ? 1 : 2)), cols = ["blue", "aqua", "orange"], shapes = ["circle", "triangle", "square"];
    const lo = Math.min(...x) - 0.3, hi = Math.max(...x) + 0.3, raw = S.linreg(x, y), fit = S.ols(V.map(v => [1, v.x, v.z]), y);
    P.begin([lo, hi], [Math.min(...y) - 0.3, Math.max(...y) + 0.3], { xlabel: T0.x + " (standardised)", ylabel: T0.y });
    [0, 1, 2].forEach(k => P.dots(x.filter((_, i) => grp[i] === k), y.filter((_, i) => grp[i] === k), { color: cols[k], shape: shapes[k], r: 3.2, alpha: 0.6, ring: false }));
    P.line([lo, hi], [raw.predict(lo), raw.predict(hi)], { color: "ink", width: adj ? 1.4 : 2.6, dash: adj ? [5, 4] : null });
    if (adj) [0, 1, 2].forEach(k => { const zm = S.mean(z.filter((_, i) => grp[i] === k)), xs = x.filter((_, i) => grp[i] === k), a = Math.min(...xs), b = Math.max(...xs), f = v => fit.b[0] + fit.b[1] * v + fit.b[2] * zm; P.line([a, b], [f(a), f(b)], { color: cols[k], width: 2.8 }); });
    P.legend([{ label: "low " + T0.z, color: "blue", kind: "dot" }, { label: "medium", color: "aqua", kind: "triangle" }, { label: "high", color: "orange", kind: "square" }, { label: adj ? "all points together (coloured lines: within each third)" : "line through all points", color: "ink", kind: adj ? "dash" : "line" }]);
    L.set("raw", sgn(raw.b1, 2)); L.set("adj", sgn(fit.b[1], 2)); L.set("truth", T0.truth === 0 ? "nothing (0)" : sgn(T0.truth, 1) + " (almost all of it through " + T0.z + ")"); L.set("right", T0.right);
    L.say({ conf: adj ? `Within days of similar temperature, ice-cream sales and bathing accidents are unrelated: the three lines are flat (slope ${sgn(fit.b[1], 2)}). The association in the whole data came entirely from temperature driving both. Holding the common cause constant gives the right answer.` : `Ice-cream sales and bathing accidents rise together (slope ${sgn(raw.b1, 2)}), though neither causes the other. Look at the colours: the hot days are top right, the cool days bottom left. Tick the box to compare days of similar temperature.`,
      med: adj ? `Among people with the same product knowledge, more training hardly goes with more sales (slope ${sgn(fit.b[1], 2)}). That is not the effect of training: it is what is left of it once its main channel has been closed. The true effect of training, through knowledge, is ${sgn(T0.truth, 1)}. Holding a step on the way constant hides the effect.` : `More training goes with more sales (slope ${sgn(raw.b1, 2)}), and that is the true effect: training builds product knowledge, and knowledge sells. Here the unadjusted line is the right answer. Tick the box to see what “controlling for” knowledge does.`,
      coll: adj ? `Among applicants with a similar interview score, the more skilled are the less friendly (slope ${sgn(fit.b[1], 2)}): to reach the same score with less skill, one needs more friendliness. In the top third, the people who get hired, a trade-off appears that does not exist among applicants in general. Holding a common effect constant creates the association.` : `Among all applicants, skill and friendliness are unrelated (slope ${sgn(raw.b1, 2)}), which is the truth. Both raise the interview score. Tick the box to look within groups of similar score.` }[st]);
  },
  read: T`<p>Left: the assumed structure; an arrow means “influences”. Right: the data, one marker per observation, coloured by the level of the third variable. The black line ignores the third variable. The coloured lines, after ticking the box, compare only observations with a similar value of it.</p>`,
  tryit: ["Common cause: does adjusting move the estimate towards the truth or away from it?", "A step on the way: the same question.", "Common effect: the same question. Then look only at the orange markers: those are the people who were hired.", "With the box unticked, the first two data sets look much alike. What tells you which of the two diagrams applies?"],
  shows: T`<p>The same operation, holding a third variable constant, removes bias in one structure and creates it in the other two. The decision cannot be read off the data; it comes from understanding how the variables arise.</p>`
});

SVL.lab("u15-ipw", {
  title: "Weighting until the groups look alike",
  lead: T`1,200 people insured with a health fund (exercise 15.3). About a third were enrolled in a disease-management programme, the sicker ones more often. Did the programme reduce their days in hospital?`,
  controls: [R("k", "How strongly poor health leads to enrolment", 0, 3, 0.1, 0.8), C("un", "Enrolment also depends on something that was not recorded", false), B("again", "Other insured people", { again: true })],
  plots: [{ id: "ps", height: 260, title: "Estimated probability of being enrolled" }, { id: "bal", height: 260, title: "How much the groups differ, before and after weighting" }],
  cols: 2,
  stats: [["naive", "Simple comparison"], ["ipw", "After weighting"], ["truth", "True effect"], ["w", "Largest weight"], ["ess", "People the weighted groups are worth"]],
  sim(L) {
    const r = L.rng; L.data = S.range(1200, () => { const age = r.norm(68, 8), chronic = Math.min(5, r.pois(1.6)), prior = r.pois(Math.exp(0.3 + 0.35 * chronic + 0.02 * (age - 68))); return { age, chronic, prior, u: r.norm(), v: r.u(), e: r.norm(0, 2.2) }; });
    const zs = k => { const a = L.data.map(d => d[k]), m = S.mean(a), s = S.sd(a); return a.map(v => (v - m) / s); }, za = zs("age"), zc = zs("chronic"), zp = zs("prior"), sv = za.map((_, i) => 0.5 * za[i] + 0.8 * zc[i] + 0.7 * zp[i]), ss = S.sd(sv);
    L.data.forEach((d, i) => { d.z = [za[i], zc[i], zp[i]]; d.s = sv[i] / ss; });
  },
  draw(L) {
    const d = L.data, k = L.s.k, un = L.s.un, Pp = L.P.ps, Bp = L.P.bal;
    const A = d.map(o => (o.v < S.expit(-0.7 + k * o.s + (un ? 0.9 * o.u : 0)) ? 1 : 0)), y0 = d.map(o => Math.max(0, 8 + 2.2 * o.s + (un ? 1.6 * o.u : 0) + o.e)), y1 = y0.map(v => Math.max(0, v - 1.5)), y = y0.map((v, i) => (A[i] ? y1[i] : v)), truth = S.mean(y1.map((v, i) => v - y0[i]));
    const fit = S.glm(d.map(o => [1].concat(o.z)), A, "binomial"), ps = d.map(o => S.clamp(S.expit(S.dot([1].concat(o.z), fit.b)), 0.004, 0.996)), w = ps.map((p, i) => (A[i] ? 1 / p : 1 / (1 - p)));
    const wm = (vals, g) => { let a = 0, b = 0; vals.forEach((v, i) => { if (A[i] === g) { a += w[i] * v; b += w[i]; } }); return a / b; }, um = (vals, g) => S.mean(vals.filter((_, i) => A[i] === g));
    const naive = um(y, 1) - um(y, 0), ipw = wm(y, 1) - wm(y, 0), ess = [0, 1].map(g => { let a = 0, b = 0; w.forEach((v, i) => { if (A[i] === g) { a += v; b += v * v; } }); return a * a / b; });
    const hT = S.hist(ps.filter((_, i) => A[i]), 0, 1, 25), hC = S.hist(ps.filter((_, i) => !A[i]), 0, 1, 25), mids = S.range(25, i => (i + 0.5) / 25), top = Math.max(...hT.counts, ...hC.counts) * 1.15;
    Pp.begin([0, 1], [-top, top], { yaxis: false, grid: false, xlabel: "estimated probability of enrolment (propensity score)", xfmt: v => pct(v, 0) });
    Pp.bars(mids, hT.counts, { w: 0.04, color: "orange", radius: 2 }).bars(mids, hC.counts.map(v => -v), { w: 0.04, color: "blue", radius: 2 }).hline(0, { dash: false, color: "axis" });
    Pp.legend([{ label: "enrolled (upwards)", color: "orange", kind: "rect" }, { label: "not enrolled (downwards)", color: "blue", kind: "rect" }]);
    const names = ["age", "chronic conditions", "earlier days in hospital"], smd = j => { const v = d.map(o => o.z[j]); return [um(v, 1) - um(v, 0), wm(v, 1) - wm(v, 0)]; }, sm = [0, 1, 2].map(smd), xm = Math.max(0.6, ...sm.map(v => Math.abs(v[0]) + 0.15));
    Bp.begin([-0.4, xm], [-0.6, 2.9], { yaxis: false, grid: false, xgrid: true, xlabel: "difference between the groups, in standard deviations" });
    Bp.rect(-0.1, -0.6, 0.1, 2.9, { color: "aqua", alpha: 0.18 }).vline(0, { color: "axis", dash: false });
    sm.forEach((v, j) => { const yy = 2 - j; Bp.seg(v[0], yy, v[1], yy, { color: "mute", width: 2 }); Bp.textPx(Bp.X(0.13), Bp.Y(yy) - 11, names[j], { size: 11.5 }); });
    Bp.dots(sm.map(v => v[0]), [2, 1, 0], { color: "blue", r: 5.5, hollow: true }).dots(sm.map(v => v[1]), [2, 1, 0], { color: "blue", r: 5.5 });
    Bp.legend([{ label: "before weighting", color: "blue", kind: "ring" }, { label: "after weighting", color: "blue", kind: "dot" }, { label: "close enough (within ± 0.1)", color: "aqua", kind: "rect" }]);
    const wmax = Math.max(...w), off = Math.max(...sm.map(v => Math.abs(v[1]))), balTxt = off <= 0.1 ? "After weighting, the groups agree in age, chronic conditions and earlier hospital stays: all three filled dots lie in the shaded band." : `Even after weighting, the groups still differ by up to ${fmt(off, 2)} standard deviations in a recorded characteristic: the balance check has failed, and the estimate should not be trusted.`;
    L.set("naive", sgn(naive, 1, " days")); L.set("ipw", sgn(ipw, 1, " days")); L.set("truth", sgn(truth, 1, " days")); L.set("w", fmt(wmax, 0)); L.set("ess", fmt(ess[0] + ess[1], 0) + " of 1,200");
    L.say((naive > 0 ? `The simple comparison says the programme <i>adds</i> ${fmt(naive, 1)} days in hospital. It does not: the people enrolled were older and sicker to begin with. ` : `The simple comparison says ${sgn(naive, 1)} days. `) + (un ? `${balTxt} The estimate, ${sgn(ipw, 1)} days, is still ${Math.abs(ipw - truth) > 0.5 ? "wrong" : "off"} (truth ${sgn(truth, 1)}), because enrolment also depended on something that is not in the data. Nothing in the two charts gives that away.` : `${balTxt} The estimate is ${sgn(ipw, 1)} days against a true effect of ${sgn(truth, 1)}.`) + (wmax > 30 ? ` Some people now carry weights of up to ${fmt(wmax, 0)}: there are hardly any healthy people among the enrolled, or sick ones among the others, and the few there are must stand for many. The weighted groups are worth only about ${fmt(ess[0] + ess[1], 0)} people, and the estimate becomes shaky.` : ""));
  },
  read: T`<p>Left: how likely each person was to be enrolled, judging by age, chronic conditions and earlier hospital stays. Enrolled people are stacked upwards, the others downwards; where both have bars, comparison is possible. Right: the difference between the groups in each characteristic, before (hollow) and after weighting (filled).</p>`,
  tryit: ["Default settings: compare the sign of the simple comparison with the truth.", "Raise “how strongly poor health leads to enrolment” to 3. What happens to the left-hand chart, the largest weight and the stability of the estimate?", "Tick the unrecorded cause. Which of the checks on this page notices it?"],
  shows: T`<p>Weighting by the propensity score makes the groups comparable in everything that was recorded, and the balance chart proves it. It needs overlap, and it is silent about what was not recorded.</p>`
});

SVL.lab("u15-did", {
  title: "Before and after, with a comparison group",
  lead: T`A retail chain remodels 20 stores at the start of month 13 and leaves 20 others as they are (exercise 15.4). Average monthly sales per store, in €1,000.`,
  controls: [R("eff", "True effect of the new layout", -10, 30, 1, 12), R("gap", "Head start of the remodelled stores", -30, 30, 1, 15), R("shock", "Something that hit all stores from month 13", -30, 30, 1, -10), R("tr", "Extra monthly growth of the remodelled stores, layout or not", -1.5, 1.5, 0.1, 0), B("again", "New data", { again: true })],
  plots: [{ id: "main", height: 320, label: "Monthly sales of remodelled and other stores before and after the remodelling" }],
  stats: [["ba", "Remodelled stores: after minus before"], ["ao", "After only: remodelled minus other"], ["did", "Difference-in-differences"], ["truth", "True effect"]],
  sim(L) { const r = L.rng; L.data = { c: S.range(24, () => r.norm(0, 1.5)), t: S.range(24, () => r.norm(0, 1.5)) }; },
  draw(L) {
    const s = L.s, m = S.range(24, i => i + 1), post = i => (i >= 12 ? 1 : 0), P = L.P.main;
    const yc = m.map((_, i) => 100 + 0.3 * i + s.shock * post(i) + L.data.c[i]), yt = m.map((_, i) => 100 + s.gap + (0.3 + s.tr) * i + (s.shock + s.eff) * post(i) + L.data.t[i]);
    const mean = (a, f) => S.mean(a.filter((_, i) => f(i))), tb = mean(yt, i => i < 12), ta = mean(yt, i => i >= 12), cb = mean(yc, i => i < 12), ca = mean(yc, i => i >= 12), did = ta - tb - (ca - cb), cf = yc.map(v => v + tb - cb);
    const all = yc.concat(yt, cf); P.begin([0.5, 26.5], [Math.min(...all) - 6, Math.max(...all) + 6], { xlabel: "month", ylabel: "sales per store, in €1,000", xticks: [1, 4, 8, 12, 16, 20, 24] });
    P.rect(12.5, Math.min(...all) - 6, 26.5, Math.max(...all) + 6, { color: "mute", alpha: 0.14 }).vline(12.5, { color: "ink", label: "remodelling" });
    P.line(m, yc, { color: "blue", width: 2.2 }).line(m.slice(12), cf.slice(12), { color: "orange", width: 1.8, dash: [5, 4] }).line(m, yt, { color: "orange", width: 2.2 });
    P.vbar(25.2, mean(cf, i => i >= 12), ta, { color: "ink", width: 2.5 }).text(25.5, (mean(cf, i => i >= 12) + ta) / 2, sgn(did, 0), { size: 12, weight: 600, color: "ink", halo: true });
    P.legend([{ label: "remodelled stores", color: "orange" }, { label: "other stores", color: "blue" }, { label: "remodelled stores, had they moved like the others", color: "orange", kind: "dash" }]);
    P.hover(h => { const i = Math.round(S.clamp(h.x, 1, 24)) - 1; return { x: i + 1, title: "month " + (i + 1), rows: [["remodelled stores", fmt(yt[i], 1), "orange"], ["other stores", fmt(yc[i], 1), "blue"]] }; });
    L.set("ba", sgn(ta - tb, 1)); L.set("ao", sgn(ta - ca, 1)); L.set("did", sgn(did, 1)); L.set("truth", sgn(s.eff, 0));
    L.say(`Before and after in the remodelled stores: ${sgn(ta - tb, 1)}. That includes whatever else changed (the other stores moved by ${sgn(ca - cb, 1)} over the same time). Remodelled against other stores after the change: ${sgn(ta - ca, 1)}, which includes the head start. Difference-in-differences removes both: ${sgn(ta - tb, 1)} minus ${sgn(ca - cb, 1)} = <b>${sgn(did, 1)}</b>; the truth is ${sgn(s.eff, 0)}. ` + (Math.abs(s.tr) >= 0.3 ? `But look at months 1 to 12: the two lines were already ${s.tr > 0 ? "drifting apart" : "converging"} before the remodelling. The method assumes that they would have stayed parallel, books the continuing drift as an effect of the layout, and is off by about ${fmt(Math.abs(12 * s.tr), 0)}.` : Math.abs(s.tr) >= 0.05 ? `The two lines drifted slightly apart or together even before the change, by ${fmt(Math.abs(s.tr), 1)} a month. That is hard to see in the chart, and it still shifts the estimate by about ${fmt(Math.abs(12 * s.tr), 1)}.` : "The two lines ran in parallel before the change, which is what the method needs."));
  },
  read: T`<p>Solid lines: average sales of the two groups of stores, month by month. Dashed: where the remodelled stores would be if they had changed exactly like the others. The black bar on the right is the gap between that and what happened: the estimated effect.</p>`,
  tryit: ["Default settings: which of the three estimates is close to the truth? Why are the other two wrong?", "Set the common change in month 13 to +20. Which estimates move?", "Give the remodelled stores an extra growth of 1 per month. Would you have noticed from the first twelve months?"],
  shows: T`<p>A comparison group removes everything that changes for all; the look at before and after removes every constant difference between the groups. What remains as an assumption is that the groups would have moved in parallel, and the earlier periods are the place to check it.</p>`
});

SVL.lab("u15-rd", {
  title: "A threshold as an experiment",
  lead: T`A marketplace awards a “top-rated” badge to sellers whose average rating reaches 4.5 stars (exercise 15.5). 500 sellers: their rating and their weekly orders.`,
  controls: [R("eff", "True effect of the badge on weekly orders", 0, 40, 1, 15), R("bw", "Use sellers within this distance of the threshold", 0.05, 0.5, 0.05, 0.25, { fmt: v => "± " + fmt(v, 2) + " stars" }), C("curve", "Orders rise faster and faster with the rating", false), B("again", "Other sellers", { again: true })],
  plots: [{ id: "main", height: 330, label: "Weekly orders against average rating, with a threshold at 4.5 stars" }],
  stats: [["naive", "All with badge minus all without"], ["rd", "Jump at the threshold"], ["n", "Sellers used"], ["truth", "True effect"]],
  sim(L) { const r = L.rng; L.data = S.range(500, () => ({ x: r.unif(3.7, 5), e: r.norm(0, 9) })); },
  draw(L) {
    const s = L.s, cut = 4.5, f = x => (s.curve ? 30 + 4 * Math.exp(2.6 * (x - 3.7)) : 30 + 55 * (x - 3.7)), d = L.data.map(o => ({ x: o.x, y: f(o.x) + (o.x >= cut ? s.eff : 0) + o.e })), P = L.P.main;
    const inw = d.filter(o => Math.abs(o.x - cut) <= s.bw), out = d.filter(o => Math.abs(o.x - cut) > s.bw), fit = S.ols(inw.map(o => [1, o.x >= cut ? 1 : 0, o.x - cut, (o.x >= cut ? 1 : 0) * (o.x - cut)]), inw.map(o => o.y)), jump = fit.b[1], lo = jump - 1.96 * fit.se[1], hi = jump + 1.96 * fit.se[1];
    const naive = S.mean(d.filter(o => o.x >= cut).map(o => o.y)) - S.mean(d.filter(o => o.x < cut).map(o => o.y));
    P.begin([3.7, 5], [0, Math.max(...d.map(o => o.y)) * 1.05], { xlabel: "average rating, in stars", ylabel: "orders per week" });
    P.rect(cut - s.bw, 0, cut + s.bw, 1e4, { color: "aqua", alpha: 0.1 }).dots(out.map(o => o.x), out.map(o => o.y), { color: "mute", r: 2.6, alpha: 0.6, ring: false });
    const below = inw.filter(o => o.x < cut), above = inw.filter(o => o.x >= cut);
    P.dots(below.map(o => o.x), below.map(o => o.y), { color: "blue", r: 3, alpha: 0.65, ring: false }).dots(above.map(o => o.x), above.map(o => o.y), { color: "orange", shape: "square", r: 3, alpha: 0.65, ring: false });
    P.line([cut - s.bw, cut], [fit.b[0] - fit.b[2] * s.bw, fit.b[0]], { color: "blue", width: 2.8 }).line([cut, Math.min(5, cut + s.bw)], [fit.b[0] + fit.b[1], fit.b[0] + fit.b[1] + (fit.b[2] + fit.b[3]) * Math.min(s.bw, 0.5)], { color: "orange", width: 2.8 });
    P.vline(cut, { color: "ink", label: "badge from 4.5 stars", left: true }).seg(cut, fit.b[0], cut, fit.b[0] + jump, { color: "ink", width: 4.5 });
    P.legend([{ label: "just below the threshold: no badge", color: "blue", kind: "dot" }, { label: "just above: badge", color: "orange", kind: "square" }, { label: "sellers not used", color: "mute", kind: "dot" }]);
    L.set("naive", sgn(naive, 0, " orders")); L.set("rd", sgn(jump, 1) + " (" + fmt(lo, 0) + " to " + fmt(hi, 0) + ")"); L.set("n", inw.length + " of 500"); L.set("truth", sgn(s.eff, 0, " orders"));
    L.say(`Sellers with the badge get ${fmt(naive, 0)} more orders a week than sellers without. ${s.eff < naive / 2 ? "Most" : "A good part"} of that is not the badge: better-rated sellers sell more anyway. Comparing only sellers within ${fmt(s.bw, 2)} stars of the threshold, with a straight line on each side, the jump is <b>${sgn(jump, 1)}</b> (95 % interval ${fmt(lo, 0)} to ${fmt(hi, 0)}); the true effect is ${sgn(s.eff, 0)}. ` + (inw.length < 90 ? `Only ${inw.length} sellers lie this close, so the estimate is noisy.` : s.curve && s.bw > 0.3 ? "With so wide a window, the straight lines no longer follow the curved relationship, and the bend is partly mistaken for a jump or hides it. Narrow the window." : ""));
  },
  read: T`<p>Each marker is a seller. Coloured markers lie inside the window around the threshold and are used; grey ones are ignored. The two lines are fitted separately below and above the threshold; the black bar between them, at 4.5 stars, is the estimated effect of the badge.</p>`,
  tryit: ["Compare “all with badge minus all without” with the jump at the threshold.", "Narrow the window to ± 0.05 stars and draw other sellers a few times. Then widen it to ± 0.5.", "Tick the curved relationship and compare a wide with a narrow window."],
  shows: T`<p>Right at a threshold, who gets the treatment is as good as random, and the jump in the outcome is its effect. The choice of window trades noise (narrow) against reliance on the assumed shape (wide). The result holds for units near the threshold, not for all.</p>`
});
})();
