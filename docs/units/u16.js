/* Unit 16 — Mixed models for grouped and repeated data (notebook 16_mixed_models.ipynb, new in the pull request) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;
const sgn = (v, d = 1) => (v >= 0 ? "+" : "−") + fmt(Math.abs(v), d);

SVL.unit({
  n: 16, part: 5, title: "Data in groups", short: "Mixed models", nb: "16_mixed_models",
  ask: "What changes when observations come in clusters: pupils in classes, visits per patient, stores per region?",
  time: [55, 180, 300],
  goals: [
    "recognise grouped and repeated data, and say why they contain less information than they seem to",
    "explain the intraclass correlation and compute a design effect",
    "explain a random-intercept model and its two kinds of variation",
    "explain partial pooling: why estimates for small groups are pulled towards the average",
    "read a model with random slopes for repeated measurements",
    "tell an effect within groups from a difference between groups"
  ],
  html: T`
<h2>The idea: observations that belong together</h2>
<aside class="plain"><p>Twenty-five pupils from one class are not twenty-five independent pieces of information about pupils in general. They share a teacher, a timetable and a neighbourhood, and resemble each other more than pupils picked from all over the country. Ten blood-pressure readings from one patient are not ten patients.</p>
<p>Almost all real data have this structure: patients within practices, stores within regions, months within customers. Such data are called [[clustered data]]. Every method up to week 11 assumed independent observations. Used on clustered data, they believe they have far more information than there is: confidence intervals come out too narrow and chance differences pass for effects.</p></aside>

<h2>How alike? The intraclass correlation</h2>
<aside class="plain"><p>Scores differ for two reasons: classes differ from each other, and pupils differ within a class. The [[intraclass correlation]] is the share of all variation that lies between the groups. If it is 0, a class is like a random handful of pupils. If it is 1, all pupils in a class are identical, and a class of 25 tells you no more than a single pupil.</p></aside>
<div data-formula="u16-icc"></div>
<div data-predict="u16-p1"></div>
<div data-formula="u16-deff"></div>
<div data-lab="u16-icc"></div>
<aside class="trap"><p>The number that counts is the number of groups, far more than the number of observations within them. A study of 2 schools with 500 pupils each is, for most purposes, a study of 2. If a treatment is given to whole groups (classes, practices, sales territories), the groups are the units of the experiment.</p></aside>

<h2>A model with two kinds of variation</h2>
<aside class="plain"><p>A [[mixed model]] writes down what the picture shows. Every observation is the overall average, plus something that belongs to its group, plus something individual. The group parts are not estimated as separate free numbers. They are treated as draws from a distribution of groups, and the model estimates how widely that distribution is spread. Such a group part is called a [[random intercept]].</p></aside>
<div data-formula="u16-model"></div>
<p>A regression coefficient that is the same for everybody, like the slope in week 9, is called a [[fixed effect]]. A mixed model has both kinds, hence the name.</p>

<h2>Partial pooling: borrowing strength</h2>
<aside class="plain"><p>How satisfied are the patients of each hospital ward? There are three ways to answer.</p>
<ul>
<li><b>No pooling:</b> each ward's own average. Honest, but for a ward with four questionnaires it is mostly noise.</li>
<li><b>Complete pooling:</b> the overall average for every ward. Stable, but it denies that wards differ.</li>
<li><b>[[Partial pooling]]:</b> a compromise for each ward, between its own average and the overall average. The less data a ward has, and the less wards differ in general, the closer its estimate moves to the overall average.</li>
</ul>
<p>A mixed model does the third, and it works out the right amount of compromise from the data themselves. This is the [[shrinkage]] of week 12, with one difference: nobody has to supply a prior. The spread between the groups plays that role, and it is estimated.</p></aside>
<div data-formula="u16-shrink"></div>
<div data-lab="u16-pool"></div>

<h2>Repeated measurements: random slopes</h2>
<aside class="plain"><p>When the same people are measured again and again, each person has a trajectory. People start at different levels, and they change at different speeds. A mixed model can give each person an own starting level and an own slope, both drawn from a distribution around the average line. The own slope is called a [[random slope]]. The model then answers two questions at once: how does the average person change, and how much do people differ in that?</p></aside>
<div data-lab="u16-slopes"></div>

<h2>Within and between</h2>
<aside class="plain"><p>Grouped data contain two different relationships, and they need not agree. People who exercise more have lower blood pressure: a difference <i>between</i> people. Right after exercising, a person's blood pressure is higher than usual: a change <i>within</i> a person. (It does not last: some hours later it is often a little lower than normal.) A regression that throws all measurements together reports a blend of the two that answers neither question.</p></aside>
<div data-formula="u16-wb"></div>
<div data-lab="u16-within"></div>
<aside class="trap"><p>A relationship between group averages says nothing certain about individuals. Regions with more doctors may have more illness without doctors making anyone ill. Concluding from groups to individuals is the [[ecological fallacy]]; it is Simpson's paradox of week 8 in another guise.</p></aside>
`,
  work: T`<p><b>Territories, accounts, months.</b> Commercial data are grouped several times over: monthly figures within accounts, accounts within territories, territories within regions.</p>
<ul>
<li><b>Count the right units.</b> A pilot runs in 4 territories and is compared with 4 others, 150 accounts each. A test on 600 against 600 accounts treats them as independent. With an intraclass correlation of only 0.05, the design effect is \(1 + 149 \times 0.05 = 8.5\): the 1,200 accounts are worth about 140, and the experiment has 8 units of assignment. Expect wide intervals and say so before the pilot starts.</li>
<li><b>Rank with shrinkage.</b> League tables of territories, representatives or accounts by a rate (share, growth, conversion) put the smallest units at the top and at the bottom, because small units produce extreme rates by chance. Estimates from a mixed model are fairer, and they change less from quarter to quarter.</li>
<li><b>Model trajectories.</b> Monthly sales per account after a launch are repeated measurements. A model with a random intercept and slope per account separates the average uptake curve from the differences between accounts, and uses accounts with a short history without letting them dominate.</li>
<li><b>Ask which relationship you want.</b> “Accounts with more visits have higher sales” compares different accounts. “When an account gets more visits than usual, its sales go up” is a statement within accounts, and much closer to the causal question of week 15.</li>
</ul>`,
  quiz: [
    { q: "A new teaching method is used in 2 classes of 25 pupils; 2 other classes serve as comparison. The analyst runs a t-test on 50 against 50 pupils and finds p = 0.01. What is wrong?", options: ["Nothing.", "The method was assigned to classes, and pupils of a class are alike. The comparison is in effect 2 against 2, and the test greatly overstates the evidence.", "The sample is too large.", "A t-test cannot be used for scores."], answer: 1, why: "Everything that makes a class special (teacher, room, time of day) is mixed up with the method. With two classes per arm, no analysis can separate them; the pupil-level test simply ignores the problem." },
    { q: "For pupils' test scores, the intraclass correlation of classes is 0.20. What does that mean?", options: ["20 % of pupils are in the wrong class.", "20 % of the total variation in scores lies between classes, 80 % between pupils within classes.", "Classes explain everything.", "The correlation between score and class size is 0.2."], answer: 1, why: "The intraclass correlation is the between-group share of the variance. Equivalently, the scores of two pupils from the same class have a correlation of 0.2." },
    { q: "A survey covers 3,000 patients in 100 practices, 30 per practice. The intraclass correlation is 0.05. Roughly how many independent patients is that worth?", options: ["3,000", "About 1,200", "About 300", "100"], answer: 1, why: "Design effect = 1 + (30 − 1) × 0.05 = 2.45. Effective sample size = 3,000 / 2.45 ≈ 1,220. Even a small intraclass correlation costs more than half of the information here." },
    { q: "A mixed model estimates the average of a ward with 4 questionnaires as much closer to the overall average than the ward's raw average. Why is that sensible?", options: ["It is a programming error.", "An average of 4 is mostly noise; the overall average is a much more reliable guide, so the best estimate lies near it.", "Small wards are always average.", "The model ignores small wards."], answer: 1, why: "This is partial pooling. The estimate weights the ward's own data by how much they can be trusted. With 400 questionnaires the same ward would keep almost exactly its own average." },
    { q: "Across people, those who sleep longer on average weigh less. An article concludes: “Sleep an hour more and you will lose weight.” What is wrong with that?", options: ["Nothing.", "A difference between people is being read as a change within a person. People who sleep longer may differ in many other ways.", "Sleep cannot be measured.", "The correlation must be positive."], answer: 1, why: "Between-person and within-person relationships are different things and can even have opposite signs. To learn what happens when one person sleeps more, you need repeated measurements of the same people, or an experiment." }
  ],
  traps: [
    "Analysing grouped or repeated data as if all observations were independent.",
    "Counting observations when the number of groups is what matters.",
    "Assigning a treatment to a few whole groups and testing at the level of individuals.",
    "Ranking groups of very different size by their raw averages.",
    "Reading a relationship between group averages as a relationship within individuals.",
    "Averaging repeated measurements away without checking whether the trajectories differ."
  ],
  terms: [
    ["clustered data", "Data in which observations fall into groups whose members resemble each other: pupils in classes, patients in practices, repeated measurements of the same person."],
    ["intraclass correlation", "The share of the total variance that lies between groups. Also the correlation between two observations from the same group. Abbreviated ICC."],
    ["design effect", "The factor by which clustering inflates the variance of an estimate compared with independent observations: 1 + (group size − 1) × ICC."],
    ["effective sample size", "The number of independent observations that would carry the same information as the clustered sample: the sample size divided by the design effect."],
    ["mixed model", "A regression model that contains both fixed effects, the same for everybody, and random effects, which vary from group to group around a common distribution."],
    ["random intercept", "A group-specific shift of the level, treated as a draw from a distribution of groups."],
    ["random slope", "A group-specific slope, treated as a draw from a distribution around the average slope."],
    ["fixed effect", "A coefficient that is the same for all groups, such as the average slope."],
    ["variance component", "One of the separate sources of variation in a mixed model, for example the variance between groups and the variance within groups."],
    ["partial pooling", "Estimating each group's value as a compromise between its own data and the overall average, weighted by how much data the group has."],
    ["repeated measures", "Several measurements of the same quantity on the same unit, for example over time."],
    ["within-group effect", "How the outcome changes when x changes inside a group or person, the group staying the same."],
    ["between-group effect", "How the average outcome differs between groups whose average x differs."],
    ["ecological fallacy", "Wrongly concluding from a relationship between group averages that the same relationship holds for the individuals."]
  ],
  nbnote: "It fits every model of this page with statsmodels, compares them with ordinary regression and with cluster-robust standard errors, and shows the shrinkage of the group estimates.",
  exercises: [
    ["16.1", "Intraclass correlation and design effect", "How many independent observations are there really?", "Education"],
    ["16.2", "Random intercepts and shrinkage", "Which ward really has the most satisfied patients?", "Hospital quality"],
    ["16.3", "Random slopes", "Does every patient respond at the same pace?", "Clinical trial"],
    ["16.4", "Mixed model on real panel data", "Investment of large US firms (real data)", "Corporate finance"],
    ["16.5", "Within and between effects", "More exercise, higher blood pressure?", "Epidemiology"]
  ]
});

SVL.predict("u16-p1", { q: "A study tests 500 pupils: 20 classes of 25. Pupils of the same class are somewhat alike (intraclass correlation 0.2). How many pupils, drawn independently from all over the country, would tell you as much about the national average?", options: ["500", "About 350", "About 85", "20"], answer: 2, why: "About 85. With 25 pupils per class, each further pupil of a class adds little that the others have not already told you. The formula below gives a design effect of 5.8, and 500 / 5.8 = 86." });

SVL.formula("u16-icc", {
  title: "Intraclass correlation",
  tex: T`\p{icc}{\mathrm{ICC}} \;=\; \frac{\p{tau}{\tau^2}}{\p{tau}{\tau^2} + \p{sig}{\sigma^2}}`,
  say: "the intraclass correlation equals the variance between groups divided by the sum of the variance between groups and the variance within groups.",
  parts: [
    ["icc", T`\mathrm{ICC}`, "intraclass correlation", "Between 0 and 1. The share of all variation that is due to differences between groups."],
    ["tau", T`\tau^2`, "variance between groups", "How much the groups' true averages differ from each other. τ is the Greek letter tau."],
    ["sig", T`\sigma^2`, "variance within groups", "How much individuals differ from the average of their own group."]
  ],
  example: T`<p>Test scores: the class averages have a variance of 2,000, and within classes the scores have a variance of 8,000.</p>
<p>\(\mathrm{ICC} = 2{,}000 / (2{,}000 + 8{,}000) = 0.20\). One fifth of the variation is between classes.</p>`,
  why: T`<p>Typical values are small: 0.01 to 0.05 for patients within practices, 0.1 to 0.25 for pupils within classes. Small values still matter a great deal, as the next formula shows.</p>`
});
SVL.formula("u16-deff", {
  title: "Design effect and effective sample size",
  tex: T`\p{deff}{\text{design effect}} \;=\; 1 + (\p{m}{m} - 1) \times \p{icc}{\mathrm{ICC}} \qquad\qquad \p{neff}{n_{\text{eff}}} \;=\; \frac{\p{n}{n}}{\p{deff}{\text{design effect}}}`,
  say: "the design effect equals one plus the group size minus one, times the intraclass correlation. The effective sample size equals the number of observations divided by the design effect.",
  parts: [
    ["deff", T`\text{design effect}`, "the price of clustering", "How many times larger the variance of an average is than it would be with independent observations."],
    ["m", "m", "observations per group", "For example pupils per class."],
    ["icc", T`\mathrm{ICC}`, "intraclass correlation", "From the formula above."],
    ["n", "n", "total number of observations", "All groups together."],
    ["neff", T`n_{\text{eff}}`, "effective sample size", "The number of independent observations that would be worth the same."]
  ],
  example: T`<p>20 classes of 25 pupils, ICC 0.2: design effect \(= 1 + 24 \times 0.2 = 5.8\). Effective sample size \(= 500 / 5.8 = 86\).</p>
<p>The same 500 pupils as 100 classes of 5: design effect \(= 1 + 4 \times 0.2 = 1.8\), effective sample size 278.</p>`,
  why: T`<p>More groups with fewer members each is almost always the better design. The standard error grows with the square root of the design effect: here \(\sqrt{5.8} = 2.4\) times as large as a naive calculation claims.</p>`
});
SVL.formula("u16-model", {
  title: "The random-intercept model",
  tex: T`\p{y}{y_{ij}} \;=\; \p{b0}{\beta_0} \;+\; \p{u}{u_j} \;+\; \p{e}{\varepsilon_{ij}} \qquad\quad \p{u}{u_j} \sim N(0,\, \p{tau}{\tau^2}), \quad \p{e}{\varepsilon_{ij}} \sim N(0,\, \p{sig}{\sigma^2})`,
  say: "the value of individual i in group j equals the overall mean, plus the deviation of group j, plus the individual deviation. The group deviations are normally distributed around zero with variance tau squared, the individual deviations with variance sigma squared.",
  parts: [
    ["y", "y_{ij}", "the observation", "The two subscripts say: individual i within group j."],
    ["b0", T`\beta_0`, "the overall mean", "A fixed effect: one number for everybody."],
    ["u", "u_j", "the deviation of group j", "How far the true average of group j lies from the overall mean. The random intercept."],
    ["e", T`\varepsilon_{ij}`, "the individual deviation", "How far this individual lies from the true average of its group."],
    ["tau", T`\tau^2`, "variance between groups", "The spread of the group deviations."],
    ["sig", T`\sigma^2`, "variance within groups", "The spread of the individual deviations."]
  ],
  example: T`<p>Overall mean 70 points. Ward C is truly 5 points better than average, so \(u_C = +5\). One of its patients is 12 points less satisfied than is typical for the ward: \(\varepsilon = -12\). Her score: \(70 + 5 - 12 = 63\).</p>`,
  why: T`<p>The model estimates three numbers: \(\beta_0\), \(\tau^2\) and \(\sigma^2\), however many groups there are. The individual group deviations are then worked out from these, which is what produces the shrinkage.</p>`
});
SVL.formula("u16-shrink", {
  title: "The estimate for one group",
  tex: T`\p{est}{\hat{\mu}_j} \;=\; \p{lam}{\lambda_j}\, \p{own}{\bar{y}_j} \;+\; (1 - \p{lam}{\lambda_j})\, \p{all}{\bar{y}} \qquad \text{with} \qquad \p{lam}{\lambda_j} \;=\; \frac{\p{tau}{\tau^2}}{\p{tau}{\tau^2} + \p{sn}{\sigma^2 / n_j}}`,
  say: "the estimate for group j equals a weight times the group's own average, plus one minus that weight times the overall average. The weight is the variance between groups divided by the sum of that variance and the within-group variance divided by the size of the group.",
  parts: [
    ["est", T`\hat{\mu}_j`, "the estimate for group j", "The model's best guess of the group's true average."],
    ["own", T`\bar{y}_j`, "the group's own average", "What the group's data say."],
    ["all", T`\bar{y}`, "the overall average", "What all groups together say."],
    ["lam", T`\lambda_j`, "the weight of the group's own data", "Between 0 and 1."],
    ["tau", T`\tau^2`, "variance between groups", "If groups really differ a lot, a group's own average deserves trust: the weight goes up."],
    ["sn", T`\sigma^2 / n_j`, "the uncertainty of the group's average", "The squared standard error of an average of \\(n_j\\) values. Small groups have a large one: the weight goes down."]
  ],
  example: T`<p>Wards differ with \(\tau^2 = 16\); patients within a ward with \(\sigma^2 = 196\); the overall average is 70.</p>
<p>A ward with 4 questionnaires and an average of 82: \(\lambda = 16 / (16 + 49) = 0.25\). Estimate: \(0.25 \times 82 + 0.75 \times 70 = 73\).</p>
<p>A ward with 196 questionnaires and the same average: \(\lambda = 16 / (16 + 1) = 0.94\). Estimate: 81.3.</p>`,
  why: T`<p>It is the weighted average of week 12, with the between-group variance in the role of the prior.</p>`
});
SVL.formula("u16-wb", {
  title: "Splitting x into a between part and a within part",
  tex: T`\p{y}{y_{ij}} \;=\; \beta_0 \;+\; \p{bb}{\beta_B}\, \p{xb}{\bar{x}_j} \;+\; \p{bw}{\beta_W}\, \p{xw}{(x_{ij} - \bar{x}_j)} \;+\; u_j + \varepsilon_{ij}`,
  say: "the outcome equals a constant, plus the between effect times the group's average x, plus the within effect times the deviation of x from the group's average, plus the group and individual deviations.",
  parts: [
    ["y", "y_{ij}", "the outcome", "Measurement i of person (or group) j."],
    ["xb", T`\bar{x}_j`, "the person's average x", "The same for all measurements of that person. It tells people apart."],
    ["xw", T`x_{ij} - \bar{x}_j`, "today's x relative to that person's average", "Positive on days above the person's usual level, negative below."],
    ["bb", T`\beta_B`, "the between effect", "How the outcome differs between people whose usual x differs by one unit."],
    ["bw", T`\beta_W`, "the within effect", "How a person's outcome changes when their x is one unit above their own usual level."]
  ],
  example: T`<p>Blood pressure and daily exercise. \(\beta_B = -0.5\): a person who usually exercises 10 minutes more than another has a blood pressure 5 mmHg lower. \(\beta_W = +0.3\): on a day with 10 minutes more exercise than usual, the reading taken afterwards is 3 mmHg higher.</p>`,
  why: T`<p>An ordinary regression of y on x forces one slope on both parts and returns a mixture of them. Splitting x lets the data show both.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u16-icc", {
  title: "How much is a clustered sample worth?",
  lead: T`A study tests pupils class by class to estimate the national average score, which is truly 500 (exercise 16.1). Choose the design and how alike the pupils of a class are.`,
  controls: [R("k", "Number of classes", 4, 40, 1, 20, { sim: true }), R("m", "Pupils per class", 5, 40, 1, 25, { sim: true }), R("icc", "How alike pupils of a class are (intraclass correlation)", 0, 0.6, 0.02, 0.2, { sim: true, fmt: v => fmt(v, 2) }), B("again", "New sample", { again: true }), B("many", "Repeat the study 1,000 times")],
  plots: [{ id: "cls", height: 280, title: "The scores, class by class" }, { id: "ci", height: 150, title: "Two 95 % confidence intervals for the national average" }],
  stats: [["deff", "Design effect"], ["neff", "Worth this many independent pupils"], ["c1", "Intervals that contain the truth: pupils treated as independent"], ["c2", "Intervals that contain the truth: classes as the units"]],
  gen(L, r) { const k = L.s.k, m = L.s.m, tau = 100 * Math.sqrt(L.s.icc), sig = 100 * Math.sqrt(1 - L.s.icc); return S.range(k, () => { const u = r.norm(0, tau); return S.range(m, () => 500 + u + r.norm(0, sig)); }); },
  cis(g) { const all = [].concat(...g), n = all.length, mean = S.mean(all), se1 = S.sd(all) / Math.sqrt(n), cm = g.map(S.mean), k = g.length, se2 = S.sd(cm) / Math.sqrt(k), q = D.t.q(0.975, k - 1); return { mean, a: [mean - 1.96 * se1, mean + 1.96 * se1], b: [mean - q * se2, mean + q * se2], cm }; },
  sim(L) { L.data = L.def.gen(L, L.rng); L.cov = null; },
  actions: { many(L) { let a = 0, b = 0; for (let i = 0; i < 1000; i++) { const c = L.def.cis(L.def.gen(L, L.rng)); if (c.a[0] <= 500 && 500 <= c.a[1]) a++; if (c.b[0] <= 500 && 500 <= c.b[1]) b++; } L.cov = [a / 1000, b / 1000]; } },
  draw(L) {
    const g = L.data, k = g.length, m = g[0].length, c = L.def.cis(g), P = L.P.cls, Q = L.P.ci, jr = S.rng(11);
    P.begin([0.3, k + 0.7], [150, 850], { xlabel: "class", ylabel: "test score", xticks: S.range(k, i => i + 1).filter(i => k <= 20 || i % 5 === 0 || i === 1) });
    P.hline(500, { color: "ink", label: "true national average" });
    g.forEach((cl, j) => { P.dots(cl.map(() => j + 1 + jr.unif(-0.22, 0.22)), cl, { color: "blue", r: k > 24 ? 1.8 : 2.5, alpha: 0.45, ring: false }); P.seg(j + 0.62, c.cm[j], j + 1.38, c.cm[j], { color: "orange", width: 3.2 }); });
    P.legend([{ label: "one pupil", color: "blue", kind: "dot" }, { label: "class average", color: "orange" }]);
    const lo = Math.min(c.a[0], c.b[0], 480) - 8, hi = Math.max(c.a[1], c.b[1], 520) + 8;
    Q.begin([lo, hi], [-0.7, 1.9], { yaxis: false, grid: false, xgrid: true, xlabel: "national average score" });
    Q.vline(500, { color: "ink", label: "truth" }).hbar(1.15, c.a[0], c.a[1], { color: "orange", width: 3, mid: c.mean, r: 5.5 }).hbar(0, c.b[0], c.b[1], { color: "blue", width: 3, mid: c.mean, r: 5.5 });
    Q.textPx(Q.m.l + 2, Q.Y(1.15) - 11, "all pupils treated as independent", { size: 11.5 }).textPx(Q.m.l + 2, Q.Y(0) - 11, "classes as the units", { size: 11.5 });
    const deff = 1 + (m - 1) * L.s.icc, n = k * m;
    L.set("deff", fmt(deff, 1)); L.set("neff", fmt(n / deff, 0) + " of " + fmt(n, 0)); L.set("c1", L.cov ? pct(L.cov[0], 0) : "press “Repeat”"); L.set("c2", L.cov ? pct(L.cov[1], 0) : "press “Repeat”");
    L.say(`${fmt(n, 0)} pupils in ${k} classes. ` + (L.s.icc < 0.01 ? "With an intraclass correlation of 0, classes are random handfuls of pupils, and both intervals are equally valid." : `Because pupils of a class are alike, the class averages (orange) scatter ${deff > 2 ? "much more" : "somewhat more"} than averages of ${m} independent pupils would. The sample is worth about ${fmt(n / deff, 0)} independent pupils. ` + ((c.b[1] - c.b[0]) / (c.a[1] - c.a[0]) > 1.05 ? `The interval based on classes is ${fmt((c.b[1] - c.b[0]) / (c.a[1] - c.a[0]), 1)} times as wide as the orange one, which treats every pupil as independent${k < 8 ? "; with only " + k + " classes, part of that width is the price of estimating the spread between classes from so few of them" : ""}.` : "In this sample the two intervals happen to be about equally wide; the repetitions show which one keeps its promise.")) + (L.cov ? ` In 1,000 repetitions, the interval that treats pupils as independent contained the true value in ${pct(L.cov[0], 0)} of cases instead of the promised 95 %; the interval based on classes did so in ${pct(L.cov[1], 0)}.` : " Press “Repeat the study 1,000 times” to see how often each interval contains the truth."));
  },
  read: T`<p>Top: each column is a class, each dot a pupil, the orange bar the class average. Bottom: two confidence intervals for the national average from the same data. One pretends that all pupils are independent; the other uses the class averages as the data.</p>`,
  tryit: ["Default settings: press “Repeat the study 1,000 times”. How often does a “95 %” interval contain the truth?", "Set the intraclass correlation to 0 and repeat. Then to 0.05, a value that looks negligible.", "Take 400 pupils in total: compare 10 classes of 40 with 40 classes of 10. Which design is worth more?"],
  shows: T`<p>Clustered observations overlap in what they tell you. Ignoring that makes intervals too narrow, often by a factor of two or more. The information in a clustered sample is governed by the number of groups.</p>`
});

SVL.lab("u16-pool", {
  title: "Three ways to estimate a group",
  lead: T`Patient satisfaction on twelve hospital wards, on a scale from 0 to 100 (exercise 16.2). The wards returned between 4 and 150 questionnaires. Which ward is really the best?`,
  controls: [R("tau", "How much the wards truly differ (standard deviation)", 0, 12, 0.5, 5, { sim: true }), B("again", "New survey", { again: true })],
  plots: [{ id: "main", height: 390, title: "Each ward's own average and the estimate of the mixed model" }, { id: "err", height: 170, title: "Average error of the three kinds of estimate" }],
  stats: [["tau", "Estimated spread between wards"], ["sig", "Estimated spread within wards"], ["icc", "Intraclass correlation"], ["best", "Best ward: raw / mixed model / in truth"]],
  sim(L) { const r = L.rng, ns = [4, 6, 8, 10, 14, 18, 25, 35, 50, 70, 100, 150]; L.data = ns.map((n, j) => { const th = 70 + r.norm(0, L.s.tau); return { n, th, name: "Ward " + "ABCDEFGHIJKL"[j], y: S.range(n, () => th + r.norm(0, 14)) }; }); },
  draw(L) {
    const d = L.data, k = d.length, ri = S.randomIntercept(d.map(w => w.y)), raw = ri.means, mix = ri.shrunk, grand = S.mean([].concat(...d.map(w => w.y))), P = L.P.main, E = L.P.err;
    const lo = Math.min(...raw, ...d.map(w => w.th)) - 3, hi = Math.max(...raw, ...d.map(w => w.th)) + 3;
    P.begin([lo, hi], [-0.6, k - 0.4], { yaxis: false, grid: false, xgrid: true, xlabel: "satisfaction score", ml: 150 });
    P.vline(grand, { color: "ink2", label: "overall average" });
    d.forEach((w, i) => { const y = k - 1 - i; P.textPx(8, P.Y(y), w.name + " · " + w.n + " patients", { base: "middle", color: "ink", size: 12 }); P.seg(raw[i], y, mix[i], y, { color: "mute", width: 2.5 }); });
    const ys = d.map((_, i) => k - 1 - i); P.dots(raw, ys, { color: "blue", r: 5.5, hollow: true }).dots(mix, ys, { color: "blue", r: 5.5 }).dots(d.map(w => w.th), ys, { color: "orange", shape: "diamond", r: 4 });
    P.legend([{ label: "the ward's own average", color: "blue", kind: "ring" }, { label: "mixed model (partial pooling)", color: "blue", kind: "dot" }, { label: "the truth (known only in a simulation)", color: "orange", kind: "diamond" }]);
    const err = a => S.mean(a.map((v, i) => Math.abs(v - d[i].th))), es = [err(raw), err(d.map(() => grand)), err(mix)], names = ["own average", "overall average", "mixed model"];
    E.begin([-0.6, 2.6], [0, Math.max(...es) * 1.3], { xticks: [0, 1, 2], xnames: names, ylabel: "average error, in points" });
    E.bars([0, 1, 2], es, { w: 1, maxw: 26, color: ["blue", "blue", "orange"] }); es.forEach((v, i) => E.text(i, v, fmt(v, 2), { align: "center", dy: -7, color: "ink" }));
    const bi = a => d[a.indexOf(Math.max(...a))].name.replace("Ward ", "");
    L.set("tau", fmt(Math.sqrt(ri.tau2), 1) + " (true: " + fmt(L.s.tau, 1) + ")"); L.set("sig", fmt(Math.sqrt(ri.sigma2), 1) + " (true: 14)"); L.set("icc", fmt(ri.icc, 2)); L.set("best", bi(raw) + " / " + bi(mix) + " / " + bi(d.map(w => w.th)));
    L.say(ri.tau2 === 0 ? "The wards' averages differ no more than chance alone would produce, so the model estimates that the wards do not differ at all and gives every ward the overall average." : `The model estimates that wards differ with a standard deviation of ${fmt(Math.sqrt(ri.tau2), 1)} points and patients within a ward with ${fmt(Math.sqrt(ri.sigma2), 1)}. From that it works out how far to trust each ward's own average: ${pct(ri.weights[0], 0)} for ${d[0].name} with ${d[0].n} patients, ${pct(ri.weights[k - 1], 0)} for ${d[k - 1].name} with ${d[k - 1].n}. ` + (es[2] <= Math.min(es[0], es[1]) ? "Its estimates are, on average, closer to the truth than either the raw averages or the overall average." : "In this survey one of the simple estimates happens to do as well; draw a few more surveys to see which is reliable."));
  },
  read: T`<p>Top: one row per ward, sorted by the number of questionnaires. Hollow circle: the ward's own average. Filled circle: the estimate of the mixed model. The grey line is the pull towards the overall average. Bottom: how far each kind of estimate is from the truth on average: the ward's own average (no pooling), the overall average for every ward (complete pooling), and the mixed model (partial pooling).</p>`,
  tryit: ["Default: which wards are pulled most, and in which direction?", "Set the true differences between wards to 0. What does the model do, and which of the three estimates is best?", "Set them to 12. Is there still much shrinkage for the large wards? For the small ones?"],
  shows: T`<p>Partial pooling adapts by itself: it shrinks strongly when groups hardly differ or have little data, and barely at all when they clearly differ and have plenty. Across many surveys it is never much worse than the better of the two simple estimates, and usually better than both.</p>`
});

SVL.lab("u16-slopes", {
  title: "Everybody on their own line",
  lead: T`24 patients in a trial; a symptom score is measured every two weeks, up to seven times (exercise 16.3). Lower is better. Some patients left early and have only two or three measurements.`,
  controls: [R("s0", "How much patients differ at the start", 0, 15, 1, 8, { sim: true }), R("s1", "How much they differ in the speed of improvement", 0, 1.5, 0.1, 0.6, { sim: true }), O("show", "Lines", [["one", "one line for all"], ["sep", "a separate line per patient"], ["mix", "mixed model"]], "mix", { seg: true }), B("again", "Other patients", { again: true })],
  plots: [{ id: "sp", height: 320, title: "Symptom score over time" }, { id: "sl", height: 320, title: "Each patient's change per week" }],
  cols: 2,
  stats: [["avg", "Average change per week"], ["sd", "Estimated spread of the patients' slopes"], ["e1", "Average error of a patient's slope: separate lines"], ["e2", "Average error: mixed model"]],
  sim(L) {
    const r = L.rng, y = [], X = [], Z = [], g = [], pat = [];
    for (let j = 0; j < 24; j++) { const b0 = r.norm(60, L.s.s0), b1 = r.norm(-1.5, L.s.s1), nv = j < 8 ? 2 + r.int(2) : 4 + r.int(4), ts = [], ys = []; for (let v = 0; v < nv; v++) { const t = 2 * v, val = b0 + b1 * t + r.norm(0, 4); ts.push(t); ys.push(val); y.push(val); X.push([1, t - 6]); Z.push([1, t - 6]); g.push(j); } pat.push({ b1, ts, ys, fit: S.linreg(ts, ys) }); }
    const m = S.lmm(y, X, Z, g, { maxIter: 400, tol: 1e-6 }); pat.forEach((p, j) => { p.ms = m.beta[1] + m.b[j][1]; p.mi = m.beta[0] + m.b[j][0] - 6 * p.ms; });
    pat.sort((a, b) => a.ts.length - b.ts.length); L.data = { pat, m, all: S.linreg(X.map(v => v[1] + 6), y) };
  },
  draw(L) {
    const { pat, m, all } = L.data, show = L.s.show, P = L.P.sp, Q = L.P.sl, ally = [].concat(...pat.map(p => p.ys));
    P.begin([-0.5, 12.5], [Math.min(...ally) - 4, Math.max(...ally) + 4], { xlabel: "weeks since the start of treatment", ylabel: "symptom score", xticks: [0, 2, 4, 6, 8, 10, 12] });
    pat.forEach(p => { P.line(p.ts, p.ys, { color: "mute", width: 1 }); P.dots(p.ts, p.ys, { color: "ink2", r: 2, alpha: 0.5, ring: false }); });
    if (show === "one") P.line([0, 12], [all.predict(0), all.predict(12)], { color: "orange", width: 3 });
    else { pat.forEach(p => { const te = p.ts[p.ts.length - 1], f = show === "sep" ? t => p.fit.predict(t) : t => p.mi + p.ms * t; P.line([0, te], [f(0), f(te)], { color: "blue", width: 1.5, alpha: 0.75 }); }); if (show === "mix") P.line([0, 12], [m.beta[0] - 6 * m.beta[1], m.beta[0] + 6 * m.beta[1]], { color: "orange", width: 3.2 }); }
    P.legend([{ label: "measurements of one patient", color: "mute" }].concat(show === "one" ? [{ label: "one line for all", color: "orange" }] : show === "sep" ? [{ label: "separate straight line per patient", color: "blue" }] : [{ label: "the model's line per patient", color: "blue" }, { label: "average line", color: "orange" }]));
    const sep = pat.map(p => p.fit.b1), mix = pat.map(p => p.ms), tru = pat.map(p => p.b1), ys = pat.map((_, i) => 23 - i), lim = Math.max(3, ...sep.map(v => Math.abs(v + 1.5))) + 0.3;
    Q.begin([Math.max(-1.5 - lim, -9), Math.min(-1.5 + lim, 6)], [-1, 24], { yaxis: false, grid: false, xgrid: true, xlabel: "change in symptom score per week" });
    Q.vline(m.beta[1], { color: "ink2" });
    pat.forEach((p, i) => { Q.seg(sep[i], ys[i], mix[i], ys[i], { color: "mute", width: 2 }); });
    Q.dots(sep, ys, { color: "blue", r: 4.2, hollow: true }).dots(mix, ys, { color: "blue", r: 4.2 }).dots(tru, ys, { color: "orange", shape: "diamond", r: 3.4 });
    Q.legend([{ label: "from the patient's own line", color: "blue", kind: "ring" }, { label: "mixed model", color: "blue", kind: "dot" }, { label: "true slope", color: "orange", kind: "diamond" }, { label: "average slope", color: "ink2", kind: "dash" }]);
    const err = a => S.mean(a.map((v, i) => Math.abs(v - tru[i]))), sds = Math.sqrt(Math.max(0, m.D[1][1]));
    L.set("avg", sgn(m.beta[1], 2) + " points"); L.set("sd", fmt(sds, 2) + " (true: " + fmt(L.s.s1, 1) + ")"); L.set("e1", fmt(err(sep), 2)); L.set("e2", fmt(err(mix), 2));
    L.say({ one: `One line for everybody: the score falls by ${fmt(-all.b1, 2)} points a week on average. The line says nothing about how much patients differ, and it treats the ${ally.length} measurements as if they came from ${ally.length} different people.`,
      sep: `A separate straight line for each patient. Patients with only two or three measurements get wild lines: with two points, any noise becomes slope. On average these slopes miss the patient's true slope by ${fmt(err(sep), 2)} points a week.`,
      mix: `The mixed model gives each patient an own line, drawn towards the average line. Patients with few measurements are drawn most (the long grey lines at the top of the right-hand chart). Average change: ${sgn(m.beta[1], 2)} points a week; patients differ around that with a standard deviation of ${fmt(sds, 2)}. The model's slopes miss the truth by ${fmt(err(mix), 2)} on average, the separate lines by ${fmt(err(sep), 2)}.` }[show]);
  },
  read: T`<p>Left: thin grey lines connect the measurements of each patient; coloured lines are the fitted lines. Right: one row per patient, those with only two or three measurements at the top, with the slope from the patient's own line (hollow), from the mixed model (filled) and the true slope (diamond).</p>`,
  tryit: ["Switch between the three kinds of lines. Which lines look implausible?", "Set the differences in speed to 0: all patients truly improve at the same rate. What does the mixed model do with the individual slopes?", "Set them to 1.5. Does the model still shrink much?"],
  shows: T`<p>A mixed model describes the average trajectory and the differences between individuals in one step. Individuals with little data borrow from the others, which keeps their lines reasonable.</p>`
});

SVL.lab("u16-within", {
  title: "Two relationships in one data set",
  lead: T`On 8 days, 14 people record their minutes of exercise and their blood pressure right afterwards (exercise 16.5; the numbers are invented). Does exercise go with higher or lower blood pressure?`,
  controls: [R("bw", "Within a person: effect of 10 more minutes than usual", -6, 6, 0.5, 3, { sim: true, fmt: v => sgn(v, 1) + " mmHg" }), R("bb", "Between people: difference per 10 minutes of usual exercise", -8, 8, 0.5, -5, { sim: true, fmt: v => sgn(v, 1) + " mmHg" }), C("lines", "Show a line for each person", true), B("again", "Other people", { again: true })],
  plots: [{ id: "main", height: 340, label: "Blood pressure against minutes of exercise for 14 people on 8 days" }],
  stats: [["pool", "All measurements thrown together"], ["within", "Within people"], ["between", "Between people"]],
  sim(L) { const r = L.rng; L.data = S.range(14, () => { const mx = r.norm(40, 12), u = r.norm(0, 3), x = S.range(8, () => Math.max(0, mx + r.norm(0, 8))), xm = S.mean(x); return { x, xm, y: x.map(v => 130 + L.s.bb / 10 * (mx - 40) + L.s.bw / 10 * (v - mx) + u + r.norm(0, 2.5)) }; }); },
  draw(L) {
    const d = L.data, P = L.P.main, ax = [].concat(...d.map(p => p.x)), ay = [].concat(...d.map(p => p.y)), pool = S.linreg(ax, ay);
    const dx = [].concat(...d.map(p => p.x.map(v => v - p.xm))), dy = [].concat(...d.map(p => { const ym = S.mean(p.y); return p.y.map(v => v - ym); })), bw = S.sum(dx.map((v, i) => v * dy[i])) / S.sum(dx.map(v => v * v)), btw = S.linreg(d.map(p => p.xm), d.map(p => S.mean(p.y)));
    const lo = Math.max(0, Math.min(...ax) - 3), hi = Math.max(...ax) + 3;
    P.begin([lo, hi], [Math.min(...ay) - 3, Math.max(...ay) + 3], { xlabel: "minutes of exercise that day", ylabel: "blood pressure, mmHg" });
    P.dots(ax, ay, { color: "mute", r: 2.6, alpha: 0.8, ring: false });
    if (L.s.lines) d.forEach(p => { const ym = S.mean(p.y), a = Math.min(...p.x), b = Math.max(...p.x); P.line([a, b], [ym + bw * (a - p.xm), ym + bw * (b - p.xm)], { color: "blue", width: 1.8 }); });
    P.line([lo, hi], [pool.predict(lo), pool.predict(hi)], { color: "ink", width: 1.8, dash: [6, 4] }).line([lo, hi], [btw.predict(lo), btw.predict(hi)], { color: "orange", width: 2.6 });
    P.dots(d.map(p => p.xm), d.map(p => S.mean(p.y)), { color: "orange", r: 5.5 });
    P.legend([{ label: "one measurement", color: "mute", kind: "dot" }, { label: "a person's average", color: "orange", kind: "dot" }, { label: "between people", color: "orange" }, { label: "within each person", color: "blue" }, { label: "everything thrown together", color: "ink", kind: "dash" }]);
    L.set("pool", sgn(10 * pool.b1, 1) + " mmHg per 10 min"); L.set("within", sgn(10 * bw, 1) + " mmHg per 10 min"); L.set("between", sgn(10 * btw.b1, 1) + " mmHg per 10 min");
    const opp = bw * btw.b1 < 0;
    L.say(`Between people: those who usually exercise 10 minutes more have a blood pressure that is ${fmt(Math.abs(10 * btw.b1), 1)} mmHg ${btw.b1 < 0 ? "lower" : "higher"} (orange line through the personal averages). Within a person: on a day with 10 minutes more than usual, the reading afterwards is ${fmt(Math.abs(10 * bw), 1)} mmHg ${bw < 0 ? "lower" : "higher"} (blue lines). ` + (opp ? "The two relationships have opposite signs, and both are real. " : "") + `Throwing all ${ax.length} measurements together gives ${sgn(10 * pool.b1, 1)}` + (Math.abs(L.s.bw - L.s.bb) < 1 ? ". Here the two relationships are the same, so one slope describes them both." : ": a blend that answers neither question."));
  },
  read: T`<p>Grey dots: single measurements. Orange dots: each person's average exercise and average blood pressure. The orange line compares people with each other. The short blue lines follow each person's own measurements. The dashed line is an ordinary regression through all dots.</p>`,
  tryit: ["Default: what would you tell somebody who asks whether exercise lowers blood pressure?", "Hide the blue lines. Would you have guessed the within-person relationship from the cloud of points?", "Set both effects to the same value. What happens to the three slopes?"],
  shows: T`<p>Grouped data hold a relationship between groups and a relationship within them. Only when the two agree does a single slope describe the data. Which one you need depends on the question: comparing people, or predicting what a change does to one person.</p>`
});
})();
