/* Unit 14 — Survival analysis (notebook 14_survival_analysis.ipynb, new in the pull request) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;

/* helpers shared by the labs of this unit */
const kmXY = km => ({ xs: [0].concat(km.steps.map(s => s.t)), ys: [1].concat(km.steps.map(s => s.s)) });
const drawKM = (P, km, color, to, o) => { const c = kmXY(km); P.step(c.xs, c.ys, Object.assign({ color, width: 2.3, to }, o)); km.cens.forEach(z => P.seg(z.t, z.s - 0.022, z.t, z.s + 0.022, { color, width: 1.4 })); };
const rmst = (km, tau) => { let a = 0, t0 = 0, s0 = 1; for (const st of km.steps) { if (st.t >= tau) break; a += s0 * (st.t - t0); t0 = st.t; s0 = st.s; } return a + s0 * (tau - t0); };
const medPair = (a, b) => { const m = v => (Number.isNaN(v) ? "not reached" : fmt(v, 1)); return m(a) + " / " + m(b) + (Number.isNaN(a) && Number.isNaN(b) ? "" : " months"); };

SVL.unit({
  n: 14, part: 5, title: "Time until something happens", short: "Survival analysis", nb: "14_survival_analysis",
  ask: "How long does it take until an event occurs, when for many we have not seen it yet?",
  time: [55, 180, 300],
  goals: [
    "explain what censoring is and why ignoring it gives wrong answers",
    "build a Kaplan–Meier curve by hand and read it: median, share at a time point, numbers at risk",
    "compare two groups with the log-rank test",
    "explain hazard and hazard ratio in plain words, and read a Cox regression",
    "say why the number of events, not of patients, determines the precision",
    "recognise when a single hazard ratio misleads, and use the restricted mean instead"
  ],
  html: T`
<h2>The idea: unfinished stories</h2>
<aside class="plain"><p>How long do customers stay? How long does a machine part last? How long do patients remain free of relapse? The measurement is always a duration, and the difficulty is always the same: on the day you analyse the data, many of the stories are not finished. Some customers are still customers. You know that they have stayed at least 14 months; you do not know how much longer they will stay.</p>
<p>Throwing those customers away, or pretending they left today, both give wrong answers. [[Survival analysis]] is the set of methods that use exactly what is known about each one: “at least this long”.</p></aside>
<p>The name comes from medicine, where the event was death. The methods work for any event that happens at most once: a cancellation, a failure, a relapse, a first purchase, the end of a therapy.</p>

<h2>Censoring: “at least this long”</h2>
<p>An observation is [[censoring|censored]] when the event has not been seen by the time observation ends: because the study was analysed, or because the person was lost from view. A censored observation is not a missing value. It carries real information.</p>
<div data-predict="u14-p1"></div>
<div data-lab="u14-censor"></div>
<aside class="trap"><p>The methods assume that censoring tells you nothing about what would have happened next: those who leave observation are, at that moment, like those who stay. If patients drop out of a study because they are getting worse, the assumption fails and the curve is too optimistic.</p></aside>

<h2>The Kaplan–Meier curve</h2>
<aside class="plain"><p>To survive three weeks you must survive the first week, then the second, then the third. The [[Kaplan–Meier estimator]] estimates each of these steps separately, using everybody who was still under observation at that step, and multiplies the results. A person observed for only two weeks helps to estimate the first two steps and is left out of the third. Nothing is thrown away and nothing is invented.</p></aside>
<div data-formula="u14-km"></div>
<div data-lab="u14-km"></div>
<p>The result is a [[survival curve]]: for every point in time, the estimated share for whom the event has not yet happened. Three things are read off it: the share at a given time (“75 % are still in remission after 10 weeks”), the [[median survival time]] (the time at which the curve crosses 50 %), and, from the table below a published curve, how many are still [[risk set|at risk]].</p>
<aside class="trap"><p>The right-hand end of a survival curve rests on very few people. When 3 are left, one event makes the curve fall by a third. Always look at the numbers at risk and do not interpret the tail.</p></aside>

<h2>Comparing two groups</h2>
<aside class="plain"><p>Two curves always differ a little. Is the difference more than chance? The [[log-rank test]] goes through the event times one by one and asks, at each: given how many people of each group were still at risk, how many of the events would each group be expected to have, if group made no difference? Then it compares what was expected with what was observed, summed over all event times.</p></aside>
<div data-formula="u14-logrank"></div>
<p>The test says whether there is a difference. To say how large it is, we need one more idea.</p>
<aside class="plain"><p>The [[hazard]] is the rate at which the event strikes among those it has not struck yet. If 200 patients are event-free at the start of a month and 6 have the event during it, the hazard is about 3 % per month. The [[hazard ratio]] compares two groups: a hazard ratio of 0.5 means that, at any moment, those still event-free in the first group have the event at half the rate of those in the second.</p></aside>
<div data-formula="u14-hr"></div>
<div data-lab="u14-compare"></div>
<aside class="key"><p>Information comes from events. A study with 2,000 people and 40 events knows less about the hazard ratio than one with 300 people and 200 events. This is why such studies are planned around a target number of events, and why an analysis done too early is so uncertain.</p></aside>
<div data-formula="u14-events"></div>

<h2>Several influences at once: Cox regression</h2>
<aside class="plain"><p>Week 10 extended the regression line to several explanatory variables. [[Cox regression]] does the same for durations. Each variable gets a hazard ratio that says by what factor it multiplies the event rate, with the other variables held constant. The model makes no assumption about how the event rate itself changes over time, only that the factor between groups stays the same. That is the assumption of [[proportional hazards]].</p></aside>
<div data-formula="u14-cox"></div>

<h2>When one number is not enough</h2>
<aside class="plain"><p>A hazard ratio is a single number for the whole period. That is a good summary only if the benefit is roughly constant over time. Some treatments take months to act; with others, the benefit fades. Then the curves tell a story that one number cannot: it averages a period of no effect with a period of strong effect, and describes neither.</p>
<p>An alternative that needs no such assumption is the [[restricted mean survival time]]: the average event-free time within a fixed horizon, for example within the first three years. It is the area under the survival curve, and the difference between two groups is the area between their curves: “on average 3.1 more months without relapse within three years”.</p></aside>
<div data-formula="u14-rmst"></div>
<div data-lab="u14-ph"></div>
`,
  work: T`<p><b>From persistence to patient numbers.</b> How long patients stay on a therapy is a survival question: the “event” is stopping, and everybody still on therapy at the data cut-off is censored. The resulting Kaplan–Meier curve is called a [[persistence]] curve, and it is the engine of every patient-based forecast.</p>
<ul>
<li><b>Patients on therapy = new starts × average time on therapy.</b> The average time is the area under the persistence curve, the restricted mean of this unit. The median is not enough: two products with the same median can differ by a factor of almost two in patients on therapy, as the lab below shows.</li>
<li><b>Recently launched products are mostly censored.</b> Twelve months after launch nobody can have been treated for more than twelve months. Estimating “average duration” from the patients who have already stopped picks out the short stayers and badly underestimates persistence.</li>
<li><b>Define the event before looking.</b> In dispensing data, “stopped” usually means “no further pack within a set number of days after the last one ran out”. A 30-day rule and a 90-day rule give visibly different curves from the same data.</li>
<li><b>Comparisons are not randomised.</b> Patients on product A may be older or more severely ill than those on product B. A Cox regression adjusts for what was recorded; week 15 explains what that can and cannot achieve.</li>
</ul>
<div data-lab="u14-stock"></div>`,
  quiz: [
    { q: "A patient is alive and well when the study is analysed, 30 months after she entered it. How does she enter a Kaplan–Meier analysis?", options: ["She is left out, because her survival time is unknown.", "As a death at 30 months.", "As “survived at least 30 months”: she counts among those at risk for 30 months and then leaves the calculation.", "With the average survival time of the other patients."], answer: 2, why: "Censoring keeps exactly the information there is. Leaving her out would discard a long survivor; counting her as a death would invent an event. Both make the curve too pessimistic." },
    { q: "A published curve falls from 40 % to 20 % at month 58. The table below it shows 2 patients at risk at that point. How should this be read?", options: ["Survival halves at month 58.", "Hardly at all: one event among two patients produced the drop, and the uncertainty there is enormous.", "The treatment stops working after 58 months.", "The curve is wrong."], answer: 1, why: "Each step is “events divided by number at risk”. With 2 at risk, a single event multiplies the curve by one half. The tail of a survival curve should not be interpreted." },
    { q: "A trial reports a hazard ratio of 0.75 for death. Which reading is correct?", options: ["25 % fewer patients die.", "Patients live 25 % longer.", "At any time, patients on the new treatment who are still alive die at a rate about 25 % lower.", "75 % of patients survive."], answer: 2, why: "A hazard ratio compares rates among those still at risk. How that translates into survival shares or months gained depends on the baseline curve; with a long enough follow-up, everybody dies in both groups." },
    { q: "Two trials of the same treatment. Trial A: 2,000 patients, 60 deaths. Trial B: 500 patients, 240 deaths. Which estimates the hazard ratio more precisely?", options: ["A, because it has four times as many patients.", "B, because it has four times as many events.", "Both the same.", "It cannot be said."], answer: 1, why: "The precision of a hazard ratio depends almost entirely on the number of events. Patients who have not had the event yet contribute little." },
    { q: "Two survival curves lie on top of each other for six months and then separate clearly. The reported hazard ratio is 0.80. What follows?", options: ["The treatment reduces the event rate by 20 % at all times.", "The single hazard ratio averages a period with no effect and a period with a strong effect; the curves, or the restricted mean, describe the result better.", "The treatment does not work.", "The analysis must be wrong."], answer: 1, why: "The hazard ratio assumes a constant factor over time. With a delayed effect the factor is 1 early and well below 0.8 later. Report the curves and a summary that does not need the assumption." }
  ],
  traps: [
    "Dropping censored observations, or counting them as events.",
    "Averaging the durations of those who already had the event.",
    "Interpreting the tail of a curve where few are still at risk.",
    "Reading a hazard ratio of 0.7 as “30 % fewer events” or “30 % longer survival”.",
    "Judging the size of a study by its patients instead of its events.",
    "Quoting one hazard ratio when the curves cross or separate late.",
    "Forgetting that censoring must be unrelated to the outcome."
  ],
  terms: [
    ["survival analysis", "Methods for analysing the time until an event occurs, when for some of those observed the event has not yet occurred."],
    ["censoring", "An observation is censored when it ends before the event has occurred. What is known is only that the time to the event is at least as long as the time observed."],
    ["survival curve", "For each point in time, the share for whom the event has not yet occurred. It starts at 100 % and can only fall."],
    ["Kaplan–Meier estimator", "The standard way to estimate a survival curve from censored data: at each event time, multiply by the share of those still at risk who got through it."],
    ["risk set", "Those who, just before a given time, have neither had the event nor been censored. They are “at risk”: the event could still be observed for them."],
    ["median survival time", "The time by which half have had the event: where the survival curve crosses 50 %. It is not reached if the curve stays above 50 %."],
    ["hazard", "The rate at which the event occurs at a given moment among those who have not had it yet, for example 3 % per month."],
    ["hazard ratio", "The hazard in one group divided by the hazard in another. Below 1: the event strikes at a lower rate in the first group."],
    ["log-rank test", "A test of whether two or more survival curves differ, comparing observed and expected numbers of events at every event time."],
    ["Cox regression", "A regression model for durations. Each explanatory variable gets a hazard ratio; the underlying course of the hazard over time is left unspecified."],
    ["proportional hazards", "The assumption that the hazard ratio between groups is the same at all times."],
    ["restricted mean survival time", "The average event-free time within a fixed horizon, equal to the area under the survival curve up to that horizon. Abbreviated RMST."],
    ["persistence", "How long patients stay on a therapy. The persistence curve is the survival curve for the event “stopped the therapy”."]
  ],
  nbnote: "It builds the Kaplan–Meier estimator from scratch, checks it against statsmodels, and adds confidence bands, the log-rank test, Cox regression with several variables and a check of proportional hazards.",
  exercises: [
    ["14.1", "Kaplan–Meier estimator", "How long do subscribers stay?", "Streaming service"],
    ["14.2", "Log-rank test", "Do the new bearings last longer?", "Reliability engineering"],
    ["14.3", "Kaplan–Meier, log-rank and hazard ratio", "The 6-MP leukaemia trial (real data)", "Clinical trial"],
    ["14.4", "Cox regression", "Age and survival after a heart transplant (real data)", "Transplant medicine"],
    ["14.5", "Non-proportional hazards and restricted mean", "A treatment whose benefit arrives late", "Oncology trial"]
  ]
});

SVL.predict("u14-p1", { q: "A streaming service looks at its first 1,000 subscribers. 400 have cancelled, after 5 months on average. The other 600 are still subscribed. What is the typical length of a subscription?", options: ["About 5 months: the average of those who cancelled.", "Clearly more than 5 months.", "Less than 5 months.", "The data say nothing about it."], answer: 1, why: "Clearly more. The 400 who cancelled are, by construction, the short stayers. The 600 still subscribed have already stayed a while and will stay longer. More than half have not cancelled at all, so even the median is not reached yet. The lab shows how large the error can be." });

SVL.formula("u14-km", {
  title: "The Kaplan–Meier estimator",
  tex: T`\p{S}{\hat{S}(t)} \;=\; \p{prod}{\prod_{t_i \,\le\, t}} \left( 1 - \frac{\p{d}{d_i}}{\p{n}{n_i}} \right)`,
  say: "the estimated share still event-free at time t equals the product, over all event times up to t, of one minus the number of events at that time divided by the number at risk just before it.",
  parts: [
    ["S", T`\hat{S}(t)`, "estimated survival at time t", "The share for whom the event has not happened by time t. The hat marks an estimate."],
    ["prod", T`\prod_{t_i \le t}`, "“multiply together”", "The capital Greek letter pi is to multiplication what Σ is to addition: multiply one bracket for every time at which an event occurred, up to time t."],
    ["d", "d_i", "events at the i-th event time", "How many had the event at that moment."],
    ["n", "n_i", "number at risk just before", "How many were still under observation and event-free. Those censored earlier are no longer counted."]
  ],
  example: T`<p>The 6-MP group of the leukaemia trial, 21 children.</p>
<ul>
<li>Week 6: 21 at risk, 3 relapses. Share getting through: \(18/21 = 0.857\). Curve: 85.7 %.</li>
<li>Week 7: one child was censored at week 6, so 17 are at risk; 1 relapse. Share: \(16/17 = 0.941\). Curve: \(0.857 \times 0.941 = 80.7\,\%\).</li>
<li>Week 10: 15 at risk, 1 relapse. Curve: \(0.807 \times 14/15 = 75.3\,\%\).</li>
</ul>
<p>The lab below continues to the end.</p>`,
  why: T`<p>Each bracket is the share that got through one event time, among those who were there to be counted. Censored people contribute to every bracket up to the moment they leave, and to none afterwards.</p>`
});
SVL.formula("u14-logrank", {
  title: "The log-rank test: observed against expected",
  tex: T`\p{E}{E_1} \;=\; \sum_i \p{d}{d_i} \times \frac{\p{n1}{n_{1i}}}{\p{n}{n_i}} \qquad\qquad \p{chi}{\chi^2} \;=\; \frac{\big(\p{O}{O_1} - \p{E}{E_1}\big)^2}{\p{V}{V}}`,
  say: "the expected number of events in group 1 is the sum, over all event times, of the events at that time multiplied by group 1's share of those at risk. The test statistic is the squared difference between observed and expected events in group 1, divided by its variance.",
  parts: [
    ["E", "E_1", "events expected in group 1", "How many events group 1 would have had if the group made no difference."],
    ["d", "d_i", "events at the i-th event time", "In both groups together."],
    ["n1", "n_{1i}", "group 1's number at risk at that time", "Those from group 1 still under observation and event-free."],
    ["n", "n_i", "everybody at risk at that time", "Both groups together. The fraction is group 1's fair share of the events."],
    ["O", "O_1", "events observed in group 1", "What actually happened."],
    ["V", "V", "the variance of the difference", "How much observed and expected would differ by chance alone. Computed from the same counts."],
    ["chi", T`\chi^2`, "the test statistic", "Compared with the chi-squared distribution with one degree of freedom (week 7). Large values speak against “no difference”."]
  ],
  example: T`<p>Leukaemia trial: the 6-MP group had 9 relapses; if the drug made no difference, 19.3 would have been expected. The placebo group had 21 where 10.7 were expected.</p>
<p>\(\chi^2 = (9 - 19.25)^2 / 6.26 = 16.8\), which gives \(p < 0.0001\). A difference this large is practically impossible by chance.</p>`
});
SVL.formula("u14-hr", {
  title: "The hazard ratio",
  tex: T`\p{hr}{\mathrm{HR}} \;=\; \frac{\p{h1}{h_1(t)}}{\p{h0}{h_0(t)}}`,
  say: "the hazard ratio equals the hazard in group 1 divided by the hazard in group 0.",
  parts: [
    ["hr", T`\mathrm{HR}`, "hazard ratio", "1 means no difference. 0.5: the event strikes at half the rate. 2: at twice the rate."],
    ["h1", "h_1(t)", "the hazard in group 1 at time t", "The event rate at time t among those in group 1 who are still event-free, for example 2 % per month."],
    ["h0", "h_0(t)", "the hazard in the comparison group", "The same for the reference group, often the control or standard treatment."]
  ],
  example: T`<p>Leukaemia trial: the hazard ratio of 6-MP against placebo is 0.22, with a 95 % confidence interval from 0.10 to 0.49. At any time, a child on 6-MP who was still in remission relapsed at about a fifth of the rate of a child on placebo.</p>`,
  why: T`<p>The hazards themselves may go up and down over time. The hazard ratio only assumes that their ratio stays the same.</p>`
});
SVL.formula("u14-events", {
  title: "How many events a study needs",
  tex: T`\p{d}{d} \;\approx\; \frac{4\,\big(\p{za}{z_{1-\alpha/2}} + \p{zb}{z_{1-\beta}}\big)^2}{\big(\p{ln}{\ln \mathrm{HR}}\big)^2}`,
  say: "the number of events needed is about four times the squared sum of the two z-values, divided by the squared logarithm of the hazard ratio to be detected.",
  parts: [
    ["d", "d", "events needed, both groups together", "For two groups of equal size."],
    ["za", T`z_{1-\alpha/2}`, "z-value for the significance level", "1.96 for the usual two-sided 5 %."],
    ["zb", T`z_{1-\beta}`, "z-value for the power", "0.84 for 80 % power, 1.28 for 90 %."],
    ["ln", T`\ln \mathrm{HR}`, "logarithm of the hazard ratio", "The effect on the scale on which it is estimated. A hazard ratio near 1 has a logarithm near 0, which makes the required number explode."]
  ],
  example: T`<p>To detect a hazard ratio of 0.70 with 80 % power: \(4 \times (1.96 + 0.84)^2 / (\ln 0.70)^2 = 31.4 / 0.127 = 247\) events.</p>
<p>For a hazard ratio of 0.50, 66 events are enough. For 0.80, it takes 631.</p>`,
  why: T`<p>The formula contains no number of patients. Patients and follow-up time are only the means of collecting the events.</p>`
});
SVL.formula("u14-cox", {
  title: "Cox regression",
  tex: T`\p{h}{h(t \mid x)} \;=\; \p{h0}{h_0(t)} \times \p{e}{e^{\;\p{b}{b_1} \p{x}{x_1} + \dots + \p{b}{b_k} \p{x}{x_k}}}`,
  say: "the hazard at time t for someone with characteristics x equals a baseline hazard, multiplied by e to the power of the weighted sum of those characteristics.",
  parts: [
    ["h", T`h(t \mid x)`, "the hazard for a given person", "The event rate at time t for someone with the values x. The vertical bar reads “given”."],
    ["h0", "h_0(t)", "the baseline hazard", "The hazard of a reference person, as it changes over time. The model leaves it completely free, which is why it fits so many situations."],
    ["e", "e^{\\dots}", "the multiplier", "A positive factor that scales the baseline hazard up or down. The exponential function guarantees that it cannot be negative."],
    ["b", "b_1, \\dots, b_k", "the coefficients", "One per variable. \\(e^{b}\\) is the hazard ratio for one unit more of that variable, with the others held constant."],
    ["x", "x_1, \\dots, x_k", "the explanatory variables", "For example treatment (0 or 1), age, severity."]
  ],
  example: T`<p>A model of the time until patients stop a therapy gives \(b = -0.36\) for a support programme and \(b = 0.03\) per year of age.</p>
<p>Support programme: \(e^{-0.36} = 0.70\). At the same age, participants stop at a rate 30 % lower. Age: \(e^{0.03} = 1.03\) per year, or \(e^{0.30} = 1.35\) per ten years.</p>`
});
SVL.formula("u14-rmst", {
  title: "Restricted mean survival time",
  tex: T`\p{r}{\mathrm{RMST}(\tau)} \;=\; \p{int}{\int_0^{\tau}} \p{S}{S(t)}\, \p{int}{dt}`,
  say: "the restricted mean survival time up to the horizon tau equals the area under the survival curve from time zero to tau.",
  parts: [
    ["r", T`\mathrm{RMST}(\tau)`, "restricted mean survival time", "The average event-free time within the first τ (tau) time units. “Restricted” because time beyond the horizon is not counted."],
    ["int", T`\int_0^{\tau} \dots\, dt`, "“the area under the curve from 0 to τ”", "The integral sign is a stretched S for “sum”: add up the height of the curve over all moments between 0 and τ."],
    ["S", "S(t)", "the survival curve", "The share still event-free at time t."]
  ],
  example: T`<p>Suppose everybody is event-free for 12 months, then half have the event at once and the other half stay event-free. Within a horizon of 24 months the area is \(12 \times 1 + 12 \times 0.5 = 18\) months: on average, 18 of the 24 months are event-free.</p>`,
  why: T`<p>The difference between two groups is the area between their curves. It is measured in time, which everybody understands, and it needs no assumption about proportional hazards.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u14-censor", {
  title: "What is known on the day of analysis",
  lead: T`A streaming service signs up 40 subscribers during its first twelve months (exercise 14.1). Move the day of analysis and see what is known by then, and what two ways of analysing it make of it.`,
  controls: [R("cut", "Day of analysis, in months after launch", 4, 48, 1, 14), O("view", "Time axis on the left", [["cal", "calendar time"], ["fu", "time since sign-up"]], "cal", { seg: true }), B("again", "Other subscribers", { again: true })],
  plots: [{ id: "sw", height: 380, title: "One line per subscriber" }, { id: "km", height: 380, title: "Share still subscribed" }],
  cols: 2,
  stats: [["ev", "Have cancelled"], ["cz", "Still subscribed (censored)"], ["naive", "Median, cancelled subscribers only"], ["km", "Median, Kaplan–Meier"], ["tr", "True median"]],
  sim(L) { const r = L.rng; L.data = S.range(40, () => ({ start: r.unif(0, 12), dur: r.exp(Math.LN2 / 10) })).sort((a, b) => a.start - b.start); },
  draw(L) {
    const c = L.s.cut, cal = L.s.view === "cal", A = L.P.sw, K = L.P.km, lam = Math.LN2 / 10;
    const obs = L.data.filter(d => d.start < c).map(d => ({ start: d.start, t: Math.min(d.dur, c - d.start), e: d.dur <= c - d.start ? 1 : 0 })), n = obs.length;
    A.begin([0, 48], [-1, 40], { yaxis: false, grid: false, xgrid: true, xlabel: cal ? "months after launch" : "months since sign-up" });
    obs.forEach((o, i) => { const x0 = cal ? o.start : 0; A.seg(x0, 39 - i, x0 + o.t, 39 - i, { color: o.e ? "blue" : "orange", width: 2 }); });
    const end = o => (cal ? o.start : 0) + o.t, iy = S.range(n, i => 39 - i);
    A.dots(obs.filter(o => o.e).map(end), iy.filter((_, i) => obs[i].e), { color: "blue", r: 3.8 }).dots(obs.filter(o => !o.e).map(end), iy.filter((_, i) => !obs[i].e), { color: "orange", r: 3.8, hollow: true });
    if (cal) A.vline(c, { color: "ink", label: "day of analysis", left: c > 30 });
    A.legend([{ label: "cancelled", color: "blue", kind: "dot" }, { label: "still subscribed on the day of analysis", color: "orange", kind: "ring" }]);
    const km = S.km(obs.map(o => o.t), obs.map(o => o.e)), done = obs.filter(o => o.e).map(o => o.t).sort((a, b) => a - b), tmax = Math.max(...obs.map(o => o.t));
    K.begin([0, 48], [0, 1.03], { xlabel: "months since sign-up", ylabel: "share still subscribed", yfmt: v => pct(v, 0) });
    K.hline(0.5, { color: "mute", dash: [2, 3] }).fn(t => Math.exp(-lam * t), 0, 48, { color: "ink2", dash: [5, 4], width: 1.6 });
    if (done.length) K.step([0].concat(done), [1].concat(done.map((_, i) => 1 - (i + 1) / done.length)), { color: "orange", width: 1.8 });
    drawKM(K, km, "blue", tmax);
    K.legend([{ label: "Kaplan–Meier, using everybody", color: "blue" }, { label: "cancelled subscribers only", color: "orange" }, { label: "the truth (known only in a simulation)", color: "ink2", kind: "dash" }]);
    const nv = done.length ? S.median(done) : NaN, ev = done.length;
    L.set("ev", ev + " of " + n); L.set("cz", String(n - ev)); L.set("naive", done.length ? fmt(nv, 1) + " months" : "–"); L.set("km", Number.isNaN(km.median) ? "not reached yet" : fmt(km.median, 1) + " months"); L.set("tr", "10.0 months");
    L.say(ev === 0 ? "Nobody has cancelled yet." : n - ev === 0 ? "By now every subscription has ended. Nothing is censored, and both methods give the same curve." : `${ev} of ${n} subscribers have cancelled; ${n - ev} are still subscribed, and of those we know only “at least this long”. The subscribers who cancelled so far stayed ${fmt(nv, 1)} months at the median, because the short stayers are the first to show up. ` + (Number.isNaN(km.median) ? "The Kaplan–Meier curve has not fallen to 50 % yet: the honest answer is that the median is not known yet, only that it is beyond the months observed." : `Kaplan–Meier uses everybody and puts the median at ${fmt(km.median, 1)} months; the truth is 10.`));
  },
  read: T`<p>Left: each line is one subscriber, from sign-up to cancellation (filled dot) or to the day of analysis (hollow circle: still subscribed). Right: the share still subscribed after a given number of months, estimated in two ways, against the truth. Small vertical ticks on the blue curve mark censored subscribers.</p>`,
  tryit: ["Analyse at month 8. How many have cancelled, and what does “cancelled only” say about the median?", "Move the day of analysis forward month by month. Which of the two estimates changes its story?", "Switch the time axis to “time since sign-up”: this is how the data are lined up for the analysis."],
  shows: T`<p>Those who have already had the event are a biased selection: the quick ones. An analysis must also use those still waiting, as “at least this long”. Kaplan–Meier does, and it is honest about what cannot be known yet.</p>`
});

SVL.lab("u14-km", {
  title: "Building a survival curve by hand", simulated: "real",
  lead: T`A trial from 1963: 42 children with leukaemia in remission received either the drug 6-MP or a placebo (exercise 14.3). How long does the remission last? Step through the relapses of one group.`,
  controls: [O("arm", "Group", [["6mp", "6-MP"], ["pl", "placebo"]], "6mp", { seg: true }), R("k", "Relapse times included so far", 0, 7, 1, 0), B("next", "Next relapse time", { primary: true })],
  plots: [{ id: "pat", height: 340, title: "The 21 patients, one line each" }, { id: "km", height: 340, title: "Share still in remission" }],
  cols: 2,
  stats: [["t", "Week"], ["n", "At risk just before"], ["d", "Relapses in this week"], ["f", "Share getting through the week"], ["s", "Curve after this week"]],
  get(L) { const f = SVL.data.freireich, six = L.s.arm === "6mp", t = six ? f.t6mp : f.tplacebo, e = six ? f.e6mp : f.eplacebo; return { t, e, km: S.km(t, e) }; },
  init(L) { L.ctl.k.range(0, L.def.get(L).km.steps.length); },
  on: { arm(L) { L.ctl.k.range(0, L.def.get(L).km.steps.length); L.ctl.k.set(0); } },
  actions: { next(L) { const K = L.def.get(L).km.steps.length; L.ctl.k.set(L.s.k >= K ? 0 : L.s.k + 1); } },
  draw(L) {
    const { t, e, km } = L.def.get(L), K = km.steps.length, k = Math.min(L.s.k, K), cur = k ? km.steps[k - 1] : null, prev = k > 1 ? km.steps[k - 2] : null, now = cur ? cur.t : 0, A = L.P.pat, Q = L.P.km;
    A.begin([0, 36], [-1, 21], { yaxis: false, grid: false, xgrid: true, xlabel: "weeks since the start of treatment" });
    t.forEach((ti, i) => A.seg(0, 20 - i, ti, 20 - i, { color: ti >= now ? "blue" : "mute", width: 2.2 }));
    const ys = S.range(21, i => 20 - i), isNow = i => cur && t[i] === now && e[i];
    A.dots(t.filter((_, i) => e[i] && !isNow(i)), ys.filter((_, i) => e[i] && !isNow(i)), { color: t.filter((_, i) => e[i] && !isNow(i)).map(v => (v >= now ? "blue" : "mute")), r: 4 });
    A.dots(t.filter((_, i) => !e[i]), ys.filter((_, i) => !e[i]), { color: t.filter((_, i) => !e[i]).map(v => (v >= now ? "blue" : "mute")), r: 4, hollow: true });
    if (cur) { A.vline(now, { color: "orange", dash: false, label: "week " + now, left: now > 26 }); A.dots(t.filter((_, i) => isNow(i)), ys.filter((_, i) => isNow(i)), { color: "orange", r: 6 }); }
    A.legend([{ label: "relapse", color: "blue", kind: "dot" }, { label: "observation ended without relapse (censored)", color: "blue", kind: "ring" }, { label: "relapse in the current week", color: "orange", kind: "dot" }]);
    Q.begin([0, 36], [0, 1.03], { xlabel: "weeks since the start of treatment", ylabel: "share in remission", yfmt: v => pct(v, 0) });
    const c = kmXY(km); Q.hline(0.5, { color: "mute", dash: [2, 3] }).step(c.xs, c.ys, { color: "mute", width: 1.4, dash: [4, 4], to: Math.max(...t) });
    Q.step(c.xs.slice(0, k + 1), c.ys.slice(0, k + 1), { color: "blue", width: 2.6, to: k === K ? Math.max(...t) : now });
    if (cur) Q.seg(now, prev ? prev.s : 1, now, cur.s, { color: "orange", width: 4.5 });
    Q.legend([{ label: "built so far", color: "blue" }, { label: "the current step", color: "orange" }, { label: "still to come", color: "mute", kind: "dash" }]);
    L.set("t", cur ? String(now) : "–"); L.set("n", cur ? String(cur.n) : "21"); L.set("d", cur ? String(cur.d) : "–"); L.set("f", cur ? (cur.n - cur.d) + " of " + cur.n + " = " + pct((cur.n - cur.d) / cur.n, 1) : "–"); L.set("s", cur ? pct(cur.s, 1) : "100 %");
    if (!cur) { L.say("At the start all 21 patients are in remission and under observation: the curve begins at 100 %. Press “Next relapse time”."); return; }
    const lost = t.filter((ti, i) => !e[i] && ti < now && ti >= (prev ? prev.t : 0)).length, ps = prev ? prev.s : 1;
    L.say(`Week ${now}: ${cur.n} patients were still in remission and under observation` + (lost ? ` (${lost} had left observation without a relapse since the previous step and ${lost > 1 ? "are" : "is"} no longer counted)` : "") + `. ${cur.d} relapsed, so ${cur.n - cur.d} of ${cur.n} got through the week. The curve is multiplied by that share: ${pct(ps, 1)} × ${fmt((cur.n - cur.d) / cur.n, 3)} = <b>${pct(cur.s, 1)}</b>.` + (k === K ? (Number.isNaN(km.median) ? " The curve never falls to 50 %: the median is not reached." : ` That was the last relapse. The curve first reaches 50 % or less at week ${km.median}: the median duration of remission.`) : ""));
  },
  read: T`<p>Left: one line per patient, ending in a relapse (filled dot) or in the end of observation while still in remission (hollow circle). Lines that reach the orange marker are the patients at risk in that week; the others have turned grey. Right: the curve, built one step at a time.</p>`,
  tryit: ["Step through the 6-MP group. In which weeks does the number at risk fall without the curve falling?", "At week 23 only 6 patients are at risk. How large is the step that one relapse causes?", "Switch to the placebo group, where nobody is censored. What does the curve reduce to?"],
  shows: T`<p>The Kaplan–Meier curve is a chain of simple fractions. It falls only at event times, by “events divided by number at risk”. Censored patients never pull it down; they make later steps larger by shrinking the number at risk.</p>`
});

SVL.lab("u14-compare", {
  title: "Is the difference between two curves real?",
  lead: T`A test rig runs bearings of an old and a new design until they fail or the test ends (exercise 14.2). The old design fails after 12 months at the median.`,
  controls: [R("hr", "Failure rate of the new design relative to the old", 0.3, 1.2, 0.05, 0.6, { sim: true, fmt: v => "× " + fmt(v, 2) }), R("n", "Bearings per design", 20, 300, 10, 60, { sim: true }), R("len", "Length of the test, in months", 3, 60, 1, 12), B("again", "Run the test again", { again: true })],
  plots: [{ id: "km", height: 290, title: "Share of bearings still running" }, { id: "hr", height: 130, title: "Estimated hazard ratio with 95 % confidence interval" }],
  stats: [["ev", "Failures observed"], ["med", "Median life, old / new"], ["p", "Log-rank test"], ["hr", "Hazard ratio, new against old"]],
  sim(L) { const r = L.rng, l0 = Math.LN2 / 12; L.data = { a: S.range(L.s.n, () => r.exp(l0)), b: S.range(L.s.n, () => r.exp(l0 * L.s.hr)) }; },
  draw(L) {
    const len = L.s.len, cut = a => ({ t: a.map(v => Math.min(v, len)), e: a.map(v => (v <= len ? 1 : 0)) }), a = cut(L.data.a), b = cut(L.data.b), ka = S.km(a.t, a.e), kb = S.km(b.t, b.e), P = L.P.km, H = L.P.hr;
    P.begin([0, 60], [0, 1.03], { xlabel: "months on the test rig", ylabel: "share still running", yfmt: v => pct(v, 0) });
    P.rect(len, 0, 60, 1.03, { color: "mute", alpha: 0.2 }).hline(0.5, { color: "mute", dash: [2, 3] }); drawKM(P, ka, "blue", len); drawKM(P, kb, "orange", len);
    P.vline(len, { color: "ink", label: "end of test", left: len > 40 }).legend([{ label: "old design", color: "blue" }, { label: "new design", color: "orange" }]);
    P.hover(h => (h.x > len ? null : { x: h.x, title: "month " + fmt(h.x, 0), rows: [["old design still running", pct(ka.at(h.x), 0), "blue"], ["new design still running", pct(kb.at(h.x), 0), "orange"]] }));
    const ev = ka.events + kb.events, N = 2 * L.s.n, lr = ev > 1 ? S.logrank(b.t, b.e, a.t, a.e) : null, cx = ka.events > 0 && kb.events > 0 ? S.coxph(a.t.concat(b.t), a.e.concat(b.e), a.t.map(() => [0]).concat(b.t.map(() => [1]))) : null;
    H.begin([0.2, 3], [-1, 1], { xlog: true, yaxis: false, grid: false, xgrid: true, xticks: [0.25, 0.5, 1, 2], xfmt: v => String(v), xlabel: "hazard ratio (below 1: the new design fails at a lower rate)" });
    H.vline(1, { color: "ink", dash: false, label: "no difference" }).vline(L.s.hr, { color: "ink2", label: "truth", left: L.s.hr < 1, dy: 14 });
    let lo = NaN, hi = NaN; if (cx) { lo = Math.exp(cx.b[0] - 1.96 * cx.se[0]); hi = Math.exp(cx.b[0] + 1.96 * cx.se[0]); H.hbar(0, Math.max(lo, 0.2), Math.min(hi, 3), { color: "blue", width: 3, mid: cx.hr[0], r: 6 }); }
    L.set("ev", ev + " of " + N); L.set("med", medPair(ka.median, kb.median)); L.set("p", lr ? SVL.peq(lr.p) : "–"); L.set("hr", cx ? fmt(cx.hr[0], 2) + " (" + fmt(lo, 2) + " to " + fmt(hi, 2) + ")" : "–");
    L.say(!cx ? "Too few failures so far to compare the designs. Extend the test." : `${ev} of ${N} bearings have failed; the others were still running when the test ended and are censored. The estimated hazard ratio is ${fmt(cx.hr[0], 2)}, with a 95 % confidence interval from ${fmt(lo, 2)} to ${fmt(hi, 2)}. ` + (hi < 1 ? "The interval lies entirely below 1: the new design fails at a lower rate." : lo > 1 ? "The interval lies entirely above 1: the new design fails at a higher rate." : "The interval includes 1: these data cannot tell whether the designs differ.") + (ev < 60 ? ` With only ${ev} failures the interval is wide. ` + (ev < 0.8 * N ? "A longer test would produce more failures from the same bearings." : "Nearly all bearings have failed, so only more bearings would help now.") : ""));
  },
  read: T`<p>Top: the two Kaplan–Meier curves up to the end of the test; the grey area lies in the future. Bottom: the estimated hazard ratio as a dot, with its confidence interval as a bar, on a scale where halving and doubling are equally far from 1.</p>`,
  tryit: ["Default settings: 60 bearings per design, test ended after 12 months. Is the result conclusive?", "Extend the test to 36 months without adding bearings. What happens to the number of failures and to the interval?", "Go back to 12 months and raise the bearings to 300 instead. Compare the number of failures with the previous step.", "Set the relative failure rate to 1 and run the test twenty times. How often is the result “significant”?"],
  shows: T`<p>The width of the interval follows the number of events. More units, or a longer observation of the same units, both help, and only in proportion to the events they add.</p>`
});

SVL.lab("u14-ph", {
  title: "When one hazard ratio hides the story",
  lead: T`A trial with 400 patients per group and four possible ways in which a treatment might work (exercise 14.5). The same three summaries are computed each time.`,
  controls: [O("sc", "What the treatment does", [["ph", "a constant benefit"], ["late", "a benefit that arrives after six months"], ["cross", "early harm, later benefit"], ["fade", "a benefit that fades after eight months"]], "ph", { sim: true }), R("tau", "Horizon for the average, in months", 12, 42, 1, 36), B("again", "New trial", { again: true })],
  plots: [{ id: "km", height: 290, title: "Share of patients alive" }, { id: "hr", height: 190, title: "Hazard ratio in successive four-month periods" }],
  stats: [["hr", "Hazard ratio, whole period"], ["p", "Log-rank test"], ["med", "Median, control / treatment"], ["rm", "Average time alive within the horizon, control / treatment"], ["gain", "Gain"]],
  sim(L) {
    const r = L.rng, l0 = Math.LN2 / 14, sc = { ph: [0.65, 0, 0.65], late: [1, 6, 0.4], cross: [1.9, 5, 0.35], fade: [0.4, 8, 1] }[L.s.sc];
    const draw = (h1, c, h2) => { const E = r.exp(1), l1 = l0 * h1, l2 = l0 * h2; return c > 0 && E < l1 * c ? E / l1 : c + (E - l1 * c) / l2; };
    const mk = f => { const t = [], e = []; for (let i = 0; i < 400; i++) { const x = f(), cz = r.unif(30, 48); t.push(Math.min(x, cz)); e.push(x <= cz ? 1 : 0); } return { t, e }; };
    L.data = { c: mk(() => r.exp(l0)), t: mk(() => draw(sc[0], sc[1], sc[2])) }; L.truth = sc;
  },
  draw(L) {
    const { c, t } = L.data, kc = S.km(c.t, c.e), kt = S.km(t.t, t.e), tau = L.s.tau, P = L.P.km, H = L.P.hr;
    P.begin([0, 48], [0, 1.03], { xlabel: "months since the start of treatment", ylabel: "share alive", yfmt: v => pct(v, 0) });
    const gx = S.linspace(0, tau, 160), ga = gx.map(x => kc.at(x)), gb = gx.map(x => kt.at(x)); P.band(gx, gx.map((_, i) => Math.min(ga[i], gb[i])), gx.map((_, i) => Math.max(ga[i], gb[i])), { color: "aqua", alpha: 0.22 });
    drawKM(P, kc, "blue", 48, { to: Math.max(...c.t) }); drawKM(P, kt, "orange", 48, { to: Math.max(...t.t) });
    P.vline(tau, { color: "ink", label: "horizon", left: tau > 30 }).legend([{ label: "control", color: "blue" }, { label: "treatment", color: "orange" }, { label: "area between the curves up to the horizon", color: "aqua", kind: "rect" }]);
    P.hover(h => ({ x: h.x, title: "month " + fmt(h.x, 0), rows: [["control alive", pct(kc.at(h.x), 0), "blue"], ["treatment alive", pct(kt.at(h.x), 0), "orange"]] }));
    const cx = S.coxph(c.t.concat(t.t), c.e.concat(t.e), c.t.map(() => [0]).concat(t.t.map(() => [1]))), lr = S.logrank(t.t, t.e, c.t, c.e);
    const per = S.range(8, j => { const a = 4 * j, b = a + 4, rate = d => { let ev = 0, pt = 0; d.t.forEach((v, i) => { if (v > a) { pt += Math.min(v, b) - a; if (v <= b && d.e[i]) ev++; } }); return { ev, r: ev / pt }; }, x = rate(t), y = rate(c); return x.ev >= 4 && y.ev >= 4 ? x.r / y.r : NaN; });
    H.begin([0, 32], [0.2, 4], { ylog: true, yticks: [0.25, 0.5, 1, 2, 4], yfmt: v => String(v), xticks: [0, 4, 8, 12, 16, 20, 24, 28, 32], xlabel: "months since the start of treatment", ylabel: "hazard ratio" });
    H.hline(1, { color: "ink", dash: false }).hline(cx.hr[0], { color: "orange", dash: [6, 4] });
    const mids = S.range(8, j => 4 * j + 2); H.line(mids, per, { color: "blue", width: 1.6 }).dots(mids, per, { color: "blue", r: 5 });
    H.legend([{ label: "hazard ratio within each period", color: "blue", kind: "dot" }, { label: "the single hazard ratio for the whole period", color: "orange", kind: "dash" }]);
    const rc = rmst(kc, tau), rt = rmst(kt, tau);
    L.set("hr", fmt(cx.hr[0], 2)); L.set("p", SVL.peq(lr.p)); L.set("med", medPair(kc.median, kt.median)); L.set("rm", fmt(rc, 1) + " / " + fmt(rt, 1) + " months"); L.set("gain", (rt >= rc ? "+" : "−") + fmt(Math.abs(rt - rc), 1) + " months");
    L.say({ ph: `The treatment lowers the death rate by the same factor at all times. The period-by-period hazard ratios scatter around the single value of ${fmt(cx.hr[0], 2)}, which summarises the trial well.`,
      late: `For six months the curves lie on top of each other, then they separate. The single hazard ratio of ${fmt(cx.hr[0], 2)} is an average of “no effect” early and a much stronger effect later, and describes neither. Somebody who looked only at the first six months would conclude that the treatment does nothing. The medians (${medPair(kc.median, kt.median)}) lie much further apart than the average gain in time alive: a median reads the curves at one height only.`,
      cross: `The treatment does harm early and good later: the curves cross. The single hazard ratio of ${fmt(cx.hr[0], 2)} looks like a moderate, steady benefit. The truth is two strong and opposite effects: for five months the death rate under treatment is about twice as high, afterwards about a third. Whether the treatment is worth having depends on the horizon: try 12 and 42 months.`,
      fade: `A strong early benefit that later disappears. The curves separate quickly; once the benefit is gone, the gap between them slowly closes again. The single hazard ratio of ${fmt(cx.hr[0], 2)} understates the early effect and overstates the late one.` }[L.s.sc] + ` Within ${tau} months, treated patients live ${fmt(Math.abs(rt - rc), 1)} months ${rt >= rc ? "longer" : "shorter"} on average: the shaded area.`);
  },
  read: T`<p>Top: the two survival curves. The shaded area between them, up to the horizon, is the difference in average time alive. Bottom: the hazard ratio worked out separately for each four-month period (dots), against the single value for the whole trial (dashed).</p>`,
  tryit: ["“A constant benefit”: do the dots in the lower chart agree with the dashed line?", "“A benefit that arrives after six months”: compare the two medians, then the gain in average time.", "“Early harm, later benefit”: move the horizon from 12 to 42 months and watch the sign of the gain."],
  shows: T`<p>A hazard ratio summarises a trial well when the effect is constant over time. When it is not, show the curves, check the effect period by period, and report a summary measured in time.</p>`
});

SVL.lab("u14-stock", {
  title: "From new starts to patients on therapy", simulated: false,
  lead: T`A calculator. Every month the same number of patients start a therapy; how long they stay follows the persistence curve on the left. How many patients are on therapy?`,
  controls: [R("inn", "New patients per month", 10, 200, 5, 50), R("med", "Median time on therapy, in months", 3, 36, 1, 12), O("k", "Pattern of stopping", [["0.7", "many stop early, the rest stay long"], ["1", "the same rate throughout"], ["1.5", "few stop early, most stop later"]], "1")],
  plots: [{ id: "per", height: 250, title: "Persistence: share still on therapy" }, { id: "st", height: 250, title: "Patients on therapy" }],
  cols: 2,
  stats: [["mean", "Average time on therapy"], ["pl", "Patients on therapy in the long run"], ["t90", "Months until 90 % of that is reached"], ["y1", "Patients on therapy after 12 months"]],
  draw(L) {
    const k = parseFloat(L.s.k), med = L.s.med, sc = med / Math.pow(Math.LN2, 1 / k), Sf = t => Math.exp(-Math.pow(t / sc, k)), mean = sc * Math.exp(S.lgamma(1 + 1 / k)), A = L.P.per, Q = L.P.st, plateau = L.s.inn * mean;
    const ts = S.linspace(0, 96, 481), cum = [0]; for (let i = 1; i < ts.length; i++) cum.push(cum[i - 1] + (Sf(ts[i]) + Sf(ts[i - 1])) / 2 * (ts[i] - ts[i - 1]));
    const stock = cum.map(v => v * L.s.inn), i90 = stock.findIndex(v => v >= 0.9 * plateau);
    A.begin([0, 96], [0, 1.03], { xlabel: "months since the start of therapy", ylabel: "share still on therapy", yfmt: v => pct(v, 0), xticks: [0, 12, 24, 36, 48, 60, 72, 84, 96] });
    A.area(ts, ts.map(Sf), { color: "blue", alpha: 0.15 }).line(ts, ts.map(Sf), { color: "blue", width: 2.4 }).hline(0.5, { color: "mute", dash: [2, 3] }).vline(med, { color: "ink2", label: "median", left: med > 70 });
    A.legend([{ label: "persistence curve", color: "blue" }, { label: "area under it = average time on therapy", color: "blue", kind: "area" }]);
    Q.begin([0, 96], [0, Math.max(plateau, 1) * 1.12], { xlabel: "months since launch", ylabel: "patients", xticks: [0, 12, 24, 36, 48, 60, 72, 84, 96] });
    Q.hline(plateau, { color: "orange", label: "long-run level" }).line(ts, stock, { color: "blue", width: 2.4 });
    Q.hover(h => { const i = Math.round(S.clamp(h.x, 0, 96) * 5); return { x: ts[i], title: "month " + fmt(ts[i], 0), rows: [["patients on therapy", fmt(stock[i], 0), "blue"], ["share of the long-run level", pct(stock[i] / plateau, 0)]] }; });
    L.set("mean", fmt(mean, 1) + " months"); L.set("pl", fmt(plateau, 0)); L.set("t90", i90 < 0 ? "more than 96" : fmt(ts[i90], 0)); L.set("y1", fmt(stock[60], 0));
    L.say(`${L.s.inn} new patients a month, staying ${fmt(mean, 1)} months on average, give ${L.s.inn} × ${fmt(mean, 1)} = <b>${fmt(plateau, 0)} patients</b> on therapy in the long run. ` + (k < 1 ? `The median is ${med} months, but the average is much longer, ${fmt(mean, 1)}: the patients who get past the early months stay for years, and they make up most of the patients on therapy.` : k > 1 ? `The median is ${med} months and the average, ${fmt(mean, 1)}, is not much longer: hardly anybody stays for many years.` : `With a constant rate of stopping, the average is always 1.44 times the median.`) + (i90 < 0 ? " Even after eight years the level is still rising." : ` It takes ${fmt(ts[i90], 0)} months to reach 90 % of that level.`));
  },
  read: T`<p>Left: the share of patients still on therapy, by months since they started. The shaded area under the curve is the average time on therapy. Right: the number of patients on therapy, month by month after launch, as new patients keep arriving and earlier ones stop.</p>`,
  tryit: ["Keep the median at 12 months and switch between the three patterns of stopping. What happens to the long-run number of patients?", "Double the new patients per month. Then, instead, double the median. Which matters more?", "How long after launch does it take until the number of patients stops growing?"],
  shows: T`<p>Patients on therapy = new patients per period × average time on therapy. The average is the area under the persistence curve, and it depends strongly on the long stayers in the tail, about which early data say the least.</p>`
});
})();
