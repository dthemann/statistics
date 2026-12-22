/* Unit 12 — Bayesian statistics (notebook 12_bayesian_statistics.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;

SVL.unit({
  n: 12, part: 4, title: "Updating beliefs with data", short: "Bayesian statistics", nb: "12_bayesian_statistics",
  ask: "How do I combine what I knew before with what the new data say?",
  time: [55, 180, 300],
  goals: [
    "explain prior, likelihood and posterior, and how the three fit together",
    "update a belief about a share with new data, by simple addition",
    "read a credible interval and say how it differs from a confidence interval",
    "run a Bayesian A/B test and base a decision on it",
    "explain shrinkage: why small samples should be pulled towards the average",
    "describe what a sampling algorithm (MCMC) does"
  ],
  html: T`
<h2>The idea: learning is updating</h2>
<aside class="plain"><p>A start-up launches a product. After two days, 3 of 40 visitors have bought: 7.5 %. The founders are thrilled. An experienced colleague is not: “Our launches usually convert around 4 %. Three sales are not much to go on. I would guess 5 %.” She has done something the methods of weeks 5 and 6 cannot do: she has combined the new data with what was known before. [[Bayesian statistics]] turns that kind of reasoning into arithmetic.</p></aside>
<p>All earlier units treated an unknown quantity, such as a true conversion rate, as a fixed number about which no probability statement can be made. The Bayesian view treats it as something we are <i>uncertain</i> about, and describes that uncertainty with a distribution. This is what allows the sentence everybody wants to say: “the probability that the conversion rate is above 5 % is …”.</p>

<h2>Prior, likelihood, posterior</h2>
<ul>
<li>The [[prior]] is what you believe about the unknown quantity before seeing the new data, written as a distribution: which values are plausible, and how plausible.</li>
<li>The [[likelihood]] is what the data say: for each possible value of the quantity, how probable the observed data would be (week 5).</li>
<li>The [[posterior]] is what you believe afterwards. It is the prior, reweighted by the likelihood.</li>
</ul>
<div data-formula="u12-bayes"></div>
<div data-lab="u12-update"></div>
<p>For a share there is a particularly convenient way to write beliefs down: the beta distribution from week 3. Its two settings can be read as “successes seen so far” and “failures seen so far”. Updating then needs no calculus at all.</p>
<div data-formula="u12-beta"></div>
<div data-formula="u12-mean"></div>
<aside class="key"><p>Little data: the prior matters, so choose it with care and check how much the conclusion depends on it. A lot of data: the likelihood dominates, the prior washes out, and Bayesian and classical answers agree.</p></aside>

<h2>Summarising a posterior</h2>
<p>The posterior is a whole distribution, so you can read off whatever you need: its mean as a single best guess, the probability that the quantity exceeds some limit, or a [[credible interval]]: a range that contains the quantity with, say, 95 % probability.</p>
<aside class="trap"><p>A 95 % credible interval and a 95 % confidence interval often have similar numbers and mean different things. The credible interval says: given the data and my prior, the quantity lies in this range with 95 % probability. The confidence interval says: the method that produced this range catches the truth in 95 % of repetitions (week 5). The first is what people usually think the second means.</p></aside>

<h2>A Bayesian A/B test</h2>
<aside class="plain"><p>Two e-mail subject lines were each sent to 4,000 people. A got 184 clicks, B got 221. A classical test answers “could the difference be chance?”. The Bayesian analysis answers the questions the marketing team actually has: <b>how likely is it that B is better? By how much? And if we switch to B and are wrong, how much do we lose?</b></p></aside>
<div data-predict="u12-p1"></div>
<div data-lab="u12-ab"></div>
<aside class="trap"><p>Bayesian A/B tests do not make peeking harmless. If you stop the moment the probability of “B is better” first exceeds 95 %, you will stop on lucky fluctuations, just as in week 8. A decision rule based on expected loss is more forgiving, but the stopping rule still belongs in the plan.</p></aside>

<h2>Shrinkage: borrowing strength</h2>
<aside class="plain"><p>A marketplace ranks sellers by their share of positive reviews. A new seller has 5 reviews, all positive: 100 %. An established seller has 190 positive out of 200: 95 %. Who is better? Almost certainly the second. Five reviews say very little, and a typical seller on this marketplace scores about 90 %. A sensible estimate for the newcomer lies between the 100 % observed and the 90 % typical, and much closer to the 90 %. Pulling uncertain estimates towards the overall average is called [[shrinkage]].</p></aside>
<div data-lab="u12-shrink"></div>

<h2>When there is no formula: sampling the posterior</h2>
<aside class="plain"><p>The tidy addition rule above works only for a few simple models. For anything more realistic, the posterior cannot be written down as a formula. The way out is surprisingly simple: instead of computing the posterior, <b>draw samples from it</b>. An algorithm wanders through the space of possible values, proposing random steps. Steps towards more plausible values are always accepted, steps towards less plausible ones only sometimes. After a while, the places it has visited are a sample from the posterior. This family of methods is called [[MCMC]].</p></aside>
<div data-lab="u12-mcmc"></div>
`,
  work: T`<p><b>An early read on a launch.</b> Six weeks after launch, 9 of 60 new patients in a region were started on the new product: 15 %. Is the launch ahead of plan?</p>
<ul>
<li>Five comparable launches reached between 6 % and 12 % at the same point. Written as a prior, that is roughly a beta distribution with a mean of 9 % and the weight of about 50 patients: Beta(4.5, 45.5). It is deliberately vaguer than the five launches (95 % of it lies between 3 % and 18 %), because this launch may differ from the earlier ones.</li>
<li>Updating with 9 of 60 gives Beta(13.5, 96.5): a posterior mean of 12.3 %, with a 95 % credible interval from about 7 % to 19 %. The probability that the true share is above the planned 10 % is about 75 %: encouraging, not conclusive.</li>
<li>The same logic makes territory comparisons fair. A territory with 3 of 6 patients on the product (50 %) is shrunk strongly towards the national share; one with 150 of 300 is hardly moved. An incentive scheme built on shrunken shares no longer rewards the luck of small numbers.</li>
</ul>
<p>The prior must be written down before the data are seen, and it should be reported together with the result, so that others can judge it.</p>`,
  quiz: [
    { q: "Which statement can a Bayesian analysis make that a classical confidence interval cannot?", options: ["The estimate is 5 %.", "There is a 90 % probability that the true rate lies between 3 % and 8 %.", "The sample size was 40.", "The result is significant."], answer: 1, why: "By treating the unknown rate as uncertain and describing it with a distribution, the Bayesian approach can attach probabilities directly to statements about it. A confidence interval is a statement about the long-run behaviour of a method." },
    { q: "Your prior for a conversion rate is Beta(4, 96). You observe 3 purchases among 40 visitors. What is the posterior?", options: ["Beta(3, 37)", "Beta(7, 133)", "Beta(12, 3840)", "Beta(4, 96), since 40 visitors are too few"], answer: 1, why: "Add the successes to the first number and the failures to the second: 4 + 3 = 7 and 96 + 37 = 133. The posterior mean is 7/140 = 5 %, between the prior mean (4 %) and the observed share (7.5 %)." },
    { q: "Two analysts start from very different priors and then both see the same 100,000 observations. What do you expect?", options: ["Their conclusions stay as different as their priors.", "Their posteriors will be nearly identical.", "The one with the stronger prior is right.", "Bayesian analysis does not work with large samples."], answer: 1, why: "With a lot of data the likelihood overwhelms any reasonable prior. Priors matter when data are scarce." },
    { q: "Hospital A has 2 deaths in 10 operations (20 %), hospital B has 180 in 1,000 (18 %). The average of all hospitals is 15 %. After shrinkage, which estimate moves more?", options: ["B, because it has more data.", "A, because its 20 % rests on only 10 operations.", "Both move equally.", "Neither moves."], answer: 1, why: "Shrinkage is strongest where the data are thinnest. A's estimate is pulled most of the way to 15 %; B's hardly changes. After shrinkage B may well rank as the worse hospital." },
    { q: "What does an MCMC algorithm produce?", options: ["The exact formula of the posterior.", "A large collection of values of the unknown quantities that, taken together, are distributed like the posterior.", "A p-value.", "The prior."], answer: 1, why: "MCMC replaces calculation by simulation. From the collected values you compute whatever you need: averages, intervals, the probability that an effect is positive." }
  ],
  traps: [
    "Reading a confidence interval as if it were a credible interval.",
    "Choosing the prior after seeing the data, or hiding it.",
    "Forgetting that with little data the prior drives the result.",
    "Believing that Bayesian tests are immune to peeking.",
    "Ranking units by raw rates when their sample sizes differ widely.",
    "Trusting MCMC output without checking that the sampler has settled."
  ],
  terms: [
    ["Bayesian statistics", "An approach that describes uncertainty about unknown quantities with probability distributions and updates them with data by Bayes' theorem."],
    ["prior", "The distribution that describes what is believed about an unknown quantity before the new data are taken into account."],
    ["posterior", "The distribution that describes what is believed about an unknown quantity after the data have been taken into account. Proportional to prior times likelihood."],
    ["credible interval", "A range that contains the unknown quantity with a stated probability, according to the posterior."],
    ["conjugate prior", "A prior that, combined with a given kind of data, yields a posterior of the same family, so that updating reduces to simple arithmetic. The beta distribution is conjugate for shares."],
    ["expected loss", "The average amount you lose by a decision, over everything the posterior still considers possible. A decision with a tiny expected loss is safe even if it might be wrong."],
    ["shrinkage", "Pulling an estimate from little data towards an overall average. It trades a little bias for much less scatter and is strongest for the smallest samples."],
    ["MCMC", "Markov chain Monte Carlo: a family of algorithms that draw samples from a posterior distribution by a guided random walk, when the posterior cannot be calculated directly."]
  ],
  nbnote: "Sections 1 to 9 add sequential updating, the Gamma–Poisson model for rates, posterior prediction, and a fair comparison of Bayesian and classical methods.",
  exercises: [
    ["12.1", "Beta–Binomial with an informative prior", "Early read-out of a product launch", "Start-up analytics"],
    ["12.2", "Bayesian A/B test", "Which subject line goes to the full mailing list?", "CRM"],
    ["12.3", "Gamma–Poisson and posterior prediction", "Sizing the on-call team", "IT operations"],
    ["12.4", "Shrinkage", "Which seller deserves the “top-rated” badge?", "Online marketplace"],
    ["12.5", "MCMC", "The Challenger O-ring data (real data)", "Engineering risk"]
  ]
});

SVL.predict("u12-p1", { q: "Subject line A: 184 clicks from 4,000 mails (4.6 %). Subject line B: 221 from 4,000 (5.5 %). A classical test gives p = 0.06, “not significant”. What would you guess is the probability that B really is the better line?", options: ["About 50 %", "About 75 %", "About 97 %", "100 %"], answer: 2, why: "About 97 %. A two-sided p-value of 0.06 and a 97 % probability that B is better describe the same evidence. “Not significant” sounds like “no difference”; “97 % likely to be better” sounds like a clear lead. Same data, very different impression." });

SVL.formula("u12-bayes", {
  title: "Bayes' theorem for an unknown quantity",
  tex: T`\p{post}{P(\theta \mid \text{data})} \;\p{prop}{\propto}\; \p{like}{P(\text{data} \mid \theta)} \times \p{prior}{P(\theta)}`,
  say: "the posterior is proportional to the likelihood times the prior.",
  parts: [
    ["post", T`P(\theta \mid \text{data})`, "the posterior", "How plausible each value of the unknown quantity θ (theta) is, now that the data have been seen."],
    ["prop", T`\propto`, "“is proportional to”", "Equal up to a constant factor. The factor only makes the total probability 1 and does not change the shape."],
    ["like", T`P(\text{data} \mid \theta)`, "the likelihood", "How probable the observed data would be if θ had this value. High for values that fit the data, low for values that do not."],
    ["prior", T`P(\theta)`, "the prior", "How plausible this value of θ was before the data."]
  ],
  example: T`<p>In words, for a conversion rate: a rate of 20 % was not very plausible to begin with (low prior), and 3 sales in 40 visits would be unusual if it were true (low likelihood): very low posterior. A rate of 5 % was plausible beforehand and fits the data well: high posterior.</p>
<p>The lab shows the three curves and lets you see the multiplication happen.</p>`
});
SVL.formula("u12-beta", {
  title: "Updating a share: add what you saw",
  tex: T`\p{prior}{\mathrm{Beta}(a,\, b)} \;\;+\;\; \p{data}{k \text{ successes in } n \text{ trials}} \;\;\longrightarrow\;\; \p{post}{\mathrm{Beta}\big(a + k,\;\; b + n - k\big)}`,
  say: "a Beta prior with settings a and b, combined with k successes in n trials, gives a Beta posterior with a plus k and b plus the number of failures.",
  parts: [
    ["prior", T`\mathrm{Beta}(a, b)`, "the prior", "Read a as “successes I have effectively seen before” and b as “failures”. Their sum, a + b, is the weight of the prior, counted in observations."],
    ["data", T`k \text{ in } n`, "the new data", "k successes and n − k failures."],
    ["post", T`\mathrm{Beta}(a+k,\, b+n-k)`, "the posterior", "The same kind of distribution with the new observations added on. Today's posterior is tomorrow's prior."]
  ],
  example: T`<p>Exercise 12.1: prior Beta(4, 96), the experience of earlier launches: a mean of 4 %, worth 100 visitors. Data: 3 purchases among 40 visitors.</p>
<p>Posterior: Beta(4 + 3, 96 + 37) = Beta(7, 133). Its mean is \(7/140 = 5.0\,\%\), and it puts 95 % of its probability between 2.0 % and 9.2 %.</p>`
});
SVL.formula("u12-mean", {
  title: "The posterior mean is a weighted average",
  tex: T`\p{pm}{\text{posterior mean}} \;=\; \p{w}{w} \cdot \p{obs}{\frac{k}{n}} \;+\; (1 - \p{w}{w}) \cdot \p{pr}{\frac{a}{a+b}} \qquad \text{with} \qquad \p{w}{w} = \frac{\p{n}{n}}{\p{n}{n} + \p{ab}{a + b}}`,
  say: "the posterior mean equals a weight times the observed share, plus one minus that weight times the prior mean. The weight is the number of observations divided by the number of observations plus the weight of the prior.",
  parts: [
    ["pm", T`\text{posterior mean}`, "the updated best guess", "Always lies between the observed share and the prior mean."],
    ["obs", T`\frac{k}{n}`, "the observed share", "What the data alone say."],
    ["pr", T`\frac{a}{a+b}`, "the prior mean", "What you expected beforehand."],
    ["w", "w", "the weight of the data", "Between 0 and 1. It grows with the amount of data."],
    ["n", "n", "the number of new observations", "More data, more weight on the data."],
    ["ab", "a + b", "the weight of the prior", "How many observations the prior is “worth”."]
  ],
  example: T`<p>Launch example: \(n = 40\), prior weight \(a + b = 100\), so \(w = 40/140 = 0.29\). Posterior mean \(= 0.29 \times 7.5\,\% + 0.71 \times 4\,\% = 5.0\,\%\).</p>
<p>After 4,000 visitors the weight of the data would be \(4{,}000/4{,}100 = 0.98\), and the prior would hardly matter.</p>`,
  why: T`<p>This is shrinkage in one line: the estimate is pulled from the observed share towards the prior mean, and the pull is strong exactly when n is small.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u12-update", {
  title: "Prior times likelihood", simulated: false,
  lead: T`The product launch of exercise 12.1. Grey: what was believed before. Orange: what the data alone say. Blue: the result of combining them.`,
  controls: [R("pm", "Prior: expected conversion rate", 0.01, 0.5, 0.005, 0.04, { fmt: v => pct(v, 1) }), R("pw", "Prior: how many visitors it is worth", 0, 400, 5, 100), R("n", "Data: visitors", 0, 600, 1, 40), R("k", "Data: purchases", 0, 40, 1, 3), B("buy", "One more visitor: buys"), B("nobuy", "One more visitor: leaves")],
  plots: [{ id: "main", height: 300, label: "Prior, likelihood and posterior densities of a conversion rate" }],
  stats: [["obs", "Observed share"], ["pm", "Posterior mean"], ["ci", "95 % credible interval"], ["w", "Weight of the data"], ["p5", "Probability the rate is above 5 %"]],
  on: { n(L) { L.ctl.k.range(0, Math.max(1, L.s.n)); } },
  actions: { buy(L) { if (L.s.n < 600) { L.ctl.n.set(L.s.n + 1); L.ctl.k.range(0, L.s.n); L.ctl.k.set(L.s.k + 1); } }, nobuy(L) { if (L.s.n < 600) { L.ctl.n.set(L.s.n + 1); L.ctl.k.range(0, L.s.n); } } },
  draw(L) {
    const { pm, pw, n } = L.s, k = Math.min(L.s.k, n), a = Math.max(pm * pw, 0) + (pw === 0 ? 1 : 0), b = Math.max((1 - pm) * pw, 0) + (pw === 0 ? 1 : 0), a1 = a + k, b1 = b + n - k, P = L.P.main;
    const hi = Math.min(1, Math.max(0.2, D.beta.q(0.999, a1, b1) * 1.3, n ? (k / n) * 1.8 : 0, pm * 2.2)), xs = S.linspace(0.0005, hi, 400);
    const fp = xs.map(x => D.beta.pdf(x, a, b)), fl = n ? xs.map(x => D.beta.pdf(x, k + 1, n - k + 1)) : null, fq = xs.map(x => D.beta.pdf(x, a1, b1)), top = Math.max(...fq, ...(fl || [0]), ...fp) * 1.12;
    P.begin([0, hi], [0, top], { yaxis: false, grid: false, xlabel: "conversion rate", xfmt: v => pct(v, hi < 0.25 ? 1 : 0) });
    P.area(xs, fq, { color: "blue", alpha: 0.18 }); P.line(xs, fp, { color: "ink2", dash: [5, 4], width: 1.8 }); if (fl) P.line(xs, fl, { color: "orange", width: 1.8 }); P.line(xs, fq, { color: "blue", width: 2.6 });
    const c0 = D.beta.q(0.025, a1, b1), c1 = D.beta.q(0.975, a1, b1), mean = a1 / (a1 + b1);
    P.hbar(top * 0.04, c0, c1, { color: "blue", width: 3, mid: mean, r: 5 });
    P.legend([{ label: "prior: belief before the data", color: "ink2", kind: "dash" }, { label: "likelihood: what the data alone say", color: "orange" }, { label: "posterior: belief after the data", color: "blue" }]);
    P.hover(h => ({ x: h.x, title: "rate " + pct(h.x, 1), rows: [["probability the rate is below this", pct(D.beta.cdf(h.x, a1, b1), 1), "blue"], ["above this", pct(D.beta.sf(h.x, a1, b1), 1)]] }));
    const w = n / ((n + a + b) || 1);                                 // a + b is what the prior is worth: the slider value, or 2 for the flat prior
    L.set("obs", n ? pct(k / n) + " (" + k + " of " + n + ")" : "no data"); L.set("pm", pct(mean)); L.set("ci", pct(c0) + " to " + pct(c1)); L.set("w", pct(w, 0)); L.set("p5", pct(D.beta.sf(0.05, a1, b1), 0));
    L.say(n === 0 ? "No data yet: the posterior is the prior." : pw === 0 ? `A prior worth 0 visitors is replaced by the flat prior, under which every rate is equally plausible. It still counts like two visitors (one who bought, one who left), so the posterior mean, ${pct(mean, 1)}, differs slightly from the observed ${pct(k / n, 1)}, and the blue curve coincides with the orange one. The rate lies between ${pct(c0, 1)} and ${pct(c1, 1)} with 95 % probability.` : `The data say ${pct(k / n, 1)}, the prior said ${pct(pm, 1)}. The posterior mean, ${pct(mean, 1)}, lies between them: ${pct(w, 0)} of the way from the prior towards the data, because the data are ${n} visitors and the prior is worth ${pw}. The rate lies between ${pct(c0, 1)} and ${pct(c1, 1)} with 95 % probability.`);
  },
  read: T`<p>Across: possible values of the true conversion rate. Height: how plausible each value is. The blue curve lies “in between” the dashed prior and the orange likelihood, and is usually narrower than both. (When data and prior clash badly it can end up wider than the prior.) The bar at the bottom is the 95 % credible interval with the posterior mean.</p>`,
  tryit: ["Default: 3 of 40, against a prior worth 100 visitors at 4 %. Where does the blue curve sit?", "Press “One more visitor: buys” ten times. Watch the blue curve move with every sale.", "Raise the visitors to 600 and the purchases to 45 (the same 7.5 %). What has happened to the influence of the prior?", "Set the prior weight to 0. What is the posterior now?"],
  shows: T`<p>The posterior is a compromise between prior and data, weighted by how much information each carries. Every new observation shifts and sharpens it a little; with enough data the prior becomes irrelevant.</p>`
});

SVL.lab("u12-ab", {
  title: "How likely is B better, and what if we are wrong?",
  lead: T`Two subject lines, 4,000 recipients each (exercise 12.2). The upper chart shows what we now believe about each click rate, the lower one what we believe about their difference.`,
  controls: [R("ka", "Clicks on A", 5, 300, 1, 184, { sim: true }), R("kb", "Clicks on B", 5, 300, 1, 221, { sim: true }), R("ln", "Recipients per line", 2.6, 4.6, 0.02, 3.6, { sim: true, fmt: v => fmt(Math.round(Math.pow(10, v) / 10) * 10, 0) })],
  plots: [{ id: "post", height: 210, title: "Belief about each click rate" }, { id: "diff", height: 220, title: "Belief about the difference B − A" }],
  stats: [["pb", "Probability that B is better"], ["lift", "Expected difference"], ["ci", "95 % credible interval"], ["lb", "Expected loss if we choose B"], ["la", "Expected loss if we choose A"]],
  sim(L) { const n = Math.round(Math.pow(10, L.s.ln) / 10) * 10, ka = Math.min(L.s.ka, n), kb = Math.min(L.s.kb, n), r = S.rng(4242); L.n = n; L.d = S.range(20000, () => r.beta(1 + kb, 1 + n - kb) - r.beta(1 + ka, 1 + n - ka)); },
  draw(L) {
    const n = L.n, ka = Math.min(L.s.ka, n), kb = Math.min(L.s.kb, n), A = L.P.post, Q = L.P.diff, lo = Math.max(0, Math.min(ka, kb) / n - 5 * Math.sqrt(0.06 / n)), hi = Math.max(ka, kb) / n + 5 * Math.sqrt(0.06 / n), xs = S.linspace(lo, hi, 300);
    const fa = xs.map(x => D.beta.pdf(x, 1 + ka, 1 + n - ka)), fb = xs.map(x => D.beta.pdf(x, 1 + kb, 1 + n - kb));
    A.begin([lo, hi], [0, Math.max(...fa, ...fb) * 1.12], { yaxis: false, grid: false, xlabel: "click rate", xfmt: v => pct(v, 1) });
    A.area(xs, fa, { color: "blue", alpha: 0.15 }).area(xs, fb, { color: "orange", alpha: 0.15 }).line(xs, fa, { color: "blue" }).line(xs, fb, { color: "orange" });
    A.legend([{ label: "A: " + ka + " of " + fmt(n, 0), color: "blue" }, { label: "B: " + kb + " of " + fmt(n, 0), color: "orange" }]);
    const d = L.d, sd = S.sd(d), m = S.mean(d), w = Math.max(Math.abs(m) + 4 * sd, 0.004), h = S.hist(d, -w, w, 60), mids = S.range(60, i => (h.edges[i] + h.edges[i + 1]) / 2);
    Q.begin([-w, w], [0, Math.max(...h.counts) * 1.15], { yaxis: false, grid: false, xlabel: "difference in click rate, B minus A (percentage points)", xfmt: v => fmt(100 * v, 1) });
    Q.bars(mids, h.counts, { w: h.width, color: mids.map(v => (v > 0 ? "orange" : "blue")), radius: 2 }).vline(0, { dash: false, color: "ink", label: "no difference" });
    Q.legend([{ label: "B is better", color: "orange", kind: "rect" }, { label: "A is better", color: "blue", kind: "rect" }]);
    const pb = d.filter(v => v > 0).length / d.length, lb = S.mean(d.map(v => Math.max(-v, 0))), la = S.mean(d.map(v => Math.max(v, 0))), s = S.sorted(d);
    L.set("pb", pct(pb)); L.set("lift", (m >= 0 ? "+" : "−") + fmt(Math.abs(m) * 100, 2) + " points"); L.set("ci", fmt(100 * S.quantileSorted(s, 0.025), 2) + " to " + fmt(100 * S.quantileSorted(s, 0.975), 2)); L.set("lb", fmt(100 * lb, 3) + " points"); L.set("la", fmt(100 * la, 3) + " points");
    const pz = S.propZ(kb, n, ka, n).p;
    L.say(`B is the better line with probability <b>${pct(pb, 0)}</b>. The expected loss counts how much click rate a choice gives away on average, with zero in the cases where it was right: ${fmt(100 * lb, 3)} percentage points for sending B to everyone, ${fmt(100 * la, 3)} points for staying with A. ` + (lb < 0.0005 && la < 0.0005 ? "With a tolerance of 0.05 points, as in the exercise, either choice is safe" : lb < 0.0005 ? "With a tolerance of 0.05 points, as in the exercise, switching to B is the clear decision" : la < 0.0005 ? "With a tolerance of 0.05 points, as in the exercise, staying with A is the clear decision" : "With a tolerance of 0.05 points, the evidence is not yet strong enough to decide") + `. For comparison, a classical test of the same data gives ${SVL.peq(pz)}.`);
  },
  read: T`<p>Top: two curves, one per subject line, showing which click rates are still plausible. Bottom: 20,000 draws of “rate of B minus rate of A”. The orange share of that pile is the probability that B is better.</p>`,
  tryit: ["Default numbers: how sure can you be that B is better, and how much would you lose if not?", "Set the clicks to 190 and 200. The probability that B is better is still above 50 %. Is switching a safe decision? Look at both expected losses.", "Shrink the mailing to 500 per line while keeping the click counts in proportion. What happens to the two curves?"],
  shows: T`<p>The posterior delivers quantities a decision can use directly: the chance of being right, and the cost of being wrong. A choice can be sound even when the classical test is “not significant”, if the expected loss of that choice is negligible.</p>`
});

SVL.lab("u12-shrink", {
  title: "Who deserves the badge?",
  lead: T`Fourteen sellers on a marketplace, from 4 to 2,000 reviews (exercise 12.4). Sellers on this marketplace typically score around 90 %. Each row shows a seller's raw share of positive reviews and the estimate after shrinkage.`,
  controls: [R("w", "Weight of “a typical seller scores 90 %”, in reviews", 0, 200, 5, 40), B("again", "Other sellers", { again: true })],
  plots: [{ id: "main", height: 400, label: "Raw and shrunken share of positive reviews for fourteen sellers" }],
  stats: [["top1", "Top seller by raw share"], ["top2", "Top seller after shrinkage"], ["e1", "Average error of raw shares"], ["e2", "Average error after shrinkage"]],
  sim(L) { const r = L.rng, ns = [4, 5, 8, 12, 20, 30, 50, 80, 120, 200, 350, 600, 1000, 2000]; L.data = r.shuffle(ns.slice()).map((n, i) => { const p = S.clamp(r.beta(36, 4), 0.6, 0.995), k = r.binom(n, p); return { n, p, k, name: "Seller " + "ABCDEFGHIJKLMN"[i] }; }).sort((a, b) => a.n - b.n); },
  draw(L) {
    const d = L.data, w = L.s.w, P = L.P.main, m = d.length, raw = d.map(s => s.k / s.n), shr = d.map(s => (s.k + 0.9 * w) / (s.n + w));
    P.begin([0.5, 1.03], [-0.6, m - 0.4], { yaxis: false, grid: false, xgrid: true, xlabel: "share of positive reviews", xfmt: v => pct(v, 0), ml: 150 });
    P.vline(0.9, { color: "ink2", label: "typical seller: 90 %" });
    d.forEach((s, i) => { const y = m - 1 - i; P.textPx(8, P.Y(y), s.name + " · " + fmt(s.n, 0) + " reviews", { base: "middle", color: "ink", size: 12 }); P.seg(Math.max(raw[i], 0.5), y, shr[i], y, { color: "mute", width: 2.5 }); });
    P.dots(raw.map(v => Math.max(v, 0.505)), d.map((_, i) => m - 1 - i), { color: "blue", r: 5.5, hollow: true }).dots(shr, d.map((_, i) => m - 1 - i), { color: "blue", r: 5.5 }).dots(d.map(s => s.p), d.map((_, i) => m - 1 - i), { color: "orange", shape: "diamond", r: 4 });
    P.legend([{ label: "raw share", color: "blue", kind: "ring" }, { label: "after shrinkage (filled)", color: "blue", kind: "dot" }, { label: "the seller's true quality (known only in a simulation)", color: "orange", kind: "diamond" }]);
    const best = a => d[a.indexOf(Math.max(...a))], err = a => S.mean(a.map((v, i) => Math.abs(v - d[i].p)));
    L.set("top1", best(raw).name + " (" + best(raw).n + " reviews)"); L.set("top2", best(shr).name + " (" + fmt(best(shr).n, 0) + " reviews)"); L.set("e1", fmt(100 * err(raw), 1) + " points"); L.set("e2", fmt(100 * err(shr), 1) + " points");
    L.say(w === 0 ? "No shrinkage: the estimate is the raw share. Sellers with a handful of reviews tend to occupy both the top and the bottom of the ranking, because small samples produce extreme shares by chance." : `Sellers with few reviews are pulled most towards 90 %; sellers with thousands hardly move. The shrunken estimates miss the true quality by ${fmt(100 * err(shr), 1)} points on average, the raw shares by ${fmt(100 * err(raw), 1)}. The raw ranking is led by ${best(raw).name} with ${best(raw).n} reviews; after shrinkage by ${best(shr).name} with ${fmt(best(shr).n, 0)}.`);
  },
  read: T`<p>One row per seller, sorted by number of reviews. Hollow circle: the raw share of positive reviews. Filled circle: the estimate after shrinkage. The grey line between them is the pull towards the typical 90 %. The diamond is the seller's true quality.</p>`,
  tryit: ["Set the weight to 0. Which sellers are at the extremes of the raw ranking?", "Raise the weight to 40. Which rows have long grey lines, which short ones?", "Compare the two average errors as you increase the weight further. Is there such a thing as too much shrinkage?"],
  shows: T`<p>Estimates from small samples are extreme mostly by chance. Pulling them towards the overall average makes each one slightly biased and the whole set clearly more accurate. The right amount of pull is the weight of the prior.</p>`
});

SVL.lab("u12-mcmc", {
  title: "A random walk that maps the posterior", simulated: "real",
  lead: T`The 23 space-shuttle flights before the Challenger disaster: launch temperature, and whether the O-ring seals were damaged (exercise 12.5). A logistic model has two unknowns: the risk level at 70 °F and how strongly cold raises it. The sampler explores which pairs of values fit the data.`,
  controls: [R("step", "Size of the proposed steps", 0.02, 4, 0.02, 0.6), B("run", "Run 500 steps", { primary: true }), B("fast", "Run 5,000 steps at once"), B("reset", "Start over")],
  plots: [{ id: "space", height: 300, title: "Where the sampler has been" }, { id: "trace", height: 300, title: "The temperature effect, step by step" }],
  cols: 2,
  stats: [["n", "Steps taken"], ["acc", "Proposals accepted"], ["b", "Effect of 10 °F colder on the odds of damage"], ["p31", "Probability of damage at 31 °F"], ["p70", "Probability of damage at 70 °F"]],
  init(L) { const Dt = SVL.data.challenger; L.x = Dt.temp.map(t => (t - 70) / 10); L.y = Dt.damage; L.lp = (a, b) => { let s = -(a * a + b * b) / 200; for (let i = 0; i < L.x.length; i++) { const e = a + b * L.x[i]; s += L.y[i] * e - Math.log(1 + Math.exp(e)); } return s; }; L.def.actions.reset(L); },
  stepOnce(L) { const r = L.rng, c = L.chain[L.chain.length - 1], a = c[0] + r.norm(0, L.s.step), b = c[1] + r.norm(0, L.s.step), lp = L.lp(a, b); if (Math.log(r.u()) < lp - c[2]) { L.chain.push([a, b, lp]); L.acc++; } else L.chain.push(c); },
  actions: {
    reset(L) { L.stop(); L.chain = [[0.5, 0.5, L.lp(0.5, 0.5)]]; L.acc = 0; },
    fast(L) { L.stop(); for (let i = 0; i < 5000; i++) L.def.stepOnce(L); },
    run(L) { let k = 0; L.loop(() => { for (let i = 0; i < 20; i++) L.def.stepOnce(L); return ++k < 25; }, 50, 25); }
  },
  draw(L) {
    const ch = L.chain, n = ch.length - 1, A = L.P.space, Tr = L.P.trace, burn = Math.min(200, Math.floor(n / 4)), use = ch.slice(burn);
    A.begin([-4, 1.5], [-7.5, 1.5], { xlabel: "risk level at 70 °F (log-odds of damage)", ylabel: "effect of temperature (per 10 °F warmer)", xgrid: true });
    const show = ch.length > 3000 ? ch.filter((_, i) => i % Math.ceil(ch.length / 3000) === 0) : ch;
    A.dots(show.map(c => c[0]), show.map(c => c[1]), { color: "blue", r: 2, alpha: 0.3, ring: false });
    const path = ch.slice(0, Math.min(ch.length, 120)); A.line(path.map(c => c[0]), path.map(c => c[1]), { color: "orange", width: 1.3 }).dots([ch[0][0]], [ch[0][1]], { color: "orange", shape: "square", r: 5 }).dots([-1.21], [-2.32], { color: "ink", shape: "diamond", r: 6 });
    A.legend([{ label: "values visited", color: "blue", kind: "dot" }, { label: "start and first 120 steps", color: "orange" }, { label: "best-fitting single pair", color: "ink", kind: "diamond" }]);
    Tr.begin([0, Math.max(500, n)], [-7.5, 1.5], { xlabel: "step number", ylabel: "effect of temperature" });
    const stride = Math.max(1, Math.floor(ch.length / 1500)), ti = S.range(Math.ceil(ch.length / stride), i => i * stride); Tr.line(ti, ti.map(i => ch[i][1]), { color: "blue", width: 1.2 });
    const bs = use.map(c => c[1]), p31 = use.map(c => S.expit(c[0] + c[1] * (31 - 70) / 10)), p70 = use.map(c => S.expit(c[0])), acc = n ? L.acc / n : 0;
    L.set("n", fmt(n, 0)); L.set("acc", n ? pct(acc, 0) : "–"); L.set("b", n > 300 ? "× " + fmt(Math.exp(-S.mean(bs)), 1) : "–"); L.set("p31", n > 300 ? pct(S.mean(p31), 1) + " (95 %: " + pct(S.quantile(p31, 0.025), 0) + " to " + pct(S.quantile(p31, 0.975), 0) + ")" : "–"); L.set("p70", n > 300 ? pct(S.mean(p70), 0) : "–");
    L.say(n === 0 ? "The sampler starts at the orange square, a poor guess. Press “Run 500 steps”." : n < 300 ? "The sampler is still finding its way from the starting point to the region that fits the data. These early steps are discarded." : (acc < 0.1 ? `Only ${pct(acc, 0)} of the proposals are accepted: the steps are so large that most land in implausible regions and are rejected. The trace on the right shows long flat stretches where the sampler is stuck. ` : acc > 0.7 ? `${pct(acc, 0)} of the proposals are accepted, because the steps are tiny. The sampler creeps: the trace on the right drifts slowly instead of jumping around, and it needs very many steps to cover the cloud. ` : `${pct(acc, 0)} of the proposals are accepted, a healthy rate. The trace on the right looks like a fuzzy caterpillar with no drift: the sampler has settled. `) + `The cloud says: each 10 °F drop in temperature multiplies the odds of damage by about ${fmt(Math.exp(-S.mean(bs)), 0)}. At the 31 °F of the Challenger launch, the probability of O-ring damage is ${pct(S.mean(p31), 1)}, and almost all combinations of values that the data leave plausible (97.5 % of them) put it above ${pct(S.quantile(p31, 0.025), 0)}.`);
  },
  read: T`<p>Left: each dot is a pair of values the sampler has visited; dense regions are the plausible ones. The orange line traces the first steps away from the start. Right: the value of the temperature effect at every step; a settled sampler gives a band without drift.</p>`,
  tryit: ["Run 500 steps with the default step size and watch the sampler find the cloud.", "Start over with a step size of 0.03, then with 4. Compare the acceptance rate and the look of the trace.", "The coldest previous launch was at 53 °F. How certain is the prediction for 31 °F? Look at the interval."],
  shows: T`<p>MCMC replaces a calculation that cannot be done by a simulation that can. The collection of visited values is the posterior: from it you read off any quantity, with its uncertainty. The algorithm needs tuning and checking, which is why its trace plots are always inspected.</p>`
});
})();
