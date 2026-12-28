/* Unit 4 — Sampling, the law of large numbers and the central limit theorem (notebook 04_sampling_lln_clt.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct } = SVL, T = String.raw;

SVL.unit({
  n: 4, part: 2, title: "Samples and averages", short: "Samples and averages", nb: "04_sampling_lln_clt",
  ask: "How can a few hundred cases tell you something about millions?",
  time: [55, 180, 300],
  goals: [
    "tell a population from a sample, and a parameter from a statistic",
    "explain what a sampling distribution is and compute a standard error",
    "state the law of large numbers and the central limit theorem in your own words",
    "work out how large a sample must be for a given margin of error",
    "recognise sampling bias and explain why more data does not cure it"
  ],
  html: T`
<h2>The idea: taste the soup</h2>
<aside class="plain"><p>To know whether a soup needs salt you do not drink the whole pot. One spoonful is enough, <b>provided the pot was stirred</b>. And the spoon does not need to be bigger for a bigger pot. Sampling works the same way: a few hundred cases drawn at random tell you a great deal about millions. The stirring is the random draw; without it, even a huge spoonful from the top of the pot can mislead.</p></aside>
<p>Four words keep the two levels apart. The [[population]] is everyone or everything you want to learn about; a number describing it (its true mean \(\mu\)) is a parameter. The [[sample]] is the part you actually measured; a number computed from it (its mean \(\bar{x}\)) is a statistic. You know the statistic and want the parameter.</p>

<h2>Every sample gives a different answer</h2>
<aside class="plain"><p>Draw 25 bottles and average their fill volumes. Draw another 25 and the average is slightly different. The average of a sample is not a fixed fact about the world; it wobbles from sample to sample. The key idea of all of statistics is to ask: <b>how much does it wobble?</b> The pattern of all the averages you could have obtained is called the [[sampling distribution]].</p></aside>
<div data-predict="u04-p1"></div>
<div data-lab="u04-machine"></div>
<p>The lab shows three facts at once, and they are worth saying separately.</p>
<ul>
<li>The sample averages centre on the true mean: the average is an honest estimator.</li>
<li>They scatter less than single values do, and the scatter shrinks as the sample grows. The typical distance of a sample average from the truth is the [[standard error]].</li>
<li>Their pattern is bell-shaped, even when the population is not. That is the [[central limit theorem]].</li>
</ul>
<div data-formula="u04-se"></div>
<aside class="trap"><p>Standard deviation and standard error are different things with similar names. The <b>standard deviation</b> describes how much individual values differ from each other; it does not shrink when you collect more data. The <b>standard error</b> describes how uncertain an estimate is; it shrinks with the square root of the sample size.</p></aside>

<h2>The law of large numbers</h2>
<aside class="plain"><p>Flip a coin ten times and you might get 70 % heads. Flip it ten thousand times and you will be very close to 50 %. The share settles down. This is the [[law of large numbers]]: averages of more and more independent observations home in on the true mean.</p></aside>
<div data-lab="u04-lln"></div>
<aside class="trap"><p>The law works by dilution, not by compensation. After a run of heads the coin does not “owe” you tails. The early surplus simply becomes negligible among the thousands of later flips. Believing in compensation is the gambler's fallacy from week 2.</p></aside>

<h2>Why the bell curve is everywhere: the central limit theorem</h2>
<p>The central limit theorem says: add up or average enough independent values from almost any population, and the result is approximately normally distributed, whatever the population looked like. It is the reason the bell curve appears in every later unit, because nearly every estimate is some kind of average.</p>
<p>“Enough” depends on how lopsided the population is. For symmetric data a handful suffices. For very skewed data, such as response times or revenues per visitor, a sample of 30 is nowhere near enough; go back to the first lab, choose the “extremely lopsided” population and see for yourself.</p>

<h2>How many do I need?</h2>
<aside class="plain"><p>A poll reports “30 %, with a margin of error of ±3 percentage points”. The [[margin of error]] is two standard errors: in about 95 of 100 polls done this way, the result lands within that distance of the truth. Because the standard error shrinks with the square root of the sample size, precision gets expensive quickly: three times the precision costs nine times the sample.</p></aside>
<div data-formula="u04-moe"></div>
<div data-lab="u04-poll"></div>

<h2>The one thing more data cannot fix: bias</h2>
<aside class="plain"><p>Everything above assumes the pot was stirred. If some kinds of people are more likely to end up in your sample than others, and those people differ in what you measure, the sample is tilted. This is [[sampling bias]]. A bigger tilted sample gives you a more precise wrong answer.</p></aside>
<div data-lab="u04-bias"></div>
<p>The classic forms: only volunteers answer (self-selection), some groups do not respond ([[non-response]]), or you only see those who made it through some filter (survivorship). The lab shows one remedy that sometimes helps: if you know how the sample is tilted and what the true mix is, you can weight the groups back into proportion.</p>
`,
  work: T`<p><b>A prescriber panel is a sample, not the market.</b> Market-research panels and audit data cover only part of all physicians or pharmacies and are then projected to the country.</p>
<ul>
<li><b>Precision.</b> A product share measured on 400 panel prescriptions has a standard error of \(\sqrt{0.3 \times 0.7 / 400} = 2.3\) percentage points at a share of 30 %. A move from 30 % to 32 % between two months is therefore well inside the noise. Before a dashboard colours a change red or green, compare it with the margin of error.</li>
<li><b>Bias.</b> Panels over-represent high-volume prescribers and digitally active practices. If these adopt new products earlier, the raw panel share overstates the market. Projection factors and weights exist to tilt the sample back, exactly like the reweighting in the last lab, and they only work for the characteristics that are known.</li>
<li><b>Population size is irrelevant.</b> A sample of 400 is as precise for Germany as for Austria. What changes with a small market is only that you may be able to measure almost everyone.</li>
</ul>`,
  quiz: [
    { q: "A sample of 100 customers gives a mean basket of €52 with a standard deviation of €20. What is the standard error of the mean?", options: ["€20", "€2", "€0.20", "€5.20"], answer: 1, why: T`Standard error = standard deviation divided by the square root of n: \(20 / \sqrt{100} = 2\) euros. The €20 describes how different individual baskets are; the €2 describes how uncertain the average is.` },
    { q: "You want to halve the margin of error of a survey. By how much must the sample grow?", options: ["Double it", "Four times as large", "Ten times as large", "It cannot be done"], answer: 1, why: "The margin of error shrinks with the square root of the sample size. To halve it, the square root must double, so the sample must be four times as large." },
    { q: "A poll of 1,000 people is planned for a town of 50,000 and for a country of 80 million. Which poll is more precise?", options: ["The town poll, because a larger share of the population is asked.", "The country poll, because there are more people.", "They are practically equally precise.", "Neither can be precise with 1,000 people."], answer: 2, why: "Precision depends on the size of the sample, hardly at all on the size of the population, as long as the sample is a small part of it. A spoonful tells you as much about a large pot as about a small one." },
    { q: "Revenue per visitor is extremely lopsided: most visitors spend nothing, a few spend a lot. What does the central limit theorem promise for the average revenue of a sample?", options: ["It is exactly normal for any sample size.", "It becomes approximately normal, but only for much larger samples than the often-quoted 30.", "It never becomes normal.", "It equals the median."], answer: 1, why: "The theorem holds, but the more lopsided the population, the more observations are needed before the averages look bell-shaped. For data like these, thousands may be necessary." },
    { q: "An online survey receives 200,000 voluntary responses. A random sample of 1,000 people is also available. Which is more trustworthy for estimating what the population thinks?", options: ["The 200,000, because it is much larger.", "The random sample of 1,000.", "Both equally.", "Neither."], answer: 1, why: "Volunteers differ systematically from those who stay silent, and no sample size removes that tilt. The random sample has a known, modest margin of error and no built-in bias." }
  ],
  traps: [
    "Confusing the standard deviation (spread of individual values) with the standard error (uncertainty of an estimate).",
    "Believing that a huge sample must be right: size does not cure bias.",
    "Thinking that a larger population needs a larger sample.",
    "Trusting “n = 30 is enough for the central limit theorem” for strongly skewed data.",
    "Expecting chance to compensate for past results."
  ],
  terms: [
    ["population", "The whole group you want to learn about: all customers, all bottles produced, all patients with a disease."],
    ["sample", "The part of the population that was actually observed or measured."],
    ["random sample", "A sample in which every member of the population had the same chance of being chosen. It is what makes the mathematics of sampling valid."],
    ["sampling distribution", "The pattern of values a statistic, such as the sample mean, would take if the sampling were repeated many times. It shows how much the estimate wobbles."],
    ["standard error", "The standard deviation of an estimate across repeated samples: the typical distance between the estimate and the true value. For a mean it is the standard deviation divided by the square root of the sample size."],
    ["law of large numbers", "The average of more and more independent observations gets closer and closer to the true mean."],
    ["central limit theorem", "Sums and averages of many independent values are approximately normally distributed, whatever the distribution of the single values, as long as their spread is finite."],
    ["margin of error", "Roughly two standard errors: the distance within which an estimate lands of the truth in about 95 of 100 repetitions."],
    ["sampling bias", "A systematic tilt in who or what ends up in the sample, so that the sample differs from the population in the thing being measured. It does not shrink with sample size."],
    ["non-response", "People selected for a survey who do not answer. If they differ from those who answer, the result is biased."]
  ],
  nbnote: "Sections 1 to 10 add the main sampling designs (simple, stratified, cluster), the sampling distributions of other statistics such as the median, and an interactive explorer of the central limit theorem.",
  exercises: [
    ["4.1", "Standard error of a proportion", "How many people must a pollster ask?", "Opinion research"],
    ["4.2", "Sampling designs", "Auditing inventory with 100 store visits", "Retail audit"],
    ["4.3", "Sampling distribution of the mean", "Monitoring a bottling line", "Statistical process control"],
    ["4.4", "CLT in practice", "Can we trust normal-theory alerts on skewed latency?", "Site reliability engineering"],
    ["4.5", "Sampling bias", "A satisfaction survey with 9,000 answers and the wrong result", "Customer insights"]
  ]
});

SVL.predict("u04-p1", { q: "Waiting times at a counter are very lopsided: most people wait a few minutes, a few wait very long. You record the average wait of 50 customers, every day for a year. What will a histogram of those 365 daily averages look like?", options: ["Just as lopsided as the single waiting times", "Roughly bell-shaped, and much narrower than the single waiting times", "Flat", "Two humps"], answer: 1, why: "Averages of many independent values are approximately normal even when the values themselves are not, and they vary far less than single values. Check it in the lab: choose the lopsided population and a sample size of 50." });

SVL.formula("u04-se", {
  title: "The standard error of a mean",
  tex: T`\p{se}{\mathrm{SE}(\bar{x})} \;=\; \frac{\p{s}{s}}{\p{root}{\sqrt{\p{n}{n}}}}`,
  say: "the standard error of the sample mean equals the standard deviation divided by the square root of the sample size.",
  parts: [
    ["se", T`\mathrm{SE}(\bar{x})`, "standard error of the mean", "How far a sample mean typically lies from the true mean. In the lab it is the width of the lower histogram."],
    ["s", "s", "standard deviation of the single values", "How much individual observations differ from each other. In practice it is estimated from the sample itself."],
    ["n", "n", "sample size", "The number of independent observations in the sample."],
    ["root", T`\sqrt{\;\cdot\;}`, "square root", "The reason precision is expensive: four times the data only halves the standard error, a hundred times the data gives one more decimal place."]
  ],
  example: T`<p>A filling machine has a standard deviation of 4 ml between bottles (exercise 4.3). Single bottles: typically 4 ml away from the target. The mean of \(n = 25\) bottles: \(4/\sqrt{25} = 0.8\) ml away. The mean of 100 bottles: \(4/\sqrt{100} = 0.4\) ml.</p>
<p>This is why quality control watches the hourly mean of 25 bottles instead of single ones: a drift of 2 ml is invisible in individual bottles but is two and a half standard errors for the mean.</p>`
});
SVL.formula("u04-moe", {
  title: "Margin of error of a share, and the sample size it needs",
  tex: T`\p{moe}{\text{margin}} \;=\; \p{z}{1.96} \cdot \sqrt{\frac{\p{pq}{\hat{p}\,(1-\hat{p})}}{\p{n}{n}}} \qquad\Longleftrightarrow\qquad \p{n}{n} \;=\; \p{pq}{\hat{p}\,(1-\hat{p})} \cdot \left(\frac{\p{z}{1.96}}{\p{moe}{\text{margin}}}\right)^{2}`,
  say: "the margin of error equals 1.96 times the square root of p hat times one minus p hat, divided by n. Turned round: the sample size needed equals p hat times one minus p hat, times the square of 1.96 divided by the margin you want.",
  parts: [
    ["moe", T`\text{margin}`, "the margin of error", "The “plus or minus” reported with a survey result, here as a share (0.03 means ±3 percentage points)."],
    ["z", "1.96", "the 95 % multiplier", "In a bell curve, 95 % of values lie within 1.96 standard deviations of the centre. Use 2 for mental arithmetic."],
    ["pq", T`\hat{p}\,(1-\hat{p})`, "the noise of a yes/no answer", "\\(\\hat{p}\\) is the observed share of yes answers. The product is largest (0.25) at a share of 50 % and small for rare answers."],
    ["n", "n", "the sample size", "The number of people asked."]
  ],
  example: T`<p>A party is expected to get about 30 % (exercise 4.1). With \(n = 1{,}000\) respondents: \(1.96 \times \sqrt{0.3 \times 0.7 / 1{,}000} = 1.96 \times 0.0145 = 0.028\), so ±2.8 percentage points.</p>
<p>How many for ±1 point? \(n = 0.21 \times (1.96 / 0.01)^2 = 0.21 \times 38{,}416 = 8{,}068\). About eight times the sample for under three times the precision.</p>`,
  why: T`<p>A yes/no answer is a variable that is 1 with probability p and 0 otherwise. Its standard deviation is \(\sqrt{p(1-p)}\), and the share of yes answers is simply its average, so the standard-error formula above applies unchanged.</p>`
});

/* ------------------------------------------------------------------ labs */
const POP = {
  bell: { name: "bell-shaped", lo: 0, hi: 100, mu: 50, sd: 10, draw: r => r.norm(50, 10), pdf: x => D.norm.pdf(x, 50, 10) },
  flat: { name: "flat (every value equally likely)", lo: 0, hi: 100, mu: 50, sd: 60 / Math.sqrt(12), draw: r => r.unif(20, 80), pdf: x => (x >= 20 && x <= 80 ? 1 / 60 : 0) },
  skew: { name: "lopsided (waiting times)", lo: 0, hi: 100, mu: 20, sd: 20, draw: r => r.exp(1 / 20), pdf: x => D.expo.pdf(x, 1 / 20) },
  two: { name: "two humps", lo: 0, hi: 100, mu: 50, sd: Math.sqrt(425), draw: r => (r.u() < 0.5 ? r.norm(30, 5) : r.norm(70, 5)), pdf: x => 0.5 * D.norm.pdf(x, 30, 5) + 0.5 * D.norm.pdf(x, 70, 5) },
  wild: { name: "extremely lopsided (revenue per visitor)", lo: 0, hi: 200, mu: 20 * Math.exp(0.72), sd: 20 * Math.exp(0.72) * Math.sqrt(Math.exp(1.44) - 1), draw: r => r.lnorm(Math.log(20), 1.2), pdf: x => D.lnorm.pdf(x, Math.log(20), 1.2) }
};
SVL.lab("u04-machine", {
  title: "The sampling machine",
  lead: T`The top chart is a population. Each press draws a random sample from it and drops the sample's average into the bottom chart. Watch the pile of averages take shape.`,
  controls: [O("pop", "Population", Object.keys(POP).map(k => [k, POP[k].name]), "skew"), R("n", "Sample size", 1, 200, 1, 10), B("one", "Draw one sample", { primary: true }), B("many", "Draw 1,000 samples"), B("reset", "Clear"), C("zoom", "Zoom in on the pile of averages", false)],
  plots: [{ id: "pop", height: 190, title: "The population, and the sample just drawn" }, { id: "means", height: 230, title: "The averages of all samples so far" }],
  stats: [["mu", "True mean"], ["mm", "Mean of the sample averages"], ["sdm", "Standard deviation of the averages"], ["se", T`Formula \(\sigma/\sqrt{n}\)`]],
  init(L) { L.means = []; L.cur = null; },
  on: { pop(L) { L.means = []; L.cur = null; }, n(L) { L.means = []; L.cur = null; } },
  actions: {
    one(L) { const p = POP[L.s.pop]; L.cur = S.range(L.s.n, () => p.draw(L.rng)); L.means.push(S.mean(L.cur)); },
    many(L) { const p = POP[L.s.pop]; for (let i = 0; i < 1000; i++) { let s = 0; for (let k = 0; k < L.s.n; k++) s += p.draw(L.rng); L.means.push(s / L.s.n); } },
    reset(L) { L.means = []; L.cur = null; }
  },
  draw(L) {
    const p = POP[L.s.pop], n = L.s.n, P = L.P.pop, M = L.P.means, se = p.sd / Math.sqrt(n), xs = S.linspace(p.lo + 0.01, p.hi, 300), top = Math.max(...xs.map(p.pdf));
    P.begin([p.lo, p.hi], [0, top * 1.25], { yaxis: false, grid: false, xlabel: "value" });
    P.area(xs, xs.map(p.pdf), { color: "blue", alpha: 0.18 }).line(xs, xs.map(p.pdf), { color: "blue" }).vline(p.mu, { color: "ink2", label: "true mean " + fmt(p.mu, 1) });
    if (L.cur) { const m = S.mean(L.cur); P.dots(L.cur.map(v => Math.min(v, p.hi)), L.cur.map((_, i) => top * (0.06 + 0.05 * (i % 4))), { color: "orange", r: n > 60 ? 2.5 : 4 }); P.vline(m, { color: "orange", dash: false, label: "this sample's average " + fmt(m, 1), dy: 22, left: m > p.mu }); }
    P.legend([{ label: "population", color: "blue", kind: "area" }, { label: "the " + n + " values of the last sample", color: "orange", kind: "dot" }]);
    const lo = L.s.zoom ? p.mu - 4.5 * se : p.lo, hi = L.s.zoom ? p.mu + 4.5 * se : p.hi, nb = 60, h = S.hist(L.means, lo, hi, nb), dens = x => D.norm.pdf(x, p.mu, se) * L.means.length * h.width;
    M.begin([lo, hi], [0, Math.max(6, ...h.counts, L.means.length > 200 ? dens(p.mu) : 0) * 1.15], { xlabel: "sample average", ylabel: "samples" });
    M.hist(h, { color: "orange", alpha: 0.75 }); if (L.means.length >= 200) M.fn(dens, lo, hi, { color: "blue", n: 300 }); M.vline(p.mu, { color: "ink2" });
    M.legend([{ label: "sample averages", color: "orange", kind: "rect" }, { label: "bell curve predicted by the central limit theorem", color: "blue" }]);
    const k = L.means.length;
    L.set("mu", fmt(p.mu, 2)); L.set("mm", k ? fmt(S.mean(L.means), 2) : "–"); L.set("sdm", k > 1 ? fmt(S.sd(L.means), 2) : "–"); L.set("se", fmt(se, 2));
    L.say(k === 0 ? "Press “Draw one sample” a few times and watch where each average lands. Then draw 1,000." : k < 200 ? `${k} sample${k > 1 ? "s" : ""} so far. Each orange block in the lower chart is the average of ${n} value${n > 1 ? "s" : ""}.` : `After ${fmt(k, 0)} samples the averages centre on ${fmt(S.mean(L.means), 1)} (true mean ${fmt(p.mu, 1)}) and scatter with a standard deviation of ${fmt(S.sd(L.means), 2)}; the formula predicts ${fmt(se, 2)}. ` + (Math.abs(S.skew(L.means)) > 0.35 ? "The pile is still visibly lopsided: for this population and this sample size the bell curve is not yet a good description. Increase the sample size." : "The pile follows the bell curve closely, although the population " + (L.s.pop === "bell" ? "is a bell itself." : "looks nothing like one.")));
  },
  read: T`<p>Top: the blue shape shows how often each value occurs in the population; orange dots are the values of the sample just drawn. Bottom: every sample ever drawn contributes one block, placed at its average. The lower chart is the sampling distribution.</p>`,
  tryit: ["Lopsided population, sample size 10: draw single samples and watch the orange line jump. Then draw 1,000.", "Raise the sample size to 40, clear, draw 1,000 again. The pile is half as wide. Check the two readouts on the right.", "Tick “Zoom in”. With “extremely lopsided” and n = 30, is the pile a bell? What about n = 200?", "Set the sample size to 1. What is the sampling distribution now?"],
  shows: T`<p>Sample averages centre on the true mean, scatter by the standard deviation divided by the square root of n, and pile up in a bell shape. How quickly the bell appears depends on how lopsided the population is.</p>`
});

SVL.lab("u04-lln", {
  title: "Averages settle down",
  lead: T`Five independent runs of the same experiment. Each line shows the running average after 1, 2, 3, … up to 5,000 observations.`,
  controls: [O("src", "What is observed", [["coin", "coin flips (share of heads)"], ["die", "rolls of a die"], ["wait", "lopsided waiting times"], ["cauchy", "a quantity with no mean (Cauchy)"]], "coin", { sim: true }), B("again", "Five new runs", { again: true })],
  plots: [{ id: "main", height: 300, label: "Running averages of five independent runs against the number of observations" }],
  stats: [["e10", "95 % of runs are this close after 10"], ["e100", "after 100"], ["e1000", "after 1,000"], ["e5000", "after 5,000"]],
  sim(L) {
    const r = L.rng, src = L.s.src, gen = src === "coin" ? () => r.bern(0.5) : src === "die" ? () => 1 + r.int(6) : src === "wait" ? () => r.exp(0.1) : () => r.cauchy(0, 1);
    L.info = { coin: [0.5, 0.5], die: [3.5, Math.sqrt(35 / 12)], wait: [10, 10], cauchy: [0, NaN] }[src];
    L.xs = []; for (let i = 1; i <= 5000; i = Math.max(i + 1, Math.round(i * 1.03))) L.xs.push(i);
    L.paths = S.range(5, () => { let s = 0, k = 0; const out = []; for (const x of L.xs) { while (k < x) { s += gen(); k++; } out.push(s / x); } return out; });
  },
  draw(L) {
    const [mu, sd] = L.info, P = L.P.main, cau = L.s.src === "cauchy", w = cau ? 12 : 2.6 * sd;
    P.begin([1, 5000], [mu - w, mu + w], { xlog: true, xlabel: "number of observations (each step to the right is ten times more)", ylabel: "average so far", xfmt: v => fmt(v, 0) });
    if (!cau) { P.band(L.xs, L.xs.map(x => mu - 2 * sd / Math.sqrt(x)), L.xs.map(x => mu + 2 * sd / Math.sqrt(x)), { color: "blue", alpha: 0.12 }); P.hline(mu, { color: "ink2", dash: false, label: "true mean " + fmt(mu, 1) }); }
    L.paths.forEach((p, i) => P.line(L.xs, p, { color: i === 0 ? "orange" : "blue", width: i === 0 ? 2.2 : 1.3, alpha: i === 0 ? 1 : 0.55 }));
    P.legend(cau ? [{ label: "five runs", color: "blue" }] : [{ label: "five runs (one highlighted)", color: "orange" }, { label: "where a run should be 95 % of the time: ± 2σ/√n", color: "blue", kind: "area" }]);
    [10, 100, 1000, 5000].forEach(k => L.set("e" + k, cau ? "no limit" : "± " + SVL.sig(2 * sd / Math.sqrt(k), 2)));
    L.say(cau ? "These averages never settle. Every so often a single enormous value arrives and throws the average far off, no matter how many observations came before. The law of large numbers needs a mean to exist; for some very heavy-tailed quantities it does not. Real examples are rare, but data with a few gigantic values (losses, viral posts) behave similarly for a long time." : `Early on the five runs disagree wildly; after 5,000 observations the one furthest off is ${SVL.sig(Math.max(...L.paths.map(q => Math.abs(q[q.length - 1] - mu))), 2)} away from the true mean. Each tenfold increase in observations narrows the funnel by a factor of about 3.2, the square root of 10.`);
  },
  read: T`<p>Left to right: more and more observations (the axis is logarithmic, so the early part is stretched). Up and down: the average of everything observed so far. The shaded funnel is two standard errors wide on each side.</p>`,
  tryit: ["Coin flips: how many flips until all five runs are within 2 percentage points of 50 %?", "Follow the highlighted run when it starts far from the mean. Does it get pulled back by opposite results, or does the early surplus just stop mattering?", "Switch to the Cauchy quantity and draw several sets of runs."],
  shows: T`<p>Averages converge on the true mean, at the pace of one over the square root of the number of observations. That pace is the same for coins, dice and waiting times; only the starting width differs.</p>`
});

SVL.lab("u04-poll", {
  title: "What precision costs", simulated: false,
  lead: T`A poll estimates a share. The curve shows the margin of error for every sample size. Change the true share, and the size of the population.`,
  controls: [R("p", "True share", 0.02, 0.98, 0.01, 0.3, { fmt: v => pct(v, 0) }), R("ln", "People asked", 2, 5, 0.02, 3, { fmt: v => fmt(Math.round(Math.pow(10, v)), 0) }), R("lN", "Size of the population", 3, 8, 0.1, 7.8, { fmt: v => fmt(Math.round(Math.pow(10, v)), 0) })],
  plots: [{ id: "main", height: 280, label: "Margin of error of a poll as a function of the number of people asked" }],
  stats: [["moe", "Margin of error (95 %)"], ["n1", "People needed for ± 1 point"], ["n3", "People needed for ± 3 points"], ["fpc", "Effect of the population size"]],
  draw(L) {
    const p = L.s.p, n = Math.round(Math.pow(10, L.s.ln)), N = Math.round(Math.pow(10, L.s.lN)), P = L.P.main, moe = (m, pop) => 1.96 * Math.sqrt(p * (1 - p) / m) * (pop ? Math.sqrt(Math.max(0, (pop - m) / (pop - 1))) : 1);
    const xs = S.linspace(2, 5, 150).map(v => Math.pow(10, v)), nn = Math.min(n, N);
    P.begin([100, 100000], [0, moe(100) * 1.08], { xlog: true, xlabel: "people asked", ylabel: "margin of error", yfmt: v => "± " + fmt(100 * v, 1) + " pts", xfmt: v => fmt(v, 0) });
    P.line(xs, xs.map(x => moe(x)), { color: "blue" }).line(xs.filter(x => x <= N), xs.filter(x => x <= N).map(x => moe(x, N)), { color: "orange", dash: [5, 4] }).dots([nn], [moe(nn, N)], { color: "orange", r: 5.5, shape: "square" });
    P.legend([{ label: "very large population", color: "blue" }, { label: "population of " + fmt(N, 0), color: "orange", kind: "dash" }]);
    P.hover(h => { const m = Math.round(S.clamp(h.x, 100, 100000)); return { x: m, title: fmt(m, 0) + " people asked", rows: [["margin of error", "± " + fmt(100 * moe(m), 2) + " pts", "blue"], ["with this population", m <= N ? "± " + fmt(100 * moe(m, N), 2) + " pts" : "everyone asked", "orange"]] }; });
    const need = e => { const n0 = p * (1 - p) * (1.96 / e) ** 2; return Math.ceil(n0 / (1 + (n0 - 1) / N)); }, f = moe(nn, N) / moe(nn);
    L.set("moe", "± " + fmt(100 * moe(nn, N), 2) + " points"); L.set("n1", fmt(need(0.01), 0)); L.set("n3", fmt(need(0.03), 0)); L.set("fpc", f > 0.995 ? "none" : "margin × " + fmt(f, 2));
    L.say(`Asking ${fmt(nn, 0)} people pins a true share of ${pct(p, 0)} down to <b>± ${fmt(100 * moe(nn, N), 1)} percentage points</b>. ` + (f > 0.995 ? `Whether the population has ${fmt(N, 0)} members or ten times as many makes no visible difference.` : `Because you are asking ${pct(nn / N, 0)} of the whole population, the margin is ${pct(1 - f, 0)} smaller than the simple formula says. The population size starts to matter only when the sample is a sizeable part of it.`));
  },
  read: T`<p>Left to right: more people asked (logarithmic axis). Height: the margin of error. The orange square is your current poll.</p>`,
  tryit: ["From 1,000 to 4,000 people: how much does the margin shrink?", "Slide the true share from 50 % to 5 %. Rare answers have smaller margins in points. Are they also small relative to the share itself?", "Shrink the population to 5,000 and ask 2,000 of them. Now the size matters."],
  shows: T`<p>Precision is bought with the square root of the sample size, so it gets expensive fast. And it depends on how many you ask, not on what fraction of the population they are.</p>`
});

SVL.lab("u04-bias", {
  title: "A large survey with the wrong answer",
  lead: T`A streaming service has 50,000 customers in three age groups (exercise 4.5). Older customers are more satisfied and far more likely to answer the survey. The chart compares three ways of estimating the average satisfaction with the truth.`,
  controls: [R("b", "How much more willing older customers are to answer", 0, 1, 0.05, 1, { sim: true, fmt: v => (v === 0 ? "equally willing" : v < 0.5 ? "somewhat" : v < 1 ? "clearly" : "as in the exercise") }), R("li", "Customers invited to the survey", 3, 4.7, 0.05, 4.7, { sim: true, fmt: v => fmt(Math.round(Math.pow(10, v) / 100) * 100, 0) }), B("again", "Run the survey again", { again: true })],
  plots: [{ id: "main", height: 240, label: "Three estimates of mean satisfaction with 95 percent intervals compared with the true value" }],
  stats: [["resp", "Answers received"], ["truth", "True average satisfaction"], ["raw", "Survey average"], ["mix", "Share of over-55s among the answers"]],
  sim(L) {
    const r = L.rng, sh = [0.45, 0.35, 0.2], mu = [6.0, 7.2, 8.4], rr = [0.07, 0.18, 0.45].map(v => 0.1845 + L.s.b * (v - 0.1845)), inv = Math.round(Math.pow(10, L.s.li) / 100) * 100, sc = g => S.clamp(Math.round(r.norm(mu[g], 1.6)), 1, 10);
    const by = [[], [], []]; for (let i = 0; i < inv; i++) { const g = r.categorical(sh); if (r.u() < rr[g]) by[g].push(sc(g)); }
    const rnd = S.range(400, () => sc(r.categorical(sh)));
    L.data = { by, rnd, sh, truth: S.mean(S.range(40000, () => sc(r.categorical(sh)))) };
  },
  draw(L) {
    const { by, rnd, sh, truth } = L.data, all = [].concat(...by), P = L.P.main, ci = d => { const m = S.mean(d), se = S.sd(d) / Math.sqrt(d.length); return [m, m - 1.96 * se, m + 1.96 * se]; };
    const raw = all.length > 2 ? ci(all) : [NaN, NaN, NaN], rn = ci(rnd), ok = by.every(g => g.length > 1), wm = ok ? S.sum(by.map((g, i) => sh[i] * S.mean(g))) : NaN, wse = ok ? Math.sqrt(S.sum(by.map((g, i) => sh[i] ** 2 * S.variance(g) / g.length))) : NaN;
    P.begin([6.2, 8.2], [0, 3.6], { yaxis: false, grid: false, xgrid: true, xlabel: "average satisfaction (1 to 10)" });
    P.vline(truth, { dash: false, color: "ink" }).text(truth, 0, "truth " + fmt(truth, 2), { dy: -6, dx: 6, color: "ink", size: 11.5 });
    const row = (y, c, col, name, shape) => { if (Number.isNaN(c[0])) return; P.hbar(y, c[1], c[2], { color: col, width: 3, mid: c[0], r: 6, shape }).text(6.21, y, name + ": " + fmt(c[0], 2), { dy: -14, align: "left", color: "ink", size: 12 }); };
    row(2.9, raw, "orange", "survey as it comes (" + fmt(all.length, 0) + " answers)", "square"); row(1.8, [wm, wm - 1.96 * wse, wm + 1.96 * wse], "aqua", "same answers, age groups weighted back", "diamond"); row(0.7, rn, "blue", "random sample of 400, everyone answers", "circle");
    L.set("resp", fmt(all.length, 0)); L.set("truth", fmt(truth, 2)); L.set("raw", fmt(raw[0], 2)); L.set("mix", all.length ? pct(by[2].length / all.length, 0) + " (20 % in truth)" : "–");
    const off = Math.abs(raw[0] - truth), half = (raw[2] - raw[1]) / 2;
    L.say(off > 2 * half ? `The survey average is off by ${fmt(off, 2)} points, about ${fmt(off / half, 0)} times its own margin of error (± ${fmt(half, 2)}). The interval is narrow because there are many answers, and it is narrow around the wrong value. The small random sample is less precise but centred on the truth. Weighting the three age groups back to their true shares removes the tilt here, because age is the only thing that drives both answering and satisfaction.` : L.s.b === 0 ? "With equally willing age groups the survey is a random sample, and all three estimates agree with the truth within their margins." : `The survey average is ${fmt(off, 2)} points away from the truth. The tilt is still there, but with this few answers it does not stand out from the margin of error (± ${fmt(half, 2)}). Invite more customers: the margin shrinks, the tilt stays.`);
  },
  read: T`<p>Each row is one way of estimating the same number. The mark is the estimate, the bar its 95 % interval, the vertical line the truth (known here only because the data are simulated).</p>`,
  tryit: ["Invite only 1,000 customers. The survey's interval gets wider. Does its centre move towards the truth?", "Slide the willingness to “equally willing”. What happens to the top row?", "Why does the weighted estimate work here? Think of a reason for not answering that weighting by age could not repair."],
  shows: T`<p>Sample size controls the width of the interval, not where it is centred. A biased sample gives a confident wrong answer, and collecting more of it only increases the confidence.</p>`
});
})();
