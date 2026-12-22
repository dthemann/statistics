/* Unit 9 — Correlation and simple linear regression (notebook 09_correlation_simple_regression.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;

SVL.unit({
  n: 9, part: 3, title: "Correlation and the regression line", short: "Correlation, regression", nb: "09_correlation_simple_regression",
  ask: "Two things move together. How strongly, by how much, and may I predict one from the other?",
  time: [60, 180, 300],
  goals: [
    "read a scatter plot and say what the correlation coefficient does and does not tell you",
    "explain why correlation is not causation, using the idea of a third variable",
    "explain how the least-squares line is found, and interpret its slope and intercept",
    "say what R² measures",
    "tell the uncertainty of the line from the uncertainty of a single prediction",
    "check a regression with a residual plot"
  ],
  html: T`
<h2>The idea: two measurements per case</h2>
<aside class="plain"><p>Until now every case had one number of interest. Now it has two: advertising spend and revenue, temperature and gas demand, living area and price. The natural first step is a [[scatter plot]]: one dot per case, one measurement across, the other up. Two questions follow. <b>Correlation</b> asks how closely the dots follow a line. <b>Regression</b> asks which line, so that you can say “one more unit across goes with so many more units up”.</p></aside>

<h2>Correlation: how closely do the dots follow a line?</h2>
<p>The [[correlation coefficient]], written \(r\), squeezes the answer into one number between −1 and +1. At +1 all dots lie exactly on a rising line; at −1 on a falling line; at 0 there is no linear trend at all.</p>
<div data-formula="u09-r"></div>
<div data-lab="u09-r"></div>
<aside class="trap"><p>The number \(r\) measures only <i>straight-line</i> association. It can be near zero when the relationship is strong but curved, large because of a single far-away point, and misleading when two different groups are mixed. Plot before you compute. For relationships that rise steadily but not in a straight line, the rank-based [[Spearman correlation]] is the more honest summary.</p></aside>

<h2>Correlation is not causation</h2>
<aside class="plain"><p>The more firefighters attend a fire, the greater the damage. Should the city send fewer firefighters? Of course not: big fires cause both. A third variable that drives two others makes them move together although neither influences the other. This is the confounder of week 8 again, now seen in a scatter plot.</p></aside>
<div data-lab="u09-confound"></div>

<h2>The regression line: which line fits best?</h2>
<aside class="plain"><p>Lay a ruler through a cloud of dots. For every dot, measure how far it lies above or below the ruler: that vertical gap is the [[residual]], the part the line fails to explain. The best line is the one that makes these gaps as small as possible overall. “Overall” is made precise by squaring each gap and adding the squares up; the line with the smallest total is the [[least squares]] line.</p></aside>
<div data-lab="u09-ols"></div>
<div data-formula="u09-line"></div>
<aside class="key"><p>Reading a regression line: the [[slope]] says how much the outcome changes, on average, when the predictor is one unit larger. The [[intercept]] is the predicted outcome when the predictor is zero, which is often outside the data and then has no practical meaning. Both are estimates with standard errors and confidence intervals, like every number computed from a sample.</p></aside>

<h2>How much does the line explain? R²</h2>
<div data-formula="u09-r2"></div>
<aside class="trap"><p>\(R^2\) describes how tightly the dots hug the line. It is not a grade for the analysis. A low \(R^2\) with a clear, well-estimated slope can be very useful (small but reliable effects on noisy outcomes). A high \(R^2\) can come from a model that is wrong, as week 13 will show for data that trend over time.</p></aside>

<h2>Two kinds of uncertainty when predicting</h2>
<aside class="plain"><p>A utility models daily gas demand from the outdoor temperature. Two different questions can be asked at, say, 0 °C. “What is the <b>average</b> demand on all days with 0 °C?” Here the only uncertainty is where exactly the line runs. Or: “What will demand be <b>tomorrow</b>, which will have 0 °C?” Tomorrow is one day, and single days scatter around the line. The second range is much wider and never shrinks to nothing, however much data you collect.</p></aside>
<div data-lab="u09-bands"></div>
<div data-formula="u09-pi"></div>
<aside class="trap"><p>A regression line describes the range of data it was fitted to. Far outside that range both bands fan out, and worse, the relationship itself may change shape. Predicting demand at −15 °C from data between −5 and 15 °C assumes the straight line simply continues. That assumption is not in the data.</p></aside>

<h2>Is a straight line the right model? Look at what is left over</h2>
<aside class="plain"><p>If the line captures the pattern, what is left over, the residuals, should look like shapeless noise: no curve, no funnel. Plot the residuals against the fitted values. A bend means the true relationship is curved. A funnel means the scatter grows with the level. Both often disappear after taking logarithms, which also changes the meaning of the slope to “percent per percent”.</p></aside>
<div data-lab="u09-diag"></div>
`,
  work: T`<p><b>Do sales calls drive prescriptions?</b> Across 500 physicians, the number of rep visits last year correlates with the number of prescriptions at \(r = 0.6\). It is tempting to read the slope of the regression line as “each extra visit brings 2 extra prescriptions”.</p>
<ul>
<li>Reps are told to visit physicians with many patients more often. Practice size therefore drives both visits and prescriptions, exactly like fire size drives both firefighters and damage. The raw slope mixes the effect of visiting with the effect of practice size, and it overstates what a visit does.</li>
<li>Comparing physicians of similar size (or adding size to the model, which is next week's topic) usually shrinks the slope considerably. What remains is still not proof of a causal effect: reps also visit physicians they expect to respond.</li>
<li>For forecasting demand in a territory, the prediction band is the relevant one, not the confidence band. A model with \(R^2 = 0.36\) can estimate an average effect well and still be useless for predicting a single physician.</li>
</ul>`,
  quiz: [
    { q: "On 200 summer days, ice-cream sales and the number of drownings in a region are correlated at r = 0.7. What is the most plausible explanation?", options: ["Ice cream causes drownings.", "Drownings cause ice-cream sales.", "Hot weather increases both.", "The correlation is a calculation error."], answer: 2, why: "A third variable, temperature, drives both: on hot days more people buy ice cream and more people swim. Neither influences the other. Comparing days of equal temperature would make the correlation vanish." },
    { q: "A scatter plot shows a perfect U-shape: y is high for small and for large x, low in the middle. What is the correlation coefficient r?", options: ["Close to +1", "Close to −1", "Close to 0", "It cannot be computed."], answer: 2, why: "r measures only straight-line association. A symmetric U has no overall upward or downward trend, so r is near 0 although y depends strongly on x. This is why you plot first." },
    { q: "A regression of flat price (in €1,000) on living area (in m²) gives: price = 40 + 3.2 × area. What does 3.2 mean?", options: ["A flat costs €3,200.", "On average, each additional square metre goes with €3,200 more.", "The correlation is 3.2.", "Flats grow by 3.2 m² a year."], answer: 1, why: "The slope is the average change in the outcome per one-unit change in the predictor: 3.2 thousand euros per square metre. The 40 is the intercept, the (meaningless) predicted price of a flat with zero area." },
    { q: "R² = 0.25 for a regression of exam score on hours studied. Which statement is correct?", options: ["25 % of students passed.", "Studying has no effect.", "A quarter of the differences in scores between students goes along with differences in study time; three quarters is other things.", "The slope is 0.25."], answer: 2, why: "R² is the share of the variation in the outcome that the line accounts for. It says nothing about the size of the slope, and a modest R² is normal when many other influences act on the outcome." },
    { q: "You fit a line to data collected between 10 and 30 °C and use it to predict at 45 °C. What is the main risk?", options: ["The prediction band is slightly too narrow.", "The straight-line relationship may not hold outside the observed range at all.", "R² will fall.", "The residuals become normal."], answer: 1, why: "Extrapolation relies on an assumption the data cannot check: that the pattern continues unchanged beyond where you have observations. The bands widen, but they only reflect uncertainty about a line that may no longer be the right shape." }
  ],
  traps: [
    "Computing a correlation without looking at the scatter plot.",
    "Reading correlation as causation when a third variable could drive both.",
    "Treating R² as a quality score for the model.",
    "Quoting the confidence band when the question is about one new case.",
    "Extrapolating a line beyond the range of the data.",
    "Ignoring a curve or a funnel in the residual plot."
  ],
  terms: [
    ["scatter plot", "A chart with one dot per case, placed according to two measurements: one along the horizontal axis, one along the vertical axis."],
    ["correlation coefficient", "A number between −1 and +1 that measures how closely two variables follow a straight line. Written r. Also called Pearson correlation."],
    ["Spearman correlation", "The correlation computed on the ranks of the values instead of the values themselves. It measures whether one variable tends to rise when the other does, straight line or not, and is not thrown off by extreme values."],
    ["regression line", "The straight line that best describes how the average of one variable changes with another."],
    ["least squares", "The rule for choosing the best line: the one that makes the sum of the squared vertical distances between the dots and the line as small as possible."],
    ["residual", "The vertical distance between an observed value and the value the model predicts for it: what the model leaves unexplained."],
    ["slope", "How much the predicted outcome changes when the predictor increases by one unit."],
    ["intercept", "The predicted outcome when the predictor equals zero: where the line crosses the vertical axis."],
    ["R²", "The share of the variation in the outcome that the model accounts for, between 0 and 1. For a single predictor it equals the correlation squared."],
    ["extrapolation", "Using a model to predict outside the range of the data it was fitted to."],
    ["partial correlation", "The correlation between two variables after the influence of a third has been removed from both."]
  ],
  nbnote: "Sections 1 to 9 add inference for a correlation, the full regression output of statsmodels, and the four standard diagnostic plots.",
  exercises: [
    ["9.1", "Pearson vs. Spearman", "Does advertising spend go with revenue?", "Marketing"],
    ["9.2", "Confounding and partial correlation", "Do firefighters cause damage?", "Public safety"],
    ["9.3", "Fitting and interpreting a regression line", "What is a square metre worth?", "Real estate"],
    ["9.4", "Prediction and extrapolation", "How much gas will the city need tomorrow?", "Energy utility"],
    ["9.5", "Diagnostics and transformation", "Stopping distance of a car", "Road safety"]
  ]
});

SVL.formula("u09-r", {
  title: "The correlation coefficient",
  tex: T`\p{r}{r} \;=\; \frac{1}{\p{n}{n-1}} \p{sum}{\sum_{i=1}^{n}} \p{zx}{\left(\frac{x_i - \bar{x}}{s_x}\right)} \p{zy}{\left(\frac{y_i - \bar{y}}{s_y}\right)}`,
  say: "r equals the average, over all cases, of the product of the two z-scores.",
  parts: [
    ["r", "r", "the correlation coefficient", "Between −1 and +1. The sign gives the direction; the size says how tightly the dots follow a line."],
    ["zx", T`\frac{x_i - \bar{x}}{s_x}`, "z-score of x for case i", "How many standard deviations this case lies above (+) or below (−) the average of x."],
    ["zy", T`\frac{y_i - \bar{y}}{s_y}`, "z-score of y for the same case", "The same for y. If a case is above average on both, or below on both, the product is positive. If it is above on one and below on the other, the product is negative."],
    ["sum", T`\sum`, "add up over all cases", "Mostly positive products give a positive r, mostly negative ones a negative r. If they cancel, r is near 0."],
    ["n", "n-1", "number of cases minus 1", "Turns the sum into an average. Because z-scores have no units, r has none either: it does not matter whether x is in euros or cents."]
  ],
  example: T`<p>Five campaigns. Spend \(x\) (in €1,000): 1, 2, 3, 4, 5. Revenue \(y\) (in €10,000): 2, 4, 5, 4, 5. Averages: 3 and 4. Standard deviations: 1.58 and 1.22.</p>
<p>z-scores of x: −1.26, −0.63, 0, 0.63, 1.26. Of y: −1.63, 0, 0.82, 0, 0.82. Products: 2.07, 0, 0, 0, 1.03. Their sum is 3.10; divided by 4 this gives \(r = 0.77\).</p>
<p>The same five points are the starting position of the regression lab below.</p>`
});
SVL.formula("u09-line", {
  title: "The least-squares line",
  tex: T`\p{yhat}{\hat{y}} \;=\; \p{b0}{b_0} + \p{b1}{b_1}\,\p{x}{x} \qquad \text{with} \qquad \p{b1}{b_1} = \p{r}{r}\,\frac{\p{sy}{s_y}}{\p{sx}{s_x}}, \qquad \p{b0}{b_0} = \bar{y} - \p{b1}{b_1}\,\bar{x}`,
  say: "the predicted y equals the intercept plus the slope times x. The slope equals the correlation times the ratio of the two standard deviations; the intercept makes the line pass through the point of averages.",
  parts: [
    ["yhat", T`\hat{y}`, "the predicted outcome (“y hat”)", "What the line says y should be, on average, for a given x. The hat marks it as an estimate, not an observed value."],
    ["b0", "b_0", "the intercept", "Where the line crosses the vertical axis: the prediction at x = 0."],
    ["b1", "b_1", "the slope", "The change in the prediction per unit of x."],
    ["x", "x", "the predictor", "The value you plug in."],
    ["r", "r", "the correlation", "A weak correlation flattens the line. With r = 0 the best prediction is simply the average of y, whatever x is."],
    ["sy", "s_y", "standard deviation of y", "Converts the unit-free r into units of y …"],
    ["sx", "s_x", "standard deviation of x", "… per unit of x."]
  ],
  example: T`<p>The five campaigns: \(r = 0.775\), \(s_y = 1.225\), \(s_x = 1.581\). Slope: \(0.775 \times 1.225 / 1.581 = 0.60\). Intercept: \(4 - 0.60 \times 3 = 2.2\).</p>
<p>So \(\hat{y} = 2.2 + 0.6\,x\): each additional €1,000 of spend goes with €6,000 more revenue on average. For a spend of 4, the line predicts \(2.2 + 2.4 = 4.6\); the observed value was 4, so that campaign's residual is −0.6.</p>`,
  why: T`<p>Among all possible lines this one has the smallest sum of squared residuals. Squaring is what gives the tidy formula, and it is also why a single far-off point can pull the line strongly towards itself.</p>`
});
SVL.formula("u09-r2", {
  title: "R²: the share of variation explained",
  tex: T`\p{r2}{R^{2}} \;=\; 1 - \frac{\p{res}{\sum (y_i - \hat{y}_i)^2}}{\p{tot}{\sum (y_i - \bar{y})^2}}`,
  say: "R squared equals one minus the squared residuals around the line, divided by the squared distances around the plain average.",
  parts: [
    ["r2", "R^{2}", "R squared", "Between 0 and 1. The share of the differences in y that the line accounts for."],
    ["res", T`\sum (y_i - \hat{y}_i)^2`, "variation left after fitting the line", "The sum of squared residuals: how wrong the line's predictions are in total."],
    ["tot", T`\sum (y_i - \bar{y})^2`, "variation to begin with", "How wrong you would be in total if you ignored x and always predicted the average of y."]
  ],
  example: T`<p>The five campaigns. Around the average (4), the squared distances add up to \(4 + 0 + 1 + 0 + 1 = 6\). Around the line, the residuals are −0.8, 0.6, 1.0, −0.6, −0.2, and their squares add up to 2.4.</p>
<p>\(R^2 = 1 - 2.4/6 = 0.60\). The line removes 60 % of the squared prediction error. Note that \(0.775^2 = 0.60\): with one predictor, \(R^2\) is the correlation squared.</p>`
});
SVL.formula("u09-pi", {
  title: "Uncertainty of a prediction at x₀",
  tex: T`\hat{y}_0 \;\pm\; t^{*} \cdot \p{s}{s}\,\sqrt{\;\p{one}{1} + \p{n}{\frac{1}{n}} + \p{far}{\frac{(x_0 - \bar{x})^2}{\sum (x_i - \bar{x})^2}}\;}`,
  say: "the prediction, plus or minus a multiplier times the residual standard deviation times the square root of: one, plus one over n, plus a term that grows with the distance of x nought from the centre of the data.",
  parts: [
    ["s", "s", "residual standard deviation", "The typical size of a residual: how far single cases scatter around the line."],
    ["one", "1", "the scatter of a single new case", "This term makes it a <i>prediction</i> interval. Leave it out and you get the narrower confidence interval for the average at x₀. It does not shrink with more data."],
    ["n", T`\frac{1}{n}`, "uncertainty about the height of the line", "Shrinks as the sample grows."],
    ["far", T`\frac{(x_0 - \bar{x})^2}{\sum (x_i - \bar{x})^2}`, "uncertainty about the tilt of the line", "Zero at the centre of the data, growing with the square of the distance from it. A small error in the slope matters little near the middle and a lot far out. This term makes both bands fan out."]
  ],
  example: T`<p>The five campaigns: \(s = \sqrt{2.4/3} = 0.89\), \(\bar{x} = 3\), \(\sum (x_i - \bar{x})^2 = 10\), multiplier \(t^{*} = 3.18\) (3 degrees of freedom).</p>
<p>At \(x_0 = 3\): average revenue \(4.0 \pm 3.18 \times 0.89 \times \sqrt{0.2} = 4.0 \pm 1.3\). One new campaign: \(4.0 \pm 3.18 \times 0.89 \times \sqrt{1.2} = 4.0 \pm 3.1\).</p>
<p>At \(x_0 = 8\), far outside the data, the last term is \(25/10 = 2.5\) and the prediction interval becomes \(7.0 \pm 5.5\).</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u09-r", {
  title: "What r sees, and what it misses",
  lead: T`120 cases with two measurements each. Choose a pattern and compare the picture with the two numbers.`,
  controls: [O("pat", "Pattern in the data", [["lin", "straight-line trend"], ["curve", "U-shaped"], ["far", "no trend, plus one far point"], ["mix", "two groups mixed"], ["mono", "rising, but levelling off"]], "lin", { sim: true }), R("r", "Strength of the straight-line trend", -1, 1, 0.05, 0.6, { sim: true }), B("again", "New data", { again: true })],
  plots: [{ id: "main", height: 320, label: "Scatter plot of two variables" }],
  stats: [["r", "Correlation r (Pearson)"], ["rho", "Rank correlation (Spearman)"]],
  on: { pat(L) { L.def.sim(L); } },
  sim(L) {
    const r = L.rng, p = L.s.pat, rr = L.s.r, x = [], y = [], g = [];
    for (let i = 0; i < 120; i++) { let a = r.norm(), b, k = 0;
      if (p === "lin") b = rr * a + Math.sqrt(1 - rr * rr) * r.norm();
      else if (p === "curve") b = a * a - 1 + 0.35 * r.norm();
      else if (p === "far") { b = r.norm(); if (i === 0) { a = 7; b = 7; k = 1; } }
      else if (p === "mix") { k = i % 2; a = a * 0.8 + (k ? 2.2 : -2.2); b = -0.7 * (a - (k ? 2.2 : -2.2)) + 0.6 * r.norm() + (k ? 2.2 : -2.2); }
      else { a = r.unif(-2.5, 2.5); b = 3 * (1 - Math.exp(-(a + 2.5) * 1.3)) - 2 + 0.12 * r.norm(); }
      x.push(a); y.push(b); g.push(k); }
    L.data = { x, y, g };
  },
  draw(L) {
    const { x, y, g } = L.data, P = L.P.main, p = L.s.pat, lim = p === "far" ? 8 : p === "mix" ? 5.5 : 3.6;
    P.begin([-lim, lim], [-lim, lim], { xlabel: "first measurement", ylabel: "second measurement", xgrid: true });
    P.dots(x, y, { color: g.map(k => (k && p !== "far" ? "orange" : k ? "red" : "blue")), shape: g.map(k => (k ? "square" : "circle")), r: g.map(k => (k && p === "far" ? 7 : 3.6)), alpha: 0.75 });
    const f = S.linreg(x, y); P.line([-lim, lim], [f.predict(-lim), f.predict(lim)], { color: "ink2", width: 1.5, dash: [5, 4] });
    P.legend(p === "mix" ? [{ label: "group 1", color: "blue", kind: "circle" }, { label: "group 2", color: "orange", kind: "square" }, { label: "best straight line through all dots", color: "ink2", kind: "dash" }] : [{ label: "one case", color: "blue", kind: "dot" }, { label: "best straight line", color: "ink2", kind: "dash" }]);
    const r = S.cor(x, y), rho = S.spearman(x, y);
    L.set("r", fmt(r, 2)); L.set("rho", fmt(rho, 2));
    const w1 = S.cor(x.filter((_, i) => !g[i]), y.filter((_, i) => !g[i]));
    L.say({ lin: `The dots form a cloud ${Math.abs(r) < 0.15 ? "with no direction" : (r > 0 ? "rising" : "falling") + " to the right"}; r = ${fmt(r, 2)} describes it well. Both correlations agree, as they do for clean straight-line patterns.`, curve: `y depends strongly on x: knowing x pins y down almost exactly. Yet r = ${fmt(r, 2)}, because the left half falls and the right half rises and the two cancel. A correlation near zero does not mean “no relationship”.`, far: `Without the red point the cloud has no trend at all (r = ${fmt(w1, 2)}). One single far-away case lifts the correlation to ${fmt(r, 2)}. The rank correlation, ${fmt(rho, 2)}, is hardly impressed: for ranks the far point is merely “the largest”.`, mix: `Within each group the trend is clearly downward (r = ${fmt(w1, 2)} in group 1). Thrown together, the two groups produce an upward trend, r = ${fmt(r, 2)}, because one group is higher on both measurements. This is Simpson's paradox in a scatter plot.`, mono: `y rises with x throughout, but not along a straight line. Pearson's r = ${fmt(r, 2)} understates how tight the relationship is; Spearman's rank correlation, ${fmt(rho, 2)}, recognises that the order is almost perfectly preserved.` }[p]);
  },
  read: T`<p>Each dot is one case. The dashed line is the best straight line through all of them. The readouts give the ordinary correlation and the rank correlation.</p>`,
  tryit: ["Straight-line trend: slide the strength through −1, 0 and +1. Try to guess r from the picture before you read it.", "Go through the other four patterns. For each, decide first whether you would call the two measurements “related”.", "With “one far point”, draw new data several times. How much does r depend on that one case?"],
  shows: T`<p>The correlation coefficient answers one narrow question: how close are the dots to a straight line? Whether that is the right question, only the picture can tell.</p>`
});

SVL.lab("u09-confound", {
  title: "Do firefighters cause damage?",
  lead: T`300 fires (exercise 9.2). The bigger the fire, the more firefighters are sent and the more damage it does. The firefighters themselves <i>reduce</i> the damage a little.`,
  controls: [R("c", "How strongly fire size drives both", 0, 1, 0.05, 0.9, { sim: true, fmt: v => (v === 0 ? "not at all" : v < 0.5 ? "weakly" : v < 0.85 ? "clearly" : "strongly") }), C("col", "Colour the fires by size", false), B("again", "New fires", { again: true })],
  plots: [{ id: "main", height: 320, label: "Damage against number of firefighters for 300 fires" }],
  stats: [["r", "Correlation, all fires"], ["rp", "Correlation among fires of equal size"], ["b", "Slope, all fires (damage per firefighter)"], ["bp", "Slope among fires of equal size"]],
  sim(L) { const r = L.rng, c = L.s.c, n = 300, size = [], ff = [], dmg = []; for (let i = 0; i < n; i++) { const s = r.norm(), f = 12 + 5 * (c * s + Math.sqrt(1 - c * c) * r.norm()), d = 60 + 28 * c * s * 1.6 - 1.2 * (f - 12) + 12 * r.norm(); size.push(s); ff.push(Math.max(1, f)); dmg.push(Math.max(2, d)); } L.data = { size, ff, dmg }; },
  draw(L) {
    const { size, ff, dmg } = L.data, P = L.P.main, cls = size.map(s => (s < -0.43 ? 0 : s < 0.43 ? 1 : 2)), cols = ["blue", "orange", "aqua"], shp = ["circle", "square", "triangle"], names = ["small fires", "medium fires", "large fires"];
    P.begin([0, 28], [0, Math.max(160, S.max(dmg) + 5)], { xlabel: "firefighters sent", ylabel: "damage in €1,000" });
    P.dots(ff, dmg, { color: L.s.col ? cls.map(k => cols[k]) : "blue", shape: L.s.col ? cls.map(k => shp[k]) : "circle", r: 3.6, alpha: 0.7 });
    const all = S.linreg(ff, dmg); P.line([1, 27], [all.predict(1), all.predict(27)], { color: "ink", width: 2 });
    if (L.s.col) for (let k = 0; k < 3; k++) { const xi = ff.filter((_, i) => cls[i] === k), yi = dmg.filter((_, i) => cls[i] === k), f = S.linreg(xi, yi), a = S.min(xi), b2 = S.max(xi); P.line([a, b2], [f.predict(a), f.predict(b2)], { color: cols[k], width: 2.5 }); }
    P.legend(L.s.col ? names.map((nm, k) => ({ label: nm, color: cols[k], kind: shp[k] })).concat([{ label: "line through all fires", color: "ink" }]) : [{ label: "one fire", color: "blue", kind: "dot" }, { label: "line through all fires", color: "ink" }]);
    const X = ff.map((f, i) => [1, f, size[i]]), m = S.ols(X, dmg), rf = S.ols(size.map(s => [1, s]), ff).resid, rd = S.ols(size.map(s => [1, s]), dmg).resid;
    L.set("r", fmt(all.r, 2)); L.set("rp", fmt(S.cor(rf, rd), 2)); L.set("b", (all.b1 >= 0 ? "+" : "−") + fmt(Math.abs(all.b1), 1) + " k€"); L.set("bp", (m.b[1] >= 0 ? "+" : "−") + fmt(Math.abs(m.b[1]), 1) + " k€");
    L.say(all.b1 > 0.3 && m.b[1] < 0 ? `Across all fires, each extra firefighter goes with €${fmt(all.b1 * 1000, 0)} <b>more</b> damage. Among fires of the same size, each extra firefighter goes with €${fmt(-m.b[1] * 1000, 0)} <b>less</b> damage, which is the truth built into this simulation (−€1,200). The sign flips because fire size pushes both numbers up together.` : L.s.c < 0.1 ? `With fire size playing no role, both comparisons show the true effect: more firefighters, less damage (about −€${fmt(-m.b[1] * 1000, 0)} each).` : `Fire size now drives both numbers only weakly. The line through all fires no longer rises steeply, but it is still not the truth: it says ${all.b1 >= 0 ? "+" : "−"}€${fmt(Math.abs(all.b1) * 1000, 0)} per firefighter, while the comparison of fires of equal size says ${m.b[1] >= 0 ? "+" : "−"}€${fmt(Math.abs(m.b[1]) * 1000, 0)} (truth: −€1,200). A weak common cause hides an effect without turning it round.`);
  },
  read: T`<p>Each dot is one fire. The black line is the regression line through all of them. With colouring on, the three coloured lines are regression lines within small, medium and large fires.</p>`,
  tryit: ["Look at the uncoloured plot. Which way does the line run? Then tick the colouring.", "Slide the influence of fire size down to “not at all”. Which way does the black line run now?", "The councillor wants to send fewer firefighters. What would actually happen to the damage?"],
  shows: T`<p>A third variable that drives both measurements can create a correlation, hide one, or reverse its sign. Comparing like with like, here fires of equal size, removes its influence. That only works for third variables you know about and have measured.</p>`
});

SVL.lab("u09-ols", {
  title: "Find the best line by hand", simulated: false,
  lead: T`Five campaigns: spend across, revenue up. Set the line with the two sliders and try to make the total area of the squares as small as you can. You can also <b>drag the dots</b>.`,
  controls: [R("b0", "Intercept: height of the line at 0", -2, 6, 0.1, 0.8), R("b1", "Slope: rise per unit", -0.6, 1.6, 0.02, 1), B("snap", "Snap to the best line", { primary: true }), B("reset", "Reset the dots")],
  plots: [{ id: "main", height: 400, label: "Five data points with an adjustable line and squared residuals drawn as squares" }],
  stats: [["sse", "Total area of the squares"], ["min", "Smallest possible"], ["r2", "R² of your line"], ["best", "Best line"]],
  init(L) { L.x0 = [1, 2, 3, 4, 5]; L.y0 = [2, 4, 5, 4, 5]; L.x = L.x0.slice(); L.y = L.y0.slice(); },
  actions: { snap(L) { const f = S.linreg(L.x, L.y); L.ctl.b0.set(Math.round(S.clamp(f.b0, -2, 6) * 10) / 10); L.ctl.b1.set(Math.round(S.clamp(f.b1, -0.6, 1.6) * 50) / 50); }, reset(L) { L.x = L.x0.slice(); L.y = L.y0.slice(); } },
  draw(L) {
    const { x, y } = L, { b0, b1 } = L.s, P = L.P.main, f = S.linreg(x, y), pred = v => b0 + b1 * v;
    P.begin([0, 10.5], [0, 1], { equal: true, yaxis: false, xlabel: "advertising spend in €1,000 (the vertical scale uses the same unit length)", grid: false });
    const ymax = P.yd[1];
    x.forEach((v, i) => { const e = y[i] - pred(v); if (Math.abs(e) > 0.01) P.rect(v, Math.min(y[i], pred(v)), v + Math.abs(e), Math.max(y[i], pred(v)), { color: "orange", alpha: 0.2, stroke: "orange" }); });
    P.line([0, 10.5], [pred(0), pred(10.5)], { color: "blue", width: 2.5 }).line([0, 10.5], [f.predict(0), f.predict(10.5)], { color: "ink2", width: 1.2, dash: [4, 4] });
    x.forEach((v, i) => P.seg(v, y[i], v, pred(v), { color: "orange", width: 2 }));
    P.dots(x, y, { color: "ink", r: 6.5 });
    for (let k = 1; k <= Math.floor(ymax); k++) P.textPx(P.m.l - 6, P.Y(k), String(k), { align: "right", base: "middle", size: 11.5 });
    P.legend([{ label: "your line", color: "blue" }, { label: "residual: gap between dot and line", color: "orange" }, { label: "its square", color: "orange", kind: "area" }, { label: "least-squares line", color: "ink2", kind: "dash" }]);
    P.drag({ hit: p => { let b = null, bd = 18; x.forEach((v, i) => { const d = Math.hypot(P.X(v) - p.px, P.Y(y[i]) - p.py); if (d < bd) { bd = d; b = i; } }); return b; }, move: (i, p) => { x[i] = Math.round(S.clamp(p.x, 0.2, 10.3) * 10) / 10; y[i] = Math.round(S.clamp(p.y, 0.1, ymax - 0.1) * 10) / 10; L.redraw(); } });
    const sse = S.sum(x.map((v, i) => (y[i] - pred(v)) ** 2)), tot = S.sum(y.map(v => (v - S.mean(y)) ** 2));
    L.set("sse", fmt(sse, 2)); L.set("min", fmt(f.rss, 2)); L.set("r2", tot > 0 ? fmt(1 - sse / tot, 2) : "–"); L.set("best", "ŷ = " + fmt(f.b0, 2) + " + " + fmt(f.b1, 2) + " x");
    L.say(sse < f.rss * 1.02 + 0.005 ? `You are at the minimum: no other line has a smaller total area than ${fmt(f.rss, 2)}. This is the least-squares line.` : `Your squares add up to ${fmt(sse, 2)}; the best possible is ${fmt(f.rss, 2)}. ` + (1 - sse / tot < 0 ? "Your line is currently worse than a flat line at the average of y, which is why R² is negative." : "Change the slope and the intercept in turn, and watch which squares grow and which shrink."));
  },
  read: T`<p>Black dots: the data. Blue line: your line. Each orange stroke is a residual, the vertical gap between a dot and your line, and the square on it shows its squared size. The dashed line is the answer.</p>`,
  tryit: ["Find the best line with the sliders alone before pressing the button. How close did you get?", "Snap to the best line, then drag the right-most dot far up. How much does the dashed line follow it? Now do the same with the middle dot.", "Can you find a line with a smaller total area than the dashed one?"],
  shows: T`<p>“Best” has a precise meaning: smallest total squared residual. Because of the squaring, points far from the others in the horizontal direction have great leverage over the line.</p>`
});

SVL.lab("u09-bands", {
  title: "The average day and tomorrow",
  lead: T`Daily gas demand against outdoor temperature (exercise 9.4). The dark band shows where the <i>line</i> may run; the pale band shows where <i>single days</i> fall.`,
  controls: [R("n", "Days of data", 8, 300, 1, 40, { sim: true }), R("sd", "Day-to-day scatter", 10, 120, 5, 60, { sim: true, unit: "MWh" }), R("x0", "Temperature to predict for", -15, 25, 0.5, 0, { unit: "°C" }), B("again", "New data", { again: true })],
  plots: [{ id: "main", height: 330, label: "Gas demand against temperature with regression line, confidence band and prediction band" }],
  stats: [["yh", "Predicted demand"], ["ci", "Average of such days (95 %)"], ["pi", "One such day (95 %)"], ["b", "Slope"]],
  sim(L) { const r = L.rng, x = S.range(L.s.n, () => r.unif(-5, 15)); L.data = { x, y: x.map(v => 900 - 35 * v + r.norm(0, L.s.sd)) }; },
  draw(L) {
    const { x, y } = L.data, x0 = L.s.x0, f = S.linreg(x, y), q = f.tcrit(0.95), P = L.P.main, xs = S.linspace(-15, 25, 80);
    P.begin([-15, 25], [-100, 1700], { xlabel: "mean outdoor temperature in °C", ylabel: "gas demand in MWh" });
    P.rect(-15, -100, -5, 1700, { color: "mute", alpha: 0.16 }).rect(15, -100, 25, 1700, { color: "mute", alpha: 0.16 });
    P.band(xs, xs.map(v => f.predict(v) - q * f.sePred(v)), xs.map(v => f.predict(v) + q * f.sePred(v)), { color: "blue", alpha: 0.12 }).band(xs, xs.map(v => f.predict(v) - q * f.seMean(v)), xs.map(v => f.predict(v) + q * f.seMean(v)), { color: "blue", alpha: 0.4 });
    P.line(xs, xs.map(f.predict), { color: "blue" }).dots(x, y, { color: "ink2", r: 2.8, alpha: 0.7 });
    const yh = f.predict(x0), cm = q * f.seMean(x0), pm = q * f.sePred(x0);
    P.vbar(x0, yh - pm, yh + pm, { color: "orange", width: 2, cap: 6 }).vbar(x0, yh - cm, yh + cm, { color: "orange", width: 6, cap: 0, mid: yh, r: 5 });
    P.text(-10, 1640, "no data here", { align: "center", size: 11.5 }).text(20, 1640, "no data here", { align: "center", size: 11.5 });
    P.legend([{ label: "regression line", color: "blue" }, { label: "confidence band: the average at each temperature", color: "blue", kind: "rect" }, { label: "prediction band: single days", color: "blue", kind: "area" }, { label: "your prediction", color: "orange", kind: "line" }]);
    P.hover(h => ({ x: h.x, title: fmt(h.x, 1) + " °C", rows: [["predicted demand", fmt(f.predict(h.x), 0) + " MWh", "blue"], ["average of such days ±", fmt(q * f.seMean(h.x), 0)], ["one such day ±", fmt(q * f.sePred(h.x), 0)]] }));
    L.set("yh", fmt(yh, 0) + " MWh"); L.set("ci", fmt(yh - cm, 0) + " to " + fmt(yh + cm, 0)); L.set("pi", fmt(yh - pm, 0) + " to " + fmt(yh + pm, 0)); L.set("b", fmt(f.b1, 1) + " MWh per °C");
    const out = x0 < -5 || x0 > 15;
    L.say(`At ${fmt(x0, 1)} °C the line predicts ${fmt(yh, 0)} MWh. The average demand of all such days is known to within ±${fmt(cm, 0)}; the demand of one particular day only to within ±${fmt(pm, 0)}. ` + (out ? "<b>This temperature lies outside the data.</b> Both ranges widen, and they still assume that the straight line continues unchanged, which nobody has observed." : "More data would narrow the first range towards zero. The second can never fall below about ±" + fmt(1.96 * f.s, 0) + ", the scatter of single days."));
  },
  read: T`<p>Grey dots: past days. Blue line: the fitted relationship. Dark band: where the true line plausibly runs. Pale band: where 95 % of single days are expected. The orange marks show both ranges at the temperature you chose. The grey zones left and right contain no data.</p>`,
  tryit: ["Raise the days of data from 40 to 300. Which band shrinks, which hardly changes?", "Slide the prediction temperature from 5 °C out to −15 °C. How does each range change?", "With only 8 days of data, draw new data several times. How much does the line swing?"],
  shows: T`<p>More data make the line more certain but do not make individual days more predictable. And both bands only describe uncertainty within the model; outside the range of the data the model itself is a guess.</p>`
});

SVL.lab("u09-diag", {
  title: "What the leftovers reveal",
  lead: T`Stopping distance of a car against its speed (exercise 9.5). Fit three different models and look at the residuals each one leaves.`,
  controls: [O("model", "Model", [["line", "straight line"], ["quad", "curve (adds speed squared)"], ["log", "straight line after taking logs of both"]], "line", { seg: true }), B("again", "New test drives", { again: true })],
  plots: [{ id: "fit", height: 280, title: "Data and fitted model" }, { id: "res", height: 280, title: "Residuals against fitted values" }],
  cols: 2,
  stats: [["r2", "R²"], ["trend", "Bend left in the residuals"], ["fun", "Scatter at high vs low fitted values"]],
  sim(L) { const r = L.rng, v = S.range(90, () => r.unif(20, 160)); L.data = { v, d: v.map(s => (0.28 * s + 0.0062 * s * s) * Math.exp(r.norm(0, 0.13))) }; },
  draw(L) {
    const { v, d } = L.data, m = L.s.model, A = L.P.fit, Bp = L.P.res, xs = S.linspace(20, 160, 80);
    let fitted, resid, curve, r2, ylab;
    if (m === "line") { const f = S.ols(v.map(s => [1, s]), d); fitted = f.fitted; resid = f.resid; curve = xs.map(s => f.b[0] + f.b[1] * s); r2 = f.r2; ylab = "residual in metres"; }
    else if (m === "quad") { const f = S.ols(v.map(s => [1, s, s * s / 100]), d); fitted = f.fitted; resid = f.resid; curve = xs.map(s => f.b[0] + f.b[1] * s + f.b[2] * s * s / 100); r2 = f.r2; ylab = "residual in metres"; }
    else { const f = S.ols(v.map(s => [1, Math.log(s)]), d.map(Math.log)); fitted = f.fitted; resid = f.resid; curve = xs.map(s => Math.exp(f.b[0] + f.b[1] * Math.log(s))); r2 = f.r2; ylab = "residual on the log scale"; L.slope = f.b[1]; }
    A.begin([10, 170], [0, Math.max(...d) * 1.05], { xlabel: "speed in km/h", ylabel: "stopping distance in metres" }); A.line(xs, curve, { color: "orange", width: 2.5 }).dots(v, d, { color: "blue", r: 3.2, alpha: 0.7 });
    A.legend([{ label: "one test drive", color: "blue", kind: "dot" }, { label: "fitted model", color: "orange" }]);
    const fl = S.min(fitted), fh = S.max(fitted), rl = Math.max(...resid.map(Math.abs)) * 1.15;
    Bp.begin([fl - (fh - fl) * 0.05, fh + (fh - fl) * 0.05], [-rl, rl], { xlabel: m === "log" ? "fitted value (log of metres)" : "fitted value in metres", ylabel: ylab });
    Bp.hline(0, { dash: false, color: "ink2" }).dots(fitted, resid, { color: "blue", r: 3.2, alpha: 0.7 });
    const ord = S.range(fitted.length).sort((a, b) => fitted[a] - fitted[b]), sm = [], sx = []; for (let i = 0; i + 18 <= ord.length; i += 6) { const idx = ord.slice(i, i + 18); sx.push(S.mean(idx.map(k => fitted[k]))); sm.push(S.mean(idx.map(k => resid[k]))); }
    Bp.line(sx, sm, { color: "orange", width: 2.5 }); Bp.legend([{ label: "residual of one test drive", color: "blue", kind: "dot" }, { label: "local average of the residuals", color: "orange" }]);
    const third = Math.floor(ord.length / 3), sdl = S.sd(ord.slice(0, third).map(k => resid[k])), sdh = S.sd(ord.slice(-third).map(k => resid[k])), bend = (Math.max(...sm) - Math.min(...sm)) / S.sd(resid);
    L.set("r2", fmt(r2, 3)); L.set("trend", bend > 1.2 ? "clear" : bend > 0.7 ? "slight" : "none"); L.set("fun", "× " + fmt(sdh / sdl, 1));
    L.say(m === "line" ? `R² is ${fmt(r2, 2)}, which sounds excellent. But the residual plot has a bend: the line predicts too little at low and high speeds and too much in between. And the dots fan out: the scatter at long distances is ${fmt(sdh / sdl, 1)} times that at short ones. The straight line is the wrong shape.` : m === "quad" ? `The squared term removes the bend: braking distance grows with the square of the speed, as physics says. The fan remains (scatter × ${fmt(sdh / sdl, 1)} from left to right), so standard errors from this model would still be unreliable.` : `After taking logs of both variables the fan is gone, ` + (bend > 0.7 ? "and most of the bend. A slight one remains, because stopping distance is a sum (reaction distance grows with the speed, braking distance with its square) and not an exact power of the speed." : "and no bend is visible.") + ` The slope on the log scale is ${fmt(L.slope, 2)}: a 1 % higher speed goes with a ${fmt(L.slope, 2)} % longer stopping distance, between the 1 % of pure reaction and the 2 % of pure braking.`);
  },
  read: T`<p>Left: the data with the fitted model. Right: for each test drive, how far the observation lies above or below the model, plotted against what the model predicted. The orange line follows the local average of the residuals; for a good model it stays flat at zero.</p>`,
  tryit: ["Straight line: describe the shape of the orange line on the right, and how the vertical spread of the dots changes from left to right.", "Switch to the curve. Which of the two problems is solved?", "Switch to the log model. What does its slope mean in words?"],
  shows: T`<p>A high R² does not show that the model has the right shape. The residual plot does: a bend calls for a curve or a transformation, a funnel for a transformation or for robust standard errors (week 10).</p>`
});
})();
