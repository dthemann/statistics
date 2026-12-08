/* Unit 3 — Probability distributions (notebook 03_probability_distributions.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct } = SVL, T = String.raw;

SVL.unit({
  n: 3, part: 1, title: "Distributions", short: "Distributions", nb: "03_probability_distributions",
  ask: "Which pattern does chance follow in this kind of situation?",
  time: [55, 180, 300],
  goals: [
    "explain what a distribution is and read its picture: heights, areas and the cumulative curve",
    "recognise the story behind the binomial, Poisson, normal, exponential and lognormal distributions",
    "turn a question such as “how often above 50?” into an area under a curve",
    "standardise a value into a z-score and use the 68–95–99.7 rule",
    "judge with a Q–Q plot whether data follow a bell curve"
  ],
  html: T`
<h2>The idea: a distribution is a recipe for chance</h2>
<aside class="plain"><p>Ask one caller how long they waited and the answer could be anything. Ask ten thousand and a stable pattern appears: many short waits, few long ones. That pattern is a [[distribution]]. It says which values are possible and how often each occurs. It is the bridge from “anything can happen” to “but this is how often”.</p></aside>
<p>A surprisingly small set of named distributions covers most real situations, because each one follows from a simple story about how the data arise: counting successes in a fixed number of tries, waiting for the next random event, adding up many small influences. Learn the stories and you will recognise the distributions in the wild.</p>
<p>There are two kinds. For <b>counts</b> (0, 1, 2, …) each possible value has its own probability, drawn as a bar. For <b>measurements</b> (any value on a scale) a single exact value has probability zero; probability belongs to <i>ranges</i>, and it is drawn as the <b>area</b> under a curve called the [[density]].</p>
<div data-lab="u03-explorer"></div>
<aside class="key"><p>Four questions, four functions. <b>How likely is exactly this value?</b> Height of the bar (for counts). <b>How likely is this value or less?</b> The area to the left, called the [[cumulative probability]]. <b>How likely is more than this?</b> The area to the right. <b>Which value is exceeded only 5 % of the time?</b> The reverse lookup, called a [[quantile]].</p></aside>

<h2>Counting successes: the binomial distribution</h2>
<aside class="plain"><p>You inspect 80 parts and each one is defective with the same small probability, independently of the others. How many defective parts will you find? Zero, one, two, … each with its own probability. That is the [[binomial distribution]]: the number of “successes” in a fixed number of independent tries.</p></aside>
<div data-formula="u03-binom"></div>

<h2>Counting events in time: the Poisson distribution</h2>
<aside class="plain"><p>Calls arrive at a hotline, customers enter a shop, machines break down. There is no fixed number of tries, only a steady average rate, and events arrive independently of each other. The number of events in a fixed stretch of time then follows the [[Poisson distribution]]. It has one single setting: the average number of events, written \(\lambda\) (lambda).</p></aside>
<div data-formula="u03-pois"></div>
<p>The same story produces a second distribution for free. If the <i>number</i> of events per minute is Poisson, the <i>waiting time</i> between two events follows the [[exponential distribution]]. The lab shows both sides at once.</p>
<div data-lab="u03-process"></div>
<div data-formula="u03-exp"></div>
<aside class="trap"><p>The exponential distribution has no memory: a pump that has run for a year is exactly as likely to fail tomorrow as a new one. That fits failures caused by random shocks. It is wrong for things that wear out, where the risk rises with age. Week 14 deals with that.</p></aside>

<h2>Adding up many small effects: the normal distribution</h2>
<aside class="plain"><p>A person's height is the result of many genes and many influences during growth, each adding or subtracting a little. Whenever a quantity is the <b>sum of many small independent influences</b>, its values pile up symmetrically around a middle and thin out on both sides. That shape is the bell curve, the [[normal distribution]]. Week 4 shows why it also appears whenever you average.</p></aside>
<p>A normal distribution has two settings: its mean \(\mu\), which places the centre, and its standard deviation \(\sigma\), which sets the width. Every normal curve is the same shape, only shifted and stretched. That is why one single table, or one single rule of thumb, serves them all.</p>
<div data-formula="u03-z"></div>
<aside class="key"><p><b>The 68–95–99.7 rule.</b> For bell-shaped data, about 68 % of values lie within one standard deviation of the mean, about 95 % within two, and 99.7 % within three. A value more than three standard deviations out happens about 3 times in 1,000.</p></aside>
<div data-predict="u03-p1"></div>
<div data-lab="u03-approx"></div>

<h2>Multiplying many small effects: the lognormal distribution</h2>
<p>Incomes, insurance claims, order sizes, response times: these grow by percentages rather than by fixed amounts. Many small <i>multiplications</i> produce a lopsided pattern with a long right tail, the [[lognormal distribution]]. Its logarithm is normal, which is where the name comes from. You can look at it in the explorer above.</p>
<aside class="trap"><p>The tails of the normal curve are extremely thin. If the true pattern is lognormal and you assume a bell curve, you will call large values “practically impossible” that in fact occur every month. Models that agree in the middle can disagree wildly in the tail, and risk lives in the tail.</p></aside>

<h2>Do my data follow a bell curve? The Q–Q plot</h2>
<aside class="plain"><p>A histogram is a poor tool for judging whether data are bell-shaped, especially with few values. A [[Q–Q plot]] is better. It lines up your sorted data against the values a perfect bell curve would produce. If the dots fall on a straight line, the bell curve fits. If they bend away, the way they bend tells you how your data differ.</p></aside>
<div data-lab="u03-qq"></div>
`,
  work: T`<p><b>Counting patients at treatment centres.</b> A rare-disease product is prescribed at 60 specialised centres. You record the number of new patients per centre and quarter.</p>
<ul>
<li>If patients turned up independently at a steady rate, the counts at a centre would be Poisson, and the Poisson distribution has a tell-tale property: its variance equals its mean. A centre averaging 4 new patients a quarter would then show a standard deviation of 2, and a quarter with 8 patients would be nothing unusual (it happens about once in 20 quarters).</li>
<li>Real counts usually vary more than that, because referral habits change and patients come in clusters. A variance well above the mean is called overdispersion and is the cue to use a wider model (week 11).</li>
<li>Order sizes and annual sales per account are typically lognormal. That is why week 1 recommended a logarithmic axis for them, and why “average sales per account” says so little.</li>
<li>The time a patient stays on therapy is a waiting time. The exponential distribution is the simplest model for it, and week 14 shows how to do better.</li>
</ul>`,
  quiz: [
    { q: "A call centre receives on average 18 calls an hour, independently of each other. Which distribution describes the number of calls in one hour?", options: ["Normal", "Binomial", "Poisson", "Exponential"], answer: 2, why: "Events arriving independently at a steady average rate, counted over a fixed interval, with no fixed number of “tries”: that is the Poisson story. The waiting time between two calls would be exponential." },
    { q: "For a measurement such as body height, what is the probability that a person is exactly 180.000… cm tall?", options: ["About 4 %", "It depends on the standard deviation.", "Zero; only ranges have a probability.", "One"], answer: 2, why: "For measurements, probability is an area under the density curve. A single point has no width and so no area. “Between 179.5 and 180.5 cm” has a probability." },
    { q: "IQ scores are roughly normal with mean 100 and standard deviation 15. About what share of people score between 70 and 130?", options: ["About 50 %", "About 68 %", "About 95 %", "About 99.7 %"], answer: 2, why: "70 and 130 lie two standard deviations below and above the mean. The 68–95–99.7 rule says about 95 % of values fall within two standard deviations." },
    { q: "A machine part fails at random with an exponential lifetime and a mean of 400 days. It has already run 300 days without failure. What is its expected remaining life?", options: ["100 days", "400 days", "700 days", "It is about to fail."], answer: 1, why: "The exponential distribution is memoryless: past survival does not use up any of the future. The expected remaining life is always the full mean. If that sounds wrong for your part, the part wears out and the exponential model does not fit." },
    { q: "In a normal Q–Q plot the dots follow the line in the middle but curve upwards away from it at the right end. What does that say?", options: ["The data are perfectly normal.", "The largest values are larger than a bell curve would produce: a long right tail.", "The sample is too small.", "The mean is too high."], answer: 1, why: "At the right end the observed values exceed what the bell curve predicts. This is the signature of right-skewed data such as incomes or waiting times." }
  ],
  traps: [
    "Assuming a bell curve for data with a long tail and then underestimating rare large values.",
    "Using the exponential distribution (no memory) for things that wear out.",
    "Treating a Poisson count as “normal” when the average count is small.",
    "Reading the height of a density curve as a probability; only areas are probabilities.",
    "Judging normality from a histogram of 20 values."
  ],
  terms: [
    ["distribution", "The complete description of an uncertain quantity: which values it can take and how often each occurs."],
    ["density", "The curve that describes the distribution of a measurement. Its height is not a probability; the area under it between two values is the probability of landing between them."],
    ["cumulative probability", "The probability of a value at or below a given point: the area to the left of that point. As a function of the point it is called the CDF."],
    ["quantile", "The value below which a given share of the distribution lies. The 0.95 quantile is exceeded only 5 % of the time. Percentiles and quartiles are quantiles."],
    ["binomial distribution", "The distribution of the number of successes in a fixed number of independent tries that all have the same success probability."],
    ["Poisson distribution", "The distribution of the number of events in a fixed interval when events occur independently at a steady average rate. Its mean and its variance are both equal to that rate."],
    ["exponential distribution", "The distribution of the waiting time until the next event when events strike at random at a steady rate. It has no memory."],
    ["normal distribution", "The symmetric bell curve that arises when many small independent influences add up. Fixed by its mean (centre) and standard deviation (width)."],
    ["lognormal distribution", "The distribution of a quantity whose logarithm is normal. It arises when many small percentage effects multiply; it is lopsided with a long right tail."],
    ["Q–Q plot", "A plot of the sorted data against the values an assumed distribution would produce. Dots on a straight line mean the distribution fits."]
  ],
  nbnote: "Sections 1 to 9 add the geometric, gamma and beta distributions, the sampling distributions t, χ² and F, and how to fit a distribution to data by maximum likelihood.",
  exercises: [
    ["3.1", "Binomial", "Design an acceptance-sampling plan", "Incoming goods inspection"],
    ["3.2", "Poisson", "Staffing a call centre", "Operations"],
    ["3.3", "Normal", "How many shafts are out of tolerance?", "Manufacturing / Six Sigma"],
    ["3.4", "Exponential", "Pump failures in a chemical plant", "Reliability"],
    ["3.5", "Fitting and tail risk", "How big can a claim get?", "Insurance / risk management"]
  ]
});

SVL.predict("u03-p1", { q: "You flip a coin 100 times and count heads. The count follows a binomial distribution. Which smooth curve will its bars resemble most closely?", options: ["A curve that falls steadily from left to right", "A flat line: all counts equally likely", "A bell curve centred on 50", "A curve with two humps, at 0 and at 100"], answer: 2, why: "The number of heads is a sum of 100 small independent contributions (0 or 1 each), and sums of many small independent effects are approximately normal. The next lab shows how good the match is, and when it breaks down." });

SVL.formula("u03-binom", {
  title: "The binomial probability",
  tex: T`\p{pk}{P(X = k)} \;=\; \p{ch}{\binom{n}{k}} \; \p{pp}{p^{\,k}} \; \p{qq}{(1-p)^{\,n-k}}`,
  say: "the probability of exactly k successes in n tries equals the number of ways to choose which k tries succeed, times the probability of k successes, times the probability of n minus k failures.",
  parts: [
    ["pk", "P(X = k)", "probability of exactly k successes", "X is the uncertain count, k a particular number such as 2."],
    ["ch", T`\binom{n}{k}`, "“n choose k”", "The number of different ways to pick which k of the n tries are the successes. For 2 defective parts among 10 there are 45 possible pairs of positions."],
    ["pp", T`p^{\,k}`, "k successes in a row", "p is the success probability of a single try. Independent tries multiply, so k successes have probability p × p × … (k times)."],
    ["qq", T`(1-p)^{\,n-k}`, "the remaining tries all fail", "Each failure has probability 1 − p, and there are n − k of them."]
  ],
  example: T`<p>Ten parts, each defective with probability \(p = 0.1\). Exactly two defective: \(\binom{10}{2} \times 0.1^2 \times 0.9^8 = 45 \times 0.01 \times 0.430 = 0.194\).</p>
<p>Exercise 3.1 uses the same formula for a sampling plan: inspect 80 parts and accept the lot if at most 2 are defective. A good lot (1 % defective) is accepted with probability 0.95, a bad lot (5 % defective) still with probability 0.23.</p>`
});
SVL.formula("u03-pois", {
  title: "The Poisson probability",
  tex: T`\p{pk}{P(X = k)} \;=\; \frac{\p{lk}{\lambda^{k}} \; \p{e}{e^{-\lambda}}}{\p{f}{k!}}`,
  say: "the probability of exactly k events equals lambda to the power k, times e to the minus lambda, divided by k factorial.",
  parts: [
    ["pk", "P(X = k)", "probability of exactly k events", "For example exactly 3 calls in the next minute."],
    ["lk", T`\lambda^{k}`, "lambda to the power k", "λ is the average number of events per interval. Raising it to the power k makes large counts more likely when the average is large."],
    ["e", T`e^{-\lambda}`, "the probability of no event at all", "e ≈ 2.718. This factor is exactly P(X = 0): the larger the average, the less likely an empty interval."],
    ["f", "k!", "k factorial", "1 × 2 × … × k. It grows very fast and makes sure the probabilities of very large counts die away."]
  ],
  example: T`<p>A hotline receives on average \(\lambda = 3\) calls a minute. No call in a given minute: \(e^{-3} = 0.050\). Exactly three calls: \(3^3 \times e^{-3} / 3! = 27 \times 0.0498 / 6 = 0.224\). More than six calls: 0.034, about one minute in thirty.</p>`,
  why: T`<p>The Poisson distribution is what the binomial becomes when the number of tries is huge and the success probability tiny: every instant is a “try” at which a call could arrive. Only the product, the average count, survives.</p>`
});
SVL.formula("u03-exp", {
  title: "Waiting longer than t",
  tex: T`\p{pt}{P(T > t)} \;=\; \p{e}{e}^{\,-\p{lam}{\lambda}\,\p{t}{t}}`,
  say: "the probability of waiting longer than t equals e to the power minus lambda times t.",
  parts: [
    ["pt", "P(T > t)", "probability that the wait exceeds t", "T is the uncertain waiting time; t is a specific duration. For a machine, this is the probability of surviving beyond t."],
    ["e", "e", "the number 2.718…", "The natural base of steady decay."],
    ["lam", T`\lambda`, "the rate", "Events per unit of time. The average wait is 1/λ: a pump with a mean time between failures of 400 days has λ = 1/400 per day."],
    ["t", "t", "the duration asked about", "In the same time unit as the rate."]
  ],
  example: T`<p>Pump with a mean time between failures of 400 days (exercise 3.4): \(\lambda = 1/400\). It runs 100 days without failure with probability \(e^{-100/400} = e^{-0.25} = 0.78\), and a full 400 days with probability \(e^{-1} = 0.37\).</p>
<p>So most pumps (63 %) fail <i>before</i> the “mean” lifetime. The mean of a lopsided distribution is not the typical value.</p>`
});
SVL.formula("u03-z", {
  title: "Standardising: the z-score of a normal value",
  tex: T`\p{z}{z} \;=\; \frac{\p{x}{x} - \p{mu}{\mu}}{\p{s}{\sigma}}`,
  say: "z equals the value minus the mean, divided by the standard deviation.",
  parts: [
    ["z", "z", "the z-score", "The value expressed in standard deviations from the mean. It is all you need to look up a probability on the one standard bell curve."],
    ["x", "x", "the value in question", "For example a tolerance limit."],
    ["mu", T`\mu`, "the mean of the distribution", "Where the bell is centred."],
    ["s", T`\sigma`, "the standard deviation", "How wide the bell is."]
  ],
  example: T`<p>Shafts must measure 25.00 ± 0.05 mm. The lathe produces a mean of 25.01 mm with a standard deviation of 0.02 mm (exercise 3.3).</p>
<p>Upper limit: \(z = (25.05 - 25.01)/0.02 = 2.0\). The share above it is 2.3 %. Lower limit: \(z = (24.95 - 25.01)/0.02 = -3.0\). The share below it is 0.1 %. Together 2.4 % of shafts are out of tolerance, almost all of them too thick, because the process is off-centre.</p>`
});

/* ------------------------------------------------------------------ labs */
const FAM = {
  binom: { name: "Binomial: successes in n tries", disc: true, a: { label: "Number of tries n", min: 1, max: 120, step: 1, value: 20 }, b: { label: "Success probability p", min: 0.01, max: 0.99, step: 0.01, value: 0.3 }, story: "Counts how many of n independent tries succeed, when each succeeds with probability p. Defective parts in a sample, buyers among visitors, heads among flips.",
    pmf: (k, a, b) => D.binom.pmf(k, a, b), cdf: (k, a, b) => D.binom.cdf(k, a, b), lo: () => 0, hi: (a, b) => Math.min(a, D.binom.q(0.9995, a, b) + 1), mean: (a, b) => a * b, sd: (a, b) => Math.sqrt(a * b * (1 - b)) },
  pois: { name: "Poisson: events in an interval", disc: true, a: { label: "Average number of events λ", min: 0.2, max: 40, step: 0.2, value: 4 }, story: "Counts events that arrive independently at a steady average rate: calls per hour, breakdowns per month, new patients per quarter.",
    pmf: (k, a) => D.pois.pmf(k, a), cdf: (k, a) => D.pois.cdf(k, a), lo: () => 0, hi: a => D.pois.q(0.9995, a) + 1, mean: a => a, sd: a => Math.sqrt(a) },
  norm: { name: "Normal: sum of many small effects", a: { label: "Mean μ", min: 20, max: 80, step: 1, value: 50 }, b: { label: "Standard deviation σ", min: 2, max: 20, step: 0.5, value: 10 }, story: "The bell curve. Appears when many small independent influences add up: body height, measurement error, averages of samples.",
    pdf: (x, a, b) => D.norm.pdf(x, a, b), cdf: (x, a, b) => D.norm.cdf(x, a, b), lo: () => 0, hi: () => 100, mean: a => a, sd: (a, b) => b },
  expo: { name: "Exponential: waiting for a random event", a: { label: "Average waiting time", min: 1, max: 40, step: 1, value: 10 }, story: "The waiting time until the next event when events strike at random. Many short waits, a few very long ones, and no memory.",
    pdf: (x, a) => D.expo.pdf(x, 1 / a), cdf: (x, a) => D.expo.cdf(x, 1 / a), lo: () => 0, hi: a => a * 6, mean: a => a, sd: a => a },
  lnorm: { name: "Lognormal: product of many small effects", a: { label: "Median", min: 5, max: 60, step: 1, value: 20 }, b: { label: "Spread on the log scale", min: 0.1, max: 1.5, step: 0.05, value: 0.7 }, story: "Lopsided, with a long right tail. Appears when effects multiply: incomes, claim sizes, order sizes, response times.",
    pdf: (x, a, b) => D.lnorm.pdf(x, Math.log(a), b), cdf: (x, a, b) => D.lnorm.cdf(x, Math.log(a), b), lo: () => 0, hi: (a, b) => D.lnorm.q(0.985, Math.log(a), b), mean: (a, b) => a * Math.exp(b * b / 2), sd: (a, b) => a * Math.exp(b * b / 2) * Math.sqrt(Math.exp(b * b) - 1) },
  gamma: { name: "Gamma: waiting for the k-th event", a: { label: "Number of events to wait for (shape k)", min: 0.5, max: 20, step: 0.5, value: 3 }, b: { label: "Average gap between events (scale)", min: 0.5, max: 10, step: 0.5, value: 4 }, story: "The total waiting time until k random events have happened. With k = 1 it is the exponential distribution; with large k it approaches a bell curve.",
    pdf: (x, a, b) => D.gamma.pdf(x, a, b), cdf: (x, a, b) => D.gamma.cdf(x, a, b), lo: () => 0, hi: (a, b) => D.gamma.q(0.997, a, b), mean: (a, b) => a * b, sd: (a, b) => Math.sqrt(a) * b },
  beta: { name: "Beta: an uncertain share", a: { label: "Successes seen, plus one (a)", min: 0.5, max: 40, step: 0.5, value: 4 }, b: { label: "Failures seen, plus one (b)", min: 0.5, max: 40, step: 0.5, value: 12 }, story: "Lives between 0 and 1 and describes what you know about a share or a probability. It is the workhorse of week 12.",
    pdf: (x, a, b) => Math.min(D.beta.pdf(x, a, b), 1e3), cdf: (x, a, b) => D.beta.cdf(x, a, b), lo: () => 0, hi: () => 1, mean: (a, b) => a / (a + b), sd: (a, b) => Math.sqrt(a * b / ((a + b) ** 2 * (a + b + 1))) },
  t: { name: "t: an average measured in estimated standard errors", a: { label: "Degrees of freedom", min: 1, max: 60, step: 1, value: 4 }, story: "Like the standard bell curve but with heavier tails, because the yardstick itself was estimated from few data. Used for tests and intervals in weeks 5 and 6.",
    pdf: (x, a) => D.t.pdf(x, a), cdf: (x, a) => D.t.cdf(x, a), lo: () => -6, hi: () => 6, mean: a => (a > 1 ? 0 : NaN), sd: a => (a > 2 ? Math.sqrt(a / (a - 2)) : NaN) }
};
SVL.lab("u03-explorer", {
  title: "Distribution explorer", simulated: false,
  lead: T`Pick a distribution, change its settings and move the threshold. The shaded part is the probability of a value at or below the threshold.`,
  controls: [O("fam", "Distribution", Object.keys(FAM).map(k => [k, FAM[k].name]), "pois"), R("a", "a", 0, 1, 0.1, 0.5), R("b", "b", 0, 1, 0.1, 0.5), R("q", "Threshold (slide across the chart)", 0, 1, 0.005, 0.55, { fmt: () => "" })],
  plots: [{ id: "main", height: 250, title: "How likely is each value?" }, { id: "cdf", height: 170, title: "Cumulative: probability of a value at or below x" }],
  stats: [["le", "P(X ≤ threshold)"], ["gt", "P(X > threshold)"], ["mean", "Mean"], ["sd", "Standard deviation"]],
  init(L) { L.def.on.fam(L); },
  on: { fam(L) { const f = FAM[L.s.fam]; L.ctl.a.relabel(Object.assign({ hidden: false }, f.a)); L.ctl.b.relabel(f.b ? Object.assign({ hidden: false }, f.b) : { hidden: true, label: "", min: 0, max: 1, step: 1, value: 0 }); } },
  draw(L) {
    const f = FAM[L.s.fam], { a, b, q } = L.s, lo = f.lo(a, b), hi = f.hi(a, b), P = L.P.main, Cc = L.P.cdf;
    let thr = lo + q * (hi - lo), cdfv;
    if (f.disc) {
      thr = Math.round(thr); const ks = S.range(hi - lo + 1, i => lo + i), ps = ks.map(k => f.pmf(k, a, b)); cdfv = f.cdf(thr, a, b);
      P.begin([lo - 0.7, hi + 0.7], [0, Math.max(...ps) * 1.18], { xlabel: "number of " + (L.s.fam === "binom" ? "successes" : "events"), yfmt: v => pct(v, v < 0.1 ? 1 : 0), ylabel: "probability" });
      P.bars(ks, ps, { w: 1, color: "blue", alpha: ks.map(k => (k <= thr ? 0.95 : 0.3)) }).vline(thr + 0.5, { label: "at most " + thr + " | more than " + thr, left: q > 0.6 });
      P.hover(h => { const k = Math.round(h.x); if (k < lo || k > hi) return null; return { x: k, title: "exactly " + k, rows: [["probability", pct(f.pmf(k, a, b), 2), "blue"], ["this value or less", pct(f.cdf(k, a, b), 1)]] }; });
      Cc.begin([lo - 0.7, hi + 0.7], [0, 1], { yfmt: v => pct(v, 0), xlabel: "x" }); Cc.step(ks, ks.map(k => f.cdf(k, a, b)), { color: "blue", to: hi + 0.7 }).dots([thr], [cdfv], { color: "blue", r: 5 });
    } else {
      const xs = S.linspace(lo + (hi - lo) * 1e-4, hi - (hi - lo) * 1e-4, 300), ys = xs.map(x => f.pdf(x, a, b)), top = Math.min(Math.max(...ys), L.s.fam === "beta" ? 12 : 1e9) * 1.15; cdfv = f.cdf(thr, a, b);
      P.begin([lo, hi], [0, top], { yaxis: false, xlabel: "value", grid: false });
      P.shade(x => f.pdf(x, a, b), lo + (hi - lo) * 1e-4, thr, { color: "blue", alpha: 0.45, n: 200 }).line(xs, ys, { color: "blue" }).vline(thr, { label: "threshold " + SVL.sig(thr, 3), left: q > 0.6 });
      P.hover(h => ({ x: h.x, title: "x = " + SVL.sig(h.x, 3), rows: [["probability of x or less", pct(f.cdf(h.x, a, b), 1), "blue"], ["probability of more", pct(1 - f.cdf(h.x, a, b), 1)]] }));
      Cc.begin([lo, hi], [0, 1], { yfmt: v => pct(v, 0), xlabel: "x" }); Cc.line(xs, xs.map(x => f.cdf(x, a, b)), { color: "blue" }).dots([thr], [cdfv], { color: "blue", r: 5 }).seg(thr, 0, thr, cdfv, { color: "ink2", dash: [3, 3] }).seg(lo, cdfv, thr, cdfv, { color: "ink2", dash: [3, 3] });
    }
    P.legend([{ label: "at or below the threshold: " + pct(cdfv, 1), color: "blue", kind: "rect" }, { label: "above: " + pct(1 - cdfv, 1), color: "blue", kind: "area" }]);
    const m = f.mean(a, b), sd = f.sd(a, b);
    L.set("le", pct(cdfv, 1)); L.set("gt", pct(1 - cdfv, 1)); L.set("mean", Number.isNaN(m) ? "not defined" : SVL.sig(m, 3)); L.set("sd", Number.isNaN(sd) ? "not defined" : SVL.sig(sd, 3));
    L.say("<b>The story:</b> " + f.story);
  },
  read: T`<p>Top: for counts, each bar is the probability of exactly that count; for measurements, the curve is the density and the shaded <i>area</i> is the probability. Bottom: the same shaded amount as a height. The lower curve is the running total of the upper picture.</p>`,
  tryit: ["Poisson: raise the average from 1 to 30. The lopsided bars turn into a bell.", "Exponential, average 10: what share of waits is longer than the average? Slide the threshold to 10 and read it off.", "t distribution: compare 2 degrees of freedom with 60. Where does the extra probability sit?", "Lognormal: note how far the mean lies above the median, and how that gap grows with the spread."],
  shows: T`<p>A distribution is fully described by its picture. Every probability question about it is a question about an area, and the cumulative curve is the ready-made answer to all “at most” questions.</p>`
});

SVL.lab("u03-approx", {
  title: "Three distributions that often agree", simulated: false,
  lead: T`The bars are exact binomial probabilities. The squares are a Poisson distribution with the same mean, the curve a normal distribution with the same mean and standard deviation. When do the shortcuts work?`,
  controls: [R("n", "Number of tries n", 5, 400, 5, 50), R("p", "Success probability p", 0.005, 0.5, 0.005, 0.1, { fmt: v => pct(v, 1) })],
  plots: [{ id: "main", height: 290, label: "Binomial probabilities with Poisson and normal approximations" }],
  stats: [["m", "Expected successes n·p"], ["ep", "Largest error of the Poisson shortcut"], ["en", "Largest error of the normal shortcut"]],
  draw(L) {
    const { n, p } = L.s, m = n * p, sd = Math.sqrt(m * (1 - p)), lo = Math.max(0, Math.floor(m - 4.5 * sd)), hi = Math.min(n, Math.ceil(m + 4.5 * sd) + 1), ks = S.range(hi - lo + 1, i => lo + i), P = L.P.main;
    const bi = ks.map(k => D.binom.pmf(k, n, p)), po = ks.map(k => D.pois.pmf(k, m)), no = ks.map(k => D.norm.cdf(k + 0.5, m, sd) - D.norm.cdf(k - 0.5, m, sd));
    let ep = 0, en = 0; for (let k = 0; k <= n; k++) { const bb = D.binom.pmf(k, n, p); ep = Math.max(ep, Math.abs(bb - D.pois.pmf(k, m))); en = Math.max(en, Math.abs(bb - (D.norm.cdf(k + 0.5, m, sd) - D.norm.cdf(k - 0.5, m, sd)))); }
    P.begin([lo - 0.7, hi + 0.7], [0, Math.max(...bi, ...po) * 1.15], { xlabel: "number of successes", yfmt: v => pct(v, v < 0.1 ? 1 : 0), ylabel: "probability" });
    P.bars(ks, bi, { w: 1, color: "blue", alpha: 0.55 }).fn(x => D.norm.pdf(x, m, sd), lo - 0.7, hi + 0.7, { color: "aqua" }).dots(ks, po, { color: "orange", shape: "square", r: 4 });
    P.legend([{ label: "binomial (exact)", color: "blue", kind: "rect" }, { label: "Poisson with the same mean", color: "orange", kind: "square" }, { label: "normal with the same mean and spread", color: "aqua" }]);
    P.hover(h => { const k = Math.round(h.x); if (k < lo || k > hi) return null; return { x: k, title: k + " successes", rows: [["binomial", pct(D.binom.pmf(k, n, p), 2), "blue"], ["Poisson", pct(D.pois.pmf(k, m), 2), "orange"], ["normal", pct(D.norm.cdf(k + 0.5, m, sd) - D.norm.cdf(k - 0.5, m, sd), 2), "aqua"]] }; });
    L.set("m", fmt(m, 1)); L.set("ep", pct(ep, 2)); L.set("en", pct(en, 2));
    const okP = n >= 20 && p <= 0.05, okN = m >= 10 && n * (1 - p) >= 10;
    L.say((okP ? "<b>Poisson works:</b> many tries and a small probability, so only the expected count matters. " : "<b>Poisson is off:</b> the success probability is not small, so the binomial is narrower than a Poisson with the same mean. ") + (okN ? "<b>Normal works:</b> at least 10 successes and 10 failures are expected, enough for the bars to look like a bell." : "<b>Normal is off:</b> fewer than 10 successes are expected, so the bars are lopsided and squeezed against zero; a symmetric bell cannot follow them."));
  },
  read: T`<p>Where a square sits on top of a bar, the Poisson shortcut is right for that count. Where the curve passes through the bar tops, the normal shortcut is right.</p>`,
  tryit: ["n = 400, p = 0.5 %: rare events. Which shortcut fits, which does not?", "n = 100, p = 50 %: a coin. Now the other way round. Why?", "Find a setting where all three agree, and one where neither shortcut is good."],
  shows: T`<p>Rules of thumb worth keeping: Poisson for many tries with a small probability; normal once at least about 10 successes and 10 failures are expected. Outside these zones, use the exact binomial.</p>`
});

SVL.lab("u03-process", {
  title: "One story, two distributions",
  lead: T`Calls arrive at random at a steady average rate. Count them per minute and you get one distribution. Measure the gaps between them and you get another.`,
  controls: [R("lam", "Average calls per minute", 0.5, 10, 0.5, 3, { sim: true }), B("again", "Simulate another 300 minutes", { again: true })],
  plots: [{ id: "time", height: 95, title: "The first 20 minutes: each tick is one call", span: true }, { id: "cnt", height: 220, title: "Calls per minute" }, { id: "gap", height: 220, title: "Gaps between calls" }],
  cols: 2,
  stats: [["mc", "Average calls per minute"], ["vc", "Variance of the counts"], ["mg", "Average gap"], ["lg", "Gaps longer than the average gap"]],
  sim(L) { const r = L.rng, lam = L.s.lam, T2 = 300, times = []; let t = r.exp(lam); while (t < T2) { times.push(t); t += r.exp(lam); } const counts = new Array(T2).fill(0); times.forEach(v => counts[Math.floor(v)]++); L.data = { times, counts, gaps: times.slice(1).map((v, i) => v - times[i]) }; },
  draw(L) {
    const { times, counts, gaps } = L.data, lam = L.s.lam, Tm = L.P.time;
    Tm.begin([0, 20], [0, 1], { yaxis: false, grid: false, xgrid: true, xlabel: "minutes", xn: 20 });
    times.filter(v => v < 20).forEach(v => Tm.seg(v, 0.15, v, 0.85, { color: "blue", width: 1.8 }));
    const Cn = L.P.cnt, mx = Math.max(...counts, Math.ceil(lam + 4 * Math.sqrt(lam))), ks = S.range(mx + 1), obs = ks.map(k => counts.filter(c => c === k).length / counts.length);
    Cn.begin([-0.7, mx + 0.7], [0, Math.max(...obs, D.pois.pmf(Math.floor(lam), lam)) * 1.18], { xlabel: "calls in one minute", yfmt: v => pct(v, 0), ylabel: "share of minutes" });
    Cn.bars(ks, obs, { w: 1, color: "blue", alpha: 0.6 }).dots(ks, ks.map(k => D.pois.pmf(k, lam)), { color: "orange", shape: "square", r: 4 });
    Cn.legend([{ label: "simulated minutes", color: "blue", kind: "rect" }, { label: "Poisson formula", color: "orange", kind: "square" }]);
    const G = L.P.gap, gm = 6 / lam, h = S.hist(gaps.filter(g => g <= gm), 0, gm, 30);
    G.begin([0, gm], [0, lam * 1.12], { xlabel: "minutes between two calls", yaxis: false, grid: false });
    G.bars(h.counts.map((_, i) => (h.edges[i] + h.edges[i + 1]) / 2), h.counts.map(c => c / (gaps.length * h.width)), { w: h.width, color: "blue", alpha: 0.6, radius: 2 }).fn(x => D.expo.pdf(x, lam), 0, gm, { color: "orange" }).vline(1 / lam, { label: "average gap", color: "ink2" });
    G.legend([{ label: "simulated gaps", color: "blue", kind: "rect" }, { label: "exponential curve", color: "orange" }]);
    L.set("mc", fmt(S.mean(counts), 2)); L.set("vc", fmt(S.variance(counts), 2)); L.set("mg", fmt(S.mean(gaps) * 60, 1) + " s"); L.set("lg", pct(gaps.filter(g => g > 1 / lam).length / gaps.length, 0));
    L.say(T`The counts per minute average ${fmt(S.mean(counts), 2)} with a variance of ${fmt(S.variance(counts), 2)}: for a Poisson distribution the two are equal (both \(\lambda = ${lam}\)). The gaps average ${fmt(S.mean(gaps) * 60, 0)} seconds, which is \(1/\lambda\) minutes, and only about 37 % of them are longer than that average. Random arrivals look clumpy: bursts and long silences are normal, not a sign that something changed.`);
  },
  read: T`<p>Top: a time line with one tick per call. Bottom left: how often each number of calls per minute occurred, with the Poisson formula as squares. Bottom right: how long the gaps were, with the exponential curve.</p>`,
  tryit: ["Look at the time line. Would you have called this “random”? People expect random events to be more evenly spaced than they are.", "Double the rate. What happens to the mean and the variance of the counts, and to the average gap?", "Simulate several times. How much does the top picture change from run to run?"],
  shows: T`<p>A steady random stream of events produces Poisson counts and exponential gaps at the same time. Two fingerprints follow: the variance of the counts equals their mean, and short gaps are much more common than long ones.</p>`
});

SVL.lab("u03-qq", {
  title: "Reading a Q–Q plot",
  lead: T`Draw a sample from a source of your choice. The left picture is its histogram, the right one compares it with a bell curve, point by point.`,
  controls: [O("src", "Where the data come from", [["norm", "bell curve"], ["skew", "long right tail"], ["heavy", "heavy tails on both sides"], ["light", "no tails at all (uniform)"], ["two", "two groups mixed"]], "skew", { sim: true }), R("n", "Sample size", 10, 500, 10, 80, { sim: true }), B("again", "New sample", { again: true })],
  plots: [{ id: "hist", height: 250, title: "Histogram" }, { id: "qq", height: 250, title: "Normal Q–Q plot" }],
  cols: 2,
  stats: [["skew", "Skewness (0 for a bell)"], ["kurt", "Excess tail weight (0 for a bell)"]],
  sim(L) { const r = L.rng, s = L.s.src; L.data = S.sorted(S.range(L.s.n, i => (s === "norm" ? r.norm(50, 10) : s === "skew" ? 30 + r.gamma(2, 10) : s === "heavy" ? 50 + 7 * r.t(3) : s === "light" ? r.unif(30, 70) : (i % 2 ? r.norm(38, 5) : r.norm(62, 5))))); },
  draw(L) {
    const d = L.data, n = d.length, H = L.P.hist, lo = Math.min(10, d[0]), hi = Math.max(90, d[n - 1]), h = S.hist(d, lo, hi, Math.max(8, Math.min(30, Math.round(Math.sqrt(n) * 1.6))));
    H.begin([lo, hi], [0, Math.max(...h.counts) * 1.15], { xlabel: "value", ylabel: "values per bin" }); H.hist(h, { color: "blue" });
    const Q = L.P.qq, z = d.map((_, i) => D.norm.q((i + 0.5) / n)), q1 = S.quantileSorted(d, 0.25), q3 = S.quantileSorted(d, 0.75), sl = (q3 - q1) / (2 * 0.6744897501960817), ic = q1 + 0.6744897501960817 * sl, zl = Math.max(2.3, -z[0] + 0.2);
    Q.begin([-zl, zl], [Math.min(d[0], ic - zl * sl) - 2, Math.max(d[n - 1], ic + zl * sl) + 2], { xlabel: "where a bell curve would put this point (z-score)", ylabel: "observed value" });
    Q.line([-zl, zl], [ic - zl * sl, ic + zl * sl], { color: "orange" }).dots(z, d, { color: "blue", r: n > 200 ? 2.5 : 3.5, ring: n <= 200 });
    Q.legend([{ label: "your data, smallest to largest", color: "blue", kind: "dot" }, { label: "where the dots would lie for a perfect bell", color: "orange" }]);
    L.set("skew", fmt(S.skew(d), 2)); L.set("kurt", fmt(S.kurt(d), 2));
    L.say({ norm: "The dots hug the line. Small wiggles at the two ends are normal, especially in small samples: draw a few new samples to see how much is just chance.", skew: "The dots curve upwards like a bowl: the largest values lie far above the line and the smallest ones are bunched together. That is the signature of a long right tail.", heavy: "An S-shape: the lowest dots fall below the line and the highest ones rise above it. Both tails reach further out than a bell curve would. Extreme values are more common than the normal model says.", light: "A reversed S: both ends bend towards the middle. The data stop abruptly where a bell would still have tails.", two: "The dots form two straight pieces with a steep jump between them. A kink like this suggests that two different groups have been mixed." }[L.s.src]);
  },
  read: T`<p>Right-hand plot: each dot is one data value. Its height is the value itself; its horizontal position is where a perfect bell curve would expect the value of that rank. On the line means “as expected”.</p>`,
  tryit: ["Choose “bell curve” with only 20 values and draw ten samples. How straight is “straight” in practice?", "For each source, describe the shape the dots make before reading the explanation.", "With “long right tail”, raise the sample size to 500. Does the pattern become clearer or disappear?"],
  shows: T`<p>Each way of departing from the bell curve leaves its own shape in the Q–Q plot: a bowl for skew, an S for heavy tails, a kink for mixed groups. With small samples, expect some wobble even when the data are perfectly normal.</p>`
});
})();
