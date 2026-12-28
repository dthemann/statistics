/* Unit 13 — Time series analysis and forecasting (notebook 13_time_series.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;

SVL.unit({
  n: 13, part: 4, title: "Data over time", short: "Time series", nb: "13_time_series",
  ask: "What changes when the data come in order, one day or month after another?",
  time: [55, 180, 300],
  goals: [
    "describe a series as trend, seasonal pattern and remainder",
    "explain autocorrelation and why it breaks the methods of earlier weeks",
    "smooth a series, and remove a seasonal pattern from it",
    "recognise a spurious relationship between two trending series",
    "judge a forecast honestly: on unseen data, against a simple benchmark"
  ],
  html: T`
<h2>The idea: yesterday tells you about today</h2>
<aside class="plain"><p>Every method so far assumed that the observations are independent: knowing one tells you nothing about the next. Data collected over time break that assumption by their nature. Today's sales resemble yesterday's; this December resembles last December. Ignore that and your margins of error are far too small and “relationships” appear out of nothing. Use it and you can forecast.</p></aside>
<p>Data recorded at regular intervals, in order, are called a [[time series]].</p>

<h2>Three ingredients: trend, season, remainder</h2>
<aside class="plain"><p>Most business series are a mixture of three things. A [[trend]]: the slow, long-run movement up or down. A [[seasonality|seasonal pattern]]: a shape that repeats with the calendar, every week or every year. And a remainder: the irregular rest. Splitting a series into these parts is called [[decomposition]]. It lets you answer “is this month really better, or is it just summer?”</p></aside>
<div data-lab="u13-build"></div>
<aside class="key"><p>If the seasonal swings grow as the level grows (a 40 % summer peak, whatever the level), the pattern is multiplicative. Taking the logarithm turns it into an additive one, which is what most methods expect. Figures with the seasonal pattern removed are called seasonally adjusted; only they allow a fair comparison of one month with the previous one.</p></aside>

<h2>Autocorrelation: the memory of a series</h2>
<aside class="plain"><p>Take a series and a copy of it shifted by one step, and compute the correlation between the two: how well does yesterday's value predict today's? That is the [[autocorrelation]] at lag 1. Shift by two steps for lag 2, and so on. Plotted for all lags, it shows how long the series “remembers” and whether it has a rhythm.</p></aside>
<div data-formula="u13-acf"></div>
<div data-lab="u13-acf"></div>

<h2>Smoothing: seeing the signal through the noise</h2>
<aside class="plain"><p>Daily orders jump up and down with the day of the week. To see the underlying growth, average each day with its neighbours: a [[moving average]]. If the window covers exactly one full cycle (seven days for a weekly rhythm), every position of the window contains each weekday once, and the weekly pattern cancels completely.</p></aside>
<div data-lab="u13-smooth"></div>
<p>A second way of smoothing gives recent values more weight than old ones. It is the basis of a whole family of forecasting methods.</p>
<div data-formula="u13-ses"></div>

<h2>The most dangerous trap: spurious regression</h2>
<aside class="plain"><p>A [[random walk]] is a series in which each value is the previous value plus a random step: a share price is a good example. Such a series has no level it returns to; it drifts. Take two random walks that have nothing whatsoever to do with each other and correlate them, and you will very often find a strong, “highly significant” relationship. Both simply drifted somewhere, and any two drifts look related.</p></aside>
<div data-predict="u13-p1"></div>
<div data-lab="u13-spurious"></div>
<aside class="trap"><p>Whenever two series both trend or drift, a regression of one on the other proves nothing. Analyse the <i>changes</i> from one period to the next instead of the levels, or remove the trend from both first. If a relationship is real, it shows in the changes too. A series whose behaviour does not depend on when you look, with no drift and no changing spread, is called [[stationary]]; most time-series methods need that, and taking differences is the usual way to get there.</p></aside>

<h2>Forecasting, and judging forecasts honestly</h2>
<aside class="plain"><p>A forecast should be judged like any prediction: on data the method has not seen. Cut off the last year or two, forecast them from the earlier data, and compare. And always compare against a method that needs no cleverness at all, such as “the same as in this month last year”. If an elaborate model cannot beat that, it is not worth having.</p></aside>
<div data-formula="u13-mae"></div>
<div data-lab="u13-forecast"></div>
<aside class="trap"><p>One split into past and future can flatter a method by luck. The sound version repeats the exercise from several starting points and averages the errors; this is called rolling-origin evaluation. And a forecast without a range is half a forecast: the uncertainty grows the further ahead you look.</p></aside>
`,
  work: T`<p><b>Forecasting monthly demand for a product.</b> A demand planner forecasts ex-factory sales 18 months ahead.</p>
<ul>
<li><b>Decompose first.</b> Sales have a yearly pattern (holiday months, stocking before price changes) and working-day effects. A month with 23 working days beats a month with 19 without any change in demand. Adjust for both before reading a trend into three data points.</li>
<li><b>Sell-in is not demand.</b> Wholesalers build and run down stock. Their orders are a noisy, delayed echo of patient demand, with strong negative autocorrelation: a big month is followed by a small one. A moving average over the stocking cycle shows what is really happening.</li>
<li><b>Beware of trending pairs.</b> “Our sales and our promotional spend both rose for three years, correlation 0.9” is the spurious-regression trap. Ask whether months with unusually <i>high</i> spend were followed by unusually high sales.</li>
<li><b>Benchmark.</b> Before trusting any model, check that it beats “same month last year, plus the recent growth” on the last two years. Many do not.</li>
</ul>`,
  quiz: [
    { q: "Hotel bookings are 30 % higher in July than in June every year. This July they are 25 % higher than in June. What is the right reading?", options: ["A strong month: +25 %.", "A weak month: after allowing for the usual summer rise, bookings fell.", "No change.", "It cannot be judged."], answer: 1, why: "The seasonal pattern alone would have produced +30 %. An increase of 25 % is below that, so the seasonally adjusted figure went down. Month-on-month comparisons of unadjusted figures mostly rediscover the calendar." },
    { q: "The autocorrelation of a daily series at lag 7 is 0.8. What does that tell you?", options: ["The series has 7 values.", "Each day strongly resembles the same weekday one week earlier: a weekly pattern.", "The series is random.", "The trend is 0.8 per day."], answer: 1, why: "Autocorrelation at lag k is the correlation between the series and itself k steps earlier. A high value at lag 7 in daily data is the signature of a weekly rhythm." },
    { q: "Over ten years, a country's ice-cream consumption and the number of its internet users both rise steadily; their correlation is 0.95. What is the most sensible conclusion?", options: ["Internet use makes people eat ice cream.", "Nothing: two series that both trend upwards correlate strongly whether or not they are connected.", "Ice cream causes internet use.", "The data are wrong."], answer: 1, why: "A shared trend produces a high correlation by itself. The test is whether year-to-year changes in one go along with changes in the other." },
    { q: "Why must a forecasting method be tested on data that were held back?", options: ["To have fewer data.", "Because any flexible method can fit the past it was tuned on; only unseen data show whether it has learned the pattern or the noise.", "Because the past is unimportant.", "It need not be."], answer: 1, why: "This is the overfitting argument of week 10 applied to time. The held-back period must come after the fitting period, never before or in between, because forecasting always goes forward." },
    { q: "A sophisticated model forecasts monthly sales with an average error of 9 %. “Same month last year” has an average error of 8 %. What follows?", options: ["Use the sophisticated model; it is more modern.", "The model adds nothing; the simple benchmark is better and easier to explain.", "Both are useless.", "The benchmark must be wrong."], answer: 1, why: "A forecasting method earns its place only by beating the naive benchmark on unseen data. Surprisingly often it does not." }
  ],
  traps: [
    "Comparing a month with the previous one without removing the seasonal pattern.",
    "Applying methods for independent data to a series: the margins of error come out far too small.",
    "Regressing one trending or drifting series on another.",
    "Evaluating a forecast on the same data it was fitted to.",
    "Not comparing a forecasting model with a naive benchmark.",
    "Giving a forecast without a range."
  ],
  terms: [
    ["time series", "A sequence of measurements of the same quantity taken at regular intervals and kept in time order."],
    ["trend", "The slow, long-run upward or downward movement of a series."],
    ["seasonality", "A pattern in a series that repeats with a fixed period, such as every week or every year."],
    ["decomposition", "Splitting a time series into a trend, a seasonal pattern and a remainder."],
    ["autocorrelation", "The correlation of a series with a copy of itself shifted by a number of steps (the lag). It measures how strongly the present depends on the past."],
    ["moving average", "A smoothed version of a series in which each value is replaced by the average of the values in a window around it."],
    ["random walk", "A series in which each value equals the previous one plus a random step. It drifts without returning to any fixed level."],
    ["stationary", "A series is stationary if its average level, its spread and its autocorrelation do not change over time. Trends and random walks are not stationary."],
    ["differencing", "Replacing a series by its changes from one period to the next. The usual way to remove a trend or a drift."],
    ["exponential smoothing", "A way of smoothing and forecasting that averages past values with weights that shrink the further back they lie."],
    ["naive forecast", "The simplest possible forecast: the last observed value, or the value of the same season one cycle ago. The benchmark every other method must beat."]
  ],
  nbnote: "Sections 1 to 8 add the robust STL decomposition, unit-root tests, the partial autocorrelation function and (S)ARIMA models with prediction intervals.",
  exercises: [
    ["13.1", "Smoothing", "What is the real trend in daily orders?", "E-commerce operations"],
    ["13.2", "Decomposition", "Seasonally adjusting overnight stays", "Tourism board"],
    ["13.3", "Stationarity and spurious regression", "Do these two share prices move together?", "Finance"],
    ["13.4", "SARIMA forecasting against a benchmark", "Next year's electricity demand", "Energy utility"],
    ["13.5", "Rolling-origin evaluation", "Is Holt–Winters worth it?", "Retail demand planning"]
  ]
});

SVL.predict("u13-p1", { q: "A computer generates two share-price series completely independently of each other, three years of daily prices each. You regress one on the other. How often will the regression be “significant” at the 5 % level?", options: ["In about 5 % of such pairs", "In about 25 %", "In about 50 %", "In more than 80 %"], answer: 3, why: "In well over 80 % of pairs. Each series drifts, and any two drifts are correlated over a given stretch of time. The test assumes independent observations and is hopelessly over-confident here. The lab lets you try it." });

SVL.formula("u13-acf", {
  title: "Autocorrelation at lag k",
  tex: T`\p{r}{r_k} \;=\; \frac{\p{num}{\displaystyle\sum_{t=k+1}^{n} (x_t - \bar{x})(x_{t-k} - \bar{x})}}{\p{den}{\displaystyle\sum_{t=1}^{n} (x_t - \bar{x})^2}}`,
  say: "the autocorrelation at lag k equals the sum of the products of each value's distance from the mean with the distance of the value k steps earlier, divided by the sum of all squared distances.",
  parts: [
    ["r", "r_k", "autocorrelation at lag k", "Between −1 and +1. Positive: values k steps apart tend to be on the same side of the average. Negative: on opposite sides."],
    ["num", T`\sum (x_t - \bar{x})(x_{t-k} - \bar{x})`, "how values k steps apart move together", "x with a small t is the value at time t; x with t − k is the value k steps earlier. If both are above average, or both below, their product is positive."],
    ["den", T`\sum (x_t - \bar{x})^2`, "the total variation of the series", "Dividing by it puts the result on the scale from −1 to +1. At lag 0 top and bottom are equal, so the autocorrelation at lag 0 is always 1."]
  ],
  example: T`<p>Five values: 2, 4, 6, 4, 2, with mean 3.6. Distances from the mean: −1.6, 0.4, 2.4, 0.4, −1.6. Sum of their squares: 11.2.</p>
<p>Lag 1: multiply each distance by the previous one and add: \(0.4 \times (-1.6) + 2.4 \times 0.4 + 0.4 \times 2.4 + (-1.6) \times 0.4 = 0.64\). So \(r_1 = 0.64 / 11.2 = 0.06\).</p>`,
  why: T`<p>It is the correlation coefficient of week 9, computed between the series and a shifted copy of itself.</p>`
});
SVL.formula("u13-ses", {
  title: "Exponential smoothing",
  tex: T`\p{l}{\ell_t} \;=\; \p{a}{\alpha}\,\p{x}{x_t} \;+\; (1 - \p{a}{\alpha})\,\p{lp}{\ell_{t-1}}`,
  say: "the new level equals alpha times the newest observation, plus one minus alpha times the previous level.",
  parts: [
    ["l", T`\ell_t`, "the smoothed level now", "The method's current idea of where the series is. It is also the forecast for the next period."],
    ["a", T`\alpha`, "the smoothing weight", "Between 0 and 1. Near 1: follow the newest value closely, forget quickly. Near 0: change the level only slowly, remember long."],
    ["x", "x_t", "the newest observation", "What was just measured."],
    ["lp", T`\ell_{t-1}`, "the previous level", "Everything learned from all earlier observations, packed into one number."]
  ],
  example: T`<p>Level so far 100, new observation 120, \(\alpha = 0.3\): new level \(= 0.3 \times 120 + 0.7 \times 100 = 106\). The level moves three tenths of the way towards the new value.</p>
<p>Unrolling the formula shows why it is called exponential: the newest value has weight 0.3, the one before \(0.3 \times 0.7 = 0.21\), then 0.147, and so on, shrinking by the factor 0.7 each step back.</p>`
});
SVL.formula("u13-mae", {
  title: "Mean absolute error of a forecast",
  tex: T`\p{mae}{\mathrm{MAE}} \;=\; \frac{1}{\p{h}{h}} \sum_{t=1}^{\p{h}{h}} \p{abs}{\big|}\,\p{y}{y_t} - \p{f}{\hat{y}_t}\,\p{abs}{\big|}`,
  say: "the mean absolute error equals the average, over the forecast periods, of the size of the gap between actual value and forecast.",
  parts: [
    ["mae", T`\mathrm{MAE}`, "mean absolute error", "The typical size of a forecast error, in the unit of the data."],
    ["h", "h", "number of periods forecast", "For example 12 months."],
    ["y", "y_t", "the actual value", "What really happened in period t."],
    ["f", T`\hat{y}_t`, "the forecast", "What the method predicted for period t."],
    ["abs", T`|\;\cdot\;|`, "absolute value", "Ignore the sign: being 10 too high and 10 too low are equally bad and must not cancel."]
  ],
  example: T`<p>Three months, actual sales 100, 120, 90; forecasts 110, 115, 100. Errors: −10, +5, −10. Sizes: 10, 5, 10. MAE \(= 25/3 = 8.3\).</p>
<p>Dividing by the errors of a naive forecast gives a ratio: below 1 the method beats the benchmark, above 1 it does not.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u13-build", {
  title: "Take a series apart",
  lead: T`Ten years of monthly overnight stays in a holiday region (exercise 13.2). Build the series from its ingredients, then let the decomposition find them again.`,
  controls: [R("g", "Growth per year", 0, 0.1, 0.005, 0.04, { sim: true, fmt: v => pct(v, 1) }), R("a", "Size of the summer peak", 0, 0.6, 0.02, 0.42, { sim: true, fmt: v => "± " + pct(v, 0) }), R("s", "Irregular noise", 0, 0.15, 0.005, 0.035, { sim: true, fmt: v => pct(v, 1) }), O("mode", "Decompose as", [["mult", "level × season × remainder"], ["add", "level + season + remainder"]], "mult", { seg: true }), B("again", "New noise", { again: true })],
  plots: [{ id: "y", height: 190, title: "The series, with its estimated trend" }, { id: "s", height: 130, title: "Seasonal pattern" }, { id: "r", height: 130, title: "Remainder" }],
  stats: [["last", "Last month, raw"], ["adj", "Last month, seasonally adjusted"], ["peak", "Strongest month"]],
  sim(L) { const r = L.rng; L.data = S.range(120, t => 80 * Math.pow(1 + L.s.g, t / 12) * (1 + L.s.a * Math.cos(2 * Math.PI * ((t % 12) + 1 - 8) / 12)) * r.lnorm(0, L.s.s)); },
  draw(L) {
    const y = L.data, mult = L.s.mode === "mult", d = S.decompose(y, 12, mult), t = S.range(120), yr = t.map(i => 2015 + i / 12), A = L.P.y, Sp = L.P.s, Rp = L.P.r;
    A.begin([2015, 2025], [0, Math.max(...y) * 1.1], { ylabel: "thousand stays", xfmt: v => String(Math.round(v)) }); A.line(yr, y, { color: "blue", width: 1.6 }).line(yr, d.trend, { color: "orange", width: 2.5 });
    A.legend([{ label: "observed", color: "blue" }, { label: "trend (12-month moving average)", color: "orange" }]);
    const sv = d.seasonal, sl = mult ? [Math.min(0.4, ...sv) - 0.05, Math.max(1.6, ...sv) + 0.05] : [Math.min(-40, ...sv) * 1.1, Math.max(40, ...sv) * 1.1];
    Sp.begin([2015, 2025], sl, { xfmt: v => String(Math.round(v)), yfmt: mult ? v => "× " + fmt(v, 1) : null }); Sp.hline(mult ? 1 : 0, { dash: false, color: "axis" }).line(yr, sv, { color: "aqua", width: 1.8 });
    const rv = d.remainder, rr = rv.filter(v => !Number.isNaN(v)), rl = mult ? [Math.min(0.8, ...rr) - 0.02, Math.max(1.2, ...rr) + 0.02] : [Math.min(-12, ...rr) * 1.15, Math.max(12, ...rr) * 1.15];
    Rp.begin([2015, 2025], rl, { xfmt: v => String(Math.round(v)), yfmt: mult ? v => "× " + fmt(v, 2) : null }); Rp.hline(mult ? 1 : 0, { dash: false, color: "axis" }).line(yr, rv, { color: "ink2", width: 1.4 }).dots(yr, rv, { color: "ink2", r: 2, ring: false });
    const adj = mult ? y[119] / sv[119] : y[119] - sv[119], mi = d.seasonalIndex.indexOf(Math.max(...d.seasonalIndex)), mn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    L.set("last", fmt(y[119], 1)); L.set("adj", fmt(adj, 1)); L.set("peak", mn[mi] + " (" + (mult ? "× " + fmt(d.seasonalIndex[mi], 2) : "+" + fmt(d.seasonalIndex[mi], 0)) + ")");
    const early = S.sd(rr.slice(0, 40)), late = S.sd(rr.slice(-40));
    L.say(!mult && L.s.a > 0.1 && L.s.g > 0.015 && late > early * 1.35 ? `The additive decomposition assumes the same summer peak in every year, in stays. But the peak grows with the level, so a seasonal wave is left over in the remainder, small in the early years and large in the later ones (its spread grows from ${fmt(early, 1)} to ${fmt(late, 1)}). The remainder of a good decomposition has no pattern. Switch to the multiplicative form.` : `The decomposition recovers the ingredients: a trend changing by about ${pct(Math.pow(d.trend[113] / d.trend[6], 12 / 107) - 1, 1)} a year, ` + (L.s.a < 0.05 ? `no seasonal pattern to speak of, and a patternless remainder. Without a season, the raw figure and the seasonally adjusted one are practically the same.` : `a seasonal pattern peaking in ${mn[mi]}, and a patternless remainder. December's raw figure of ${fmt(y[119], 0)} looks weak; seasonally adjusted it is ${fmt(adj, 0)}, in line with the trend.`));
  },
  read: T`<p>Top: the monthly values and the trend. Middle: the part that repeats every year. Bottom: what is left after removing trend and season; it should look like shapeless noise.</p>`,
  tryit: ["Set the noise to 0 and vary growth and summer peak: see how each ingredient shapes the series.", "With the default settings, switch to the additive decomposition. What appears in the remainder?", "Set growth to 0. Does the choice between the two forms still matter?"],
  shows: T`<p>A series can be read as trend, season and remainder. Whether the seasonal swings add to the level or multiply it must match the data; a leftover pattern in the remainder tells you when it does not.</p>`
});

SVL.lab("u13-acf", {
  title: "How much does the past know?",
  lead: T`240 values of a series of your choice. The lower left chart plots every value against an earlier one; the lower right chart shows the autocorrelation at all lags.`,
  controls: [O("proc", "Kind of series", [["noise", "pure noise"], ["ar", "with memory"], ["walk", "random walk"], ["season", "with a 12-step rhythm"]], "ar", { sim: true }), R("phi", "Strength of the memory", -0.9, 0.95, 0.05, 0.7, { sim: true }), R("lag", "Lag shown in the scatter plot", 1, 24, 1, 1), B("again", "New series", { again: true })],
  plots: [{ id: "ts", height: 170, title: "The series", span: true }, { id: "sc", height: 250, title: "Each value against an earlier one" }, { id: "acf", height: 250, title: "Autocorrelation at every lag" }],
  cols: 2,
  stats: [["r1", "Autocorrelation at lag 1"], ["rk", "At the chosen lag"], ["b", "Chance band (± 2/√n)"]],
  sim(L) { const r = L.rng, p = L.s.proc, x = []; let v = 0; for (let t = 0; t < 240; t++) { const e = r.norm(); if (p === "noise") v = e; else if (p === "ar") v = L.s.phi * v + e; else if (p === "walk") v = v + e; else v = 2 * Math.sin(2 * Math.PI * t / 12) + e; x.push(v); } L.data = x; },
  draw(L) {
    const x = L.data, n = x.length, k = L.s.lag, A = L.P.ts, Sc = L.P.sc, Ac = L.P.acf, lo = S.min(x) - 0.5, hi = S.max(x) + 0.5, ac = S.acf(x, 24), bnd = 2 / Math.sqrt(n);
    A.begin([0, n], [lo, hi], { xlabel: "time step" }); A.line(S.range(n), x, { color: "blue", width: 1.5 });
    const xa = x.slice(0, n - k), xb = x.slice(k);
    Sc.begin([lo, hi], [lo, hi], { xlabel: "value " + k + " step" + (k > 1 ? "s" : "") + " earlier", ylabel: "value now", xgrid: true }); Sc.dots(xa, xb, { color: "blue", r: 2.8, alpha: 0.55, ring: false });
    const f = S.linreg(xa, xb); Sc.line([lo, hi], [f.predict(lo), f.predict(hi)], { color: "orange", width: 2 });
    const ls = S.range(24, i => i + 1);
    Ac.begin([0.3, 24.7], [-1, 1], { xlabel: "lag", ylabel: "autocorrelation", xn: 8 }); Ac.rect(0.3, -bnd, 24.7, bnd, { color: "mute", alpha: 0.3 }).hline(0, { dash: false, color: "axis" });
    Ac.bars(ls, ls.map(i => ac[i]), { w: 1, maxw: 9, color: ls.map(i => (i === k ? "orange" : "blue")), radius: 2 });
    Ac.legend([{ label: "autocorrelation", color: "blue", kind: "rect" }, { label: "lag shown in the scatter plot", color: "orange", kind: "rect" }, { label: "band of pure chance", color: "mute", kind: "rect" }]);
    Ac.hover(h => { const i = Math.round(h.x); if (i < 1 || i > 24) return null; return { x: i, title: "lag " + i, rows: [["autocorrelation", fmt(ac[i], 2), "blue"]] }; });
    L.set("r1", fmt(ac[1], 2)); L.set("rk", fmt(ac[k], 2)); L.set("b", "± " + fmt(bnd, 2));
    L.say({ noise: "Pure noise: no value tells you anything about the next. The scatter plot is a round cloud and nearly all bars stay inside the grey band.", ar: L.s.phi > 0.2 ? `Each value keeps ${pct(Math.abs(L.s.phi), 0)} of the previous one and adds fresh noise. The autocorrelation is ${fmt(ac[1], 2)} at lag 1 and fades step by step: the series remembers, but less and less.` : L.s.phi < -0.2 ? "A negative memory: a high value tends to be followed by a low one. The bars alternate in sign. Wholesaler orders often behave like this: a big order is followed by a small one." : "With hardly any memory the series is close to pure noise.", walk: "A random walk never forgets: every past step is still contained in today's value. The autocorrelation stays near 1 for many lags and falls only slowly. This slow decay is the warning sign that a series drifts and must be differenced before analysis.", season: "The bars rise and fall with the rhythm: high at lags 12 and 24, where the series meets itself one and two cycles earlier, and negative at lags 6 and 18, half a cycle away." }[L.s.proc]);
  },
  read: T`<p>Top: the series in time order. Bottom left: one dot per time step, placed by the value now (up) and the value some steps earlier (across); a tilted cloud means the past predicts the present. Bottom right: the tilt of that cloud, measured for every lag. Bars inside the grey band are compatible with no memory at all.</p>`,
  tryit: ["“With memory”: slide the strength from 0.9 down through 0 to −0.9. Watch all three charts.", "“12-step rhythm”: set the scatter lag to 6, then to 12.", "“Random walk”: draw several series. How different do they look, and what do their autocorrelation charts have in common?"],
  shows: T`<p>Autocorrelation is the fingerprint of a series: fading bars for short memory, bars that hardly fade for a drift, a wave for a rhythm. It also tells you how badly methods that assume independent observations would go wrong.</p>`
});

SVL.lab("u13-smooth", {
  title: "The right window makes the rhythm vanish",
  lead: T`240 days of orders in an online shop (exercise 13.1). Weekends are busier than weekdays, the business grows, and something unusual happened around day 150.`,
  controls: [R("w", "Days in the moving average", 1, 35, 1, 3), C("exp", "Show exponential smoothing as well", false), R("al", "Its smoothing weight α", 0.02, 1, 0.02, 0.2), B("again", "New data", { again: true })],
  plots: [{ id: "main", height: 320, label: "Daily orders with a moving average of adjustable window" }],
  stats: [["rough", "Day-to-day wobble of the smoothed line"], ["grow", "Growth per week, from the smoothed line"]],
  sim(L) { const r = L.rng, f = [1.0, 0.95, 0.97, 1.02, 1.15, 1.35, 1.25]; L.data = S.range(240, t => r.pois((400 + 0.9 * t) * f[t % 7] * (t >= 150 && t < 154 ? 1.8 : 1))); },
  draw(L) {
    const y = L.data, w = L.s.w, P = L.P.main, t = S.range(240), ma = w === 1 ? y.slice() : S.movingAverage(y, w);
    P.begin([0, 240], [200, Math.max(...y) * 1.05], { xlabel: "day", ylabel: "orders per day" });
    P.line(t, y, { color: "mute", width: 1.2 }).line(t, ma, { color: "blue", width: 2.5 });
    if (L.s.exp) P.line(t, S.ses(y, L.s.al), { color: "orange", width: 2 });
    P.legend([{ label: "daily orders", color: "mute" }, { label: w + "-day moving average", color: "blue" }].concat(L.s.exp ? [{ label: "exponential smoothing", color: "orange" }] : []));
    P.hover(h => { const i = Math.round(S.clamp(h.x, 0, 239)); return { x: i, title: "day " + i, rows: [["orders", fmt(y[i], 0)], ["moving average", Number.isNaN(ma[i]) ? "–" : fmt(ma[i], 0), "blue"]] }; });
    const ok = ma.filter(v => !Number.isNaN(v)), dif = ok.slice(1).map((v, i) => Math.abs(v - ok[i])), i0 = ma.findIndex(v => !Number.isNaN(v)), i1 = 239 - i0;
    L.set("rough", fmt(S.mean(dif), 1) + " orders"); L.set("grow", ok.length > 20 ? "+" + fmt(7 * (ma[i1] - ma[i0]) / (i1 - i0), 1) + " orders" : "–");
    L.say(w % 7 === 0 ? `A window of ${w} days covers ${w / 7 === 1 ? "exactly one week" : "exactly " + w / 7 + " weeks"}: each position of the window contains every weekday equally often, so the weekly rhythm cancels and the line shows the growth cleanly. The bump around day 150 stands out as something that does not belong to the usual pattern.` : w === 1 ? "A window of one day is no smoothing at all: the line is the data." : `A window of ${w} days does not match the 7-day rhythm. It contains more weekend days in some positions than in others, so the smoothed line still wobbles from day to day. Try 7, 14 or 21.`);
  },
  read: T`<p>Grey: the raw daily orders. Blue: each day replaced by the average of the days in a window centred on it. The first readout measures how much the blue line still wobbles.</p>`,
  tryit: ["Slide the window from 1 to 14 one step at a time. At which lengths does the wobble disappear?", "Compare windows of 7 and 28 days around day 150. What does the longer window do to the bump?", "Switch on exponential smoothing. Where does its line lag behind the data, and why does a moving average centred on the day not?"],
  shows: T`<p>Smoothing trades noise for detail. A window equal to the length of the cycle removes that cycle completely; a longer window gives a calmer line but blurs real events, and a window centred on the day has no value yet for the most recent days.</p>`
});

SVL.lab("u13-spurious", {
  title: "Two unrelated series that “move together”",
  lead: T`Two share prices, generated independently of each other: 750 trading days each (exercise 13.3). Is there a relationship?`,
  controls: [O("what", "Analyse", [["lev", "the price levels"], ["chg", "the daily changes"]], "lev", { seg: true }), B("again", "New pair of shares", { again: true, primary: true }), B("many", "Test 300 pairs")],
  plots: [{ id: "ts", height: 220, title: "The two series over time" }, { id: "sc", height: 220, title: "One against the other" }],
  cols: 2,
  stats: [["r", "Correlation"], ["t", "t statistic of the slope"], ["p", "p-value (taken at face value)"], ["many", "“Significant” pairs among 300"]],
  init(L) { L.many = null; },
  on: { what(L) { L.many = null; } },
  gen(L) { const r = L.rng, mk = (s0, mu, sd) => { let v = Math.log(s0); return S.range(750, () => { v += r.norm(mu, sd); return Math.exp(v); }); }; return [mk(100, 0.0004, 0.012), mk(50, 0.0003, 0.015)]; },
  sim(L) { L.data = L.def.gen(L); },
  prep(L, d) { return L.s.what === "lev" ? d : d.map(s => s.slice(1).map((v, i) => 100 * (v / s[i] - 1))); },
  actions: { many(L) { let k = 0; for (let i = 0; i < 300; i++) { const d = L.def.prep(L, L.def.gen(L)); if (S.linreg(d[0], d[1]).p1 < 0.05) k++; } L.many = k; } },
  draw(L) {
    const raw = L.data, d = L.def.prep(L, raw), lev = L.s.what === "lev", A = L.P.ts, Sc = L.P.sc, t = S.range(d[0].length), f = S.linreg(d[0], d[1]);
    if (lev) { const a = raw[0].map(v => 100 * v / raw[0][0]), b = raw[1].map(v => 100 * v / raw[1][0]); A.begin([0, 750], [Math.min(...a, ...b) * 0.95, Math.max(...a, ...b) * 1.05], { xlabel: "trading day", ylabel: "price (start = 100)" }); A.line(t, a, { color: "blue", width: 1.6 }).line(t, b, { color: "orange", width: 1.6 }); }
    else { A.begin([0, 750], [-6, 6], { xlabel: "trading day", ylabel: "daily change in %" }); A.line(t, d[0], { color: "blue", width: 1 , alpha: 0.8 }).line(t, d[1], { color: "orange", width: 1, alpha: 0.7 }); }
    A.legend([{ label: "share A", color: "blue" }, { label: "share B", color: "orange" }]);
    Sc.begin([S.min(d[0]), S.max(d[0])], [S.min(d[1]), S.max(d[1])], { xlabel: lev ? "price of A" : "daily change of A in %", ylabel: lev ? "price of B" : "daily change of B in %" });
    Sc.dots(d[0], d[1], { color: "blue", r: 2, alpha: 0.4, ring: false }).line([S.min(d[0]), S.max(d[0])], [f.predict(S.min(d[0])), f.predict(S.max(d[0]))], { color: "orange", width: 2.2 });
    L.set("r", fmt(f.r, 2)); L.set("t", fmt(f.t1, 1)); L.set("p", pval(f.p1)); L.set("many", L.many == null ? "press “Test 300 pairs”" : L.many + " (" + pct(L.many / 300, 0) + ")");
    L.say(lev ? (Math.abs(f.t1) > 2 ? `The regression reports a correlation of ${fmt(f.r, 2)} and a t statistic of ${fmt(f.t1, 0)}, far beyond the usual limit of 2. Yet the two series were generated without any connection. Each merely drifted, and two drifts over the same period line up one way or the other.` : "This pair happens to show no clear relationship. Draw a few more pairs: most of them will.") + (L.many != null ? ` Of 300 independent pairs, ${L.many} came out “significant”, where an honest test would allow about 15.` : "") : `The daily changes show no relationship (correlation ${fmt(f.r, 2)}), which is the truth.` + (L.many != null ? ` Of 300 pairs, ${L.many} came out significant: about the 5 % that chance is entitled to.` : " Test 300 pairs to see that the test now behaves as it should."));
  },
  read: T`<p>Left: both series over time. Right: one dot per day, with the value of share A across and of share B up, and the regression line.</p>`,
  tryit: ["Draw ten pairs. In how many is the t statistic beyond ±2?", "Press “Test 300 pairs” for the price levels, then switch to daily changes and press it again.", "Why do the price levels fool the regression and the changes do not? Think about which of the two are independent from day to day."],
  shows: T`<p>Regression assumes independent observations. The levels of a drifting series are anything but independent, so its t statistics and p-values are meaningless. The changes are close to independent, and there the test tells the truth.</p>`
});

SVL.lab("u13-forecast", {
  title: "Does the clever method beat the naive one?",
  lead: T`Eleven years of monthly retail sales with growth and a Christmas peak (exercise 13.5). The last two years are held back. Four methods forecast them from the first nine.`,
  controls: [O("m", "Method", [["naive", "last value"], ["mean", "average of the past"], ["snaive", "same month last year"], ["hw", "Holt–Winters smoothing"]], "snaive"), B("again", "New history", { again: true })],
  plots: [{ id: "main", height: 270, title: "History, forecast and what really happened" }, { id: "bars", height: 200, title: "Average error over twelve months, from eleven different starting points" }],
  stats: [["mae", "Error of this forecast (MAE)"], ["rel", "Relative to “same month last year”"], ["win", "Best method on average"]],
  fc(y, m, h) {
    const n = y.length;
    if (m === "naive") return S.range(h, () => y[n - 1]);
    if (m === "mean") { const mu = S.mean(y); return S.range(h, () => mu); }
    if (m === "snaive") return S.range(h, k => y[n - 12 + (k % 12)]);
    return S.holtWinters(y.map(Math.log), 12, 0.3, 0.05, 0.3).forecast(h).map(Math.exp);
  },
  sim(L) {
    const r = L.rng, fac = [0.82, 0.80, 0.92, 0.97, 1.0, 0.98, 0.95, 0.93, 1.0, 1.05, 1.22, 1.55]; L.data = S.range(132, t => 200 * Math.pow(1.05, t / 12) * fac[t % 12] * r.lnorm(0, 0.05));
    const ms = ["naive", "mean", "snaive", "hw"], err = { naive: [], mean: [], snaive: [], hw: [] };
    for (let o = 60; o <= 120; o += 6) { const tr = L.data.slice(0, o), te = L.data.slice(o, o + 12); ms.forEach(m => { const f = L.def.fc(tr, m, 12); err[m].push(S.mean(te.map((v, i) => Math.abs(v - f[i])))); }); }
    L.roll = ms.map(m => S.mean(err[m]));
  },
  draw(L) {
    const y = L.data, m = L.s.m, tr = y.slice(0, 108), te = y.slice(108), f = L.def.fc(tr, m, 24), P = L.P.main, yr = S.range(132, i => 2014 + i / 12), Bp = L.P.bars, ms = ["naive", "mean", "snaive", "hw"], names = ["last value", "average of the past", "same month last year", "Holt–Winters"];
    P.begin([2014, 2025], [0, Math.max(...y) * 1.08], { ylabel: "sales in €1,000", xfmt: v => String(Math.round(v)) });
    P.rect(2023, 0, 2025, Math.max(...y) * 1.08, { color: "mute", alpha: 0.18 }).line(yr.slice(0, 108), tr, { color: "ink2", width: 1.6 }).line(yr.slice(108), te, { color: "blue", width: 2 }).line(yr.slice(108), f, { color: "orange", width: 2.4 });
    P.text(2024, Math.max(...y) * 1.03, "held back", { align: "center", size: 11.5 });
    P.legend([{ label: "history used for the forecast", color: "ink2" }, { label: "what really happened", color: "blue" }, { label: "forecast", color: "orange" }]);
    P.hover(h => { const i = Math.round(S.clamp((h.x - 2014) * 12, 0, 131)); return { x: yr[i], title: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i % 12] + " " + Math.floor(yr[i] + 1e-9), rows: [["actual", fmt(y[i], 0), i < 108 ? "ink2" : "blue"]].concat(i >= 108 ? [["forecast", fmt(f[i - 108], 0), "orange"]] : []) }; });
    Bp.begin([-0.6, 3.6], [0, Math.max(...L.roll) * 1.2], { xticks: [0, 1, 2, 3], xnames: names, ylabel: "average error (MAE)" });
    Bp.bars([0, 1, 2, 3], L.roll, { w: 1, maxw: 24, color: ms.map(k => (k === m ? "orange" : "blue")) }); L.roll.forEach((v, i) => Bp.text(i, v, fmt(v, 1), { align: "center", dy: -7, color: "ink" }));
    const mae = S.mean(te.map((v, i) => Math.abs(v - f[i]))), sn = L.def.fc(tr, "snaive", 24), maeS = S.mean(te.map((v, i) => Math.abs(v - sn[i]))), best = L.roll.indexOf(Math.min(...L.roll));
    L.set("mae", fmt(mae, 1)); L.set("rel", "× " + fmt(mae / maeS, 2)); L.set("win", names[best]);
    L.say({ naive: "“Last value” repeats December, the strongest month, for two years: far too high everywhere except in the two Decembers. It ignores the seasonal pattern entirely.", mean: "The average of the past ignores both the growth and the season. It is too low on average and misses every peak.", snaive: "“Same month last year” gets the seasonal shape right at no cost. It misses only the growth, so it runs a little low, and more so in the second year.", hw: `Holt–Winters tracks level, growth and seasonal pattern, each with exponential smoothing. Here its error is ${fmt(mae / maeS, 2)} times that of “same month last year”` + (mae < maeS ? ": it earns its place." : ": on this history it does not beat the benchmark.") }[m] + ` Averaged over eleven starting points, the best method is “${names[best]}”.`);
  },
  read: T`<p>Top: grey is the past that the method was allowed to see, blue what happened afterwards, orange the forecast. Bottom: the same contest repeated from eleven different starting points, one bar per method; lower is better.</p>`,
  tryit: ["Go through the four methods in order. Which features of the series does each one capture?", "Is Holt–Winters better than “same month last year” in this single forecast? On average over eleven starting points?", "Draw a few new histories. Does the ranking of the methods change?"],
  shows: T`<p>A forecast is judged on data it has not seen, against the simplest method that could work. A naive benchmark that respects the season is hard to beat; a good model beats it by capturing the growth as well, and proves it repeatedly, not once.</p>`
});
})();
