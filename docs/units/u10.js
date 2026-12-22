/* Unit 10 — Multiple regression (notebook 10_multiple_regression.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;

SVL.unit({
  n: 10, part: 3, title: "Several influences at once", short: "Multiple regression", nb: "10_multiple_regression",
  ask: "Many things affect the outcome. How do I separate them, and how do I avoid fooling myself?",
  time: [60, 180, 300],
  goals: [
    "read a coefficient of a multiple regression as “holding the other variables fixed”",
    "explain why a coefficient changes, or flips sign, when another variable is added",
    "use yes/no variables and interactions in a regression",
    "recognise when predictors overlap so much that their separate effects cannot be told apart",
    "explain overfitting and how cross-validation exposes it",
    "say what ridge and lasso regression do, and why"
  ],
  html: T`
<h2>The idea: all else being equal</h2>
<aside class="plain"><p>A house price depends on area, number of bedrooms, age, location. Last week's line used one predictor and silently lumped everything else into “noise”. [[Multiple regression]] puts several predictors into the model at once. Each one gets its own coefficient, and that coefficient answers a sharper question: <b>if two houses are the same in every other respect in the model, and differ by one unit in this predictor, how much do their prices differ on average?</b></p></aside>
<div data-formula="u10-model"></div>
<p>Regression has two quite different uses. One is <b>prediction</b>: get the outcome right, never mind why. The other is <b>explanation</b>: estimate the effect of one particular variable while accounting for the others. The traps differ, and this unit visits both.</p>

<h2>Why coefficients change when you add a variable</h2>
<aside class="plain"><p>Ask how much an extra bedroom adds to the price of a house. Compare houses by bedrooms alone, and each bedroom seems to be worth €75,000. But houses with more bedrooms are also larger. Compare houses <i>of the same size</i>, and an extra bedroom turns out to <i>lower</i> the price by €11,000: the same area cut into more, smaller rooms. Neither number is a mistake. They answer different questions. The first one credits bedrooms with everything that travels along with them.</p></aside>
<div data-predict="u10-p1"></div>
<div data-lab="u10-ovb"></div>
<div data-formula="u10-ovb"></div>
<aside class="trap"><p>“Adjust for everything you can measure” is not a safe rule either. Adjusting for a common cause of predictor and outcome (a confounder) removes bias. Adjusting for something that lies <i>on the path</i> from the predictor to the outcome removes part of the very effect you want to measure. The data cannot tell you which is which; your understanding of the subject must. Week 15 treats this properly.</p></aside>

<h2>Yes/no predictors and interactions</h2>
<aside class="plain"><p>Regression needs numbers, so a category with two values is coded as 0 and 1; such a variable is called a [[dummy variable]]. Its coefficient is simply the difference between the two groups, with the other predictors held fixed: it shifts the whole line up or down. If you suspect that the <i>slope</i> differs between the groups as well, you add an [[interaction term]], which lets the line tilt.</p></aside>
<div data-lab="u10-dummy"></div>

<h2>When predictors tell the same story: multicollinearity</h2>
<aside class="plain"><p>A marketing department always raises and lowers its TV and online budgets together. Sales respond. Which channel did it? If the two budgets always move in step, the data simply cannot say: any combination of the two effects that adds up to the same total fits equally well. The estimates for the individual channels become wildly uncertain, even though their combined effect, and the model's predictions, are perfectly stable. This overlap between predictors is called [[multicollinearity]].</p></aside>
<div data-lab="u10-collin"></div>
<div data-formula="u10-vif"></div>

<h2>Overfitting: when the model learns the noise</h2>
<aside class="plain"><p>Give a model enough flexibility and it will pass through every data point. That looks like a perfect fit, and it is worthless: the model has memorised the accidental ups and downs of this particular sample, which will not repeat. This is [[overfitting]]. The only honest test of a model is how well it predicts data it has <b>not seen</b>.</p></aside>
<p>[[Cross-validation]] makes that test with the data you have. Hide part of the data, fit the model on the rest, predict the hidden part, and measure the error. Repeat with a different part hidden each time. The average error is an estimate of how the model would do on new data.</p>
<div data-lab="u10-overfit"></div>

<h2>Regularisation: a leash for the coefficients</h2>
<aside class="plain"><p>With many predictors and limited data, ordinary regression overfits: coefficients take on large values to chase noise. [[Regularisation]] adds a penalty for large coefficients to the least-squares criterion. The model must now pay for every bit of coefficient it uses, so it only uses what clearly improves the fit. Two versions are common. <b>Ridge</b> shrinks all coefficients smoothly towards zero. <b>Lasso</b> shrinks them and sets the weakest ones exactly to zero, which also selects variables.</p></aside>
<div data-formula="u10-ridge"></div>
<div data-lab="u10-ridge"></div>
<aside class="trap"><p>After a method has chosen its variables by looking at the data (lasso, stepwise selection, or an analyst trying models until one “works”), the usual p-values and confidence intervals for the survivors are too optimistic. They were computed as if the model had been fixed in advance.</p></aside>
`,
  work: T`<p><b>Which promotional channel works?</b> A marketing-mix model regresses monthly sales per territory on rep visits, e-mails, events and samples.</p>
<ul>
<li><b>Multicollinearity.</b> In a launch year every channel is turned up at once. The model can estimate the combined effect of promotion well and the split between channels badly. Wide intervals on single channels are the honest answer; the remedy is variation that breaks the pattern, such as territories or months where one channel was deliberately changed alone.</li>
<li><b>Omitted variables.</b> Territories with high potential receive more of everything and would sell more anyway. Leave potential out and promotion is credited with its effect, as bedrooms were credited with the effect of area.</li>
<li><b>Interaction.</b> A visit may work better where an event was held shortly before. That is an interaction term, and it needs much more data to estimate than a main effect.</li>
<li><b>Overfitting.</b> With 36 months and 15 candidate predictors, a model can fit the past beautifully and forecast poorly. Judge it on months it has not seen.</li>
</ul>`,
  quiz: [
    { q: "In a regression of salary on years of experience and job level, the coefficient of experience is 0.9 (in €1,000). What does it mean?", options: ["Every employee earns €900.", "Comparing employees at the same job level, one more year of experience goes with €900 more salary on average.", "Experience explains 90 % of salary.", "One more year of experience always leads to a promotion."], answer: 1, why: "Each coefficient in a multiple regression compares cases that are equal on the other predictors in the model. Here: same job level, one year apart." },
    { q: "A regression of sales on advertising gives a slope of 5. After adding “season” to the model, the slope drops to 2. What is the most likely reason?", options: ["A calculation error.", "Advertising is concentrated in the high season, and the first model credited advertising with part of the seasonal effect.", "Season has no influence.", "Adding variables always lowers slopes."], answer: 1, why: "Season is related to both advertising and sales. Left out, its effect is attributed to advertising. This is omitted-variable bias. Slopes can move in either direction when a correlated variable is added." },
    { q: "Two predictors are correlated at 0.98. What do you expect from a regression that contains both?", options: ["Very precise estimates for each.", "Unstable coefficients with large standard errors for each, but reliable predictions.", "The regression cannot be computed.", "An R² of zero."], answer: 1, why: "The data hardly contain cases where one predictor changes without the other, so their separate effects cannot be pinned down. Their joint effect, and hence predictions within the range of the data, remain well determined." },
    { q: "A model with 40 predictors has R² = 0.95 on the data it was fitted to and R² = 0.30 on new data. What happened?", options: ["The new data are wrong.", "The model overfitted: it learned noise specific to the first data set.", "The model is underfitted.", "R² cannot be computed on new data."], answer: 1, why: "A large gap between performance on the fitting data and on new data is the signature of overfitting. Performance on unseen data is the number that counts." },
    { q: "What is the practical difference between ridge and lasso regression?", options: ["There is none.", "Ridge shrinks all coefficients but keeps them non-zero; lasso can set some exactly to zero and so drops variables.", "Lasso needs no data.", "Ridge only works with one predictor."], answer: 1, why: "Both penalise large coefficients. The ridge penalty (squares) shrinks smoothly; the lasso penalty (absolute values) produces exact zeros, so it performs variable selection as a by-product." }
  ],
  traps: [
    "Reading a coefficient without “holding the other predictors fixed”.",
    "Being surprised that a coefficient changes when a correlated predictor is added or removed.",
    "Adjusting for a variable that lies on the causal path between predictor and outcome.",
    "Interpreting individual coefficients of highly correlated predictors.",
    "Judging a model by how well it fits the data it was built on.",
    "Trusting p-values after the variables were selected using the same data."
  ],
  terms: [
    ["multiple regression", "A regression with several predictors. Each coefficient describes the average change in the outcome per unit of its predictor when the other predictors are held fixed."],
    ["coefficient", "The number a predictor is multiplied by in a regression model: the estimated change in the outcome per unit of that predictor."],
    ["omitted-variable bias", "The distortion of a coefficient that arises when a variable related to both the predictor and the outcome is left out of the model."],
    ["dummy variable", "A variable coded 0 or 1 to represent a category, such as smoker yes/no. Its coefficient is the difference between the two groups."],
    ["interaction term", "The product of two predictors, added to a model so that the effect of one can depend on the value of the other."],
    ["multicollinearity", "Strong correlation among predictors. It makes their individual coefficients uncertain, because the data cannot separate their effects."],
    ["variance inflation factor", "A number that says how much the variance of a coefficient is inflated because its predictor overlaps with the others. 1 means no overlap; above about 5 to 10 is considered serious. Short: VIF."],
    ["overfitting", "Fitting the random peculiarities of one data set instead of the underlying pattern, so that the model looks good on that data and predicts new data badly."],
    ["cross-validation", "Estimating how well a model predicts new data by repeatedly fitting it on part of the data and testing it on the part left out."],
    ["regularisation", "Adding a penalty for large coefficients when fitting a model, to prevent overfitting. Ridge and lasso are the two standard forms."],
    ["robust standard errors", "Standard errors computed in a way that stays valid when the scatter around the regression line is not the same everywhere."]
  ],
  nbnote: "Sections 1 to 8 add model comparison (adjusted R², nested F-tests, AIC), influential points, unequal variance with robust standard errors, and the diabetes data set.",
  exercises: [
    ["10.1", "Partial effects and omitted-variable bias", "What drives house prices?", "Real-estate valuation"],
    ["10.2", "Dummy variables, adjustment and interactions", "A pay-gap audit", "HR analytics"],
    ["10.3", "Multicollinearity", "Which advertising channel works?", "Marketing-mix modelling"],
    ["10.4", "Heteroscedasticity, log-transformation and interaction", "Modelling medical insurance charges", "Actuarial pricing"],
    ["10.5", "Overfitting and regularisation", "Predicting diabetes progression (real data)", "Medical prognosis"]
  ]
});

SVL.predict("u10-p1", { q: "Houses with more bedrooms sell for more. You now compare only houses of exactly the same living area. What do you expect for the effect of one extra bedroom?", options: ["Still strongly positive: bedrooms are valuable.", "About zero or even negative: the same area is only divided differently.", "Exactly the same as before.", "It cannot be estimated."], answer: 1, why: "Most of the “value of a bedroom” was really the value of the extra area that comes with it. At a fixed area, more bedrooms mean smaller rooms. In the notebook's data the coefficient goes from +75 to −11 (thousand euros)." });

SVL.formula("u10-model", {
  title: "The multiple regression model",
  tex: T`\p{y}{y} \;=\; \p{b0}{\beta_0} + \p{b1}{\beta_1}\,\p{x1}{x_1} + \p{b2}{\beta_2}\,\p{x2}{x_2} + \dots + \p{bk}{\beta_k}\,\p{xk}{x_k} + \p{e}{\varepsilon}`,
  say: "the outcome equals an intercept, plus a coefficient times each predictor, plus an error.",
  parts: [
    ["y", "y", "the outcome", "What you want to explain or predict, for example the price of a house."],
    ["b0", T`\beta_0`, "the intercept", "The predicted outcome when all predictors are zero. Often outside the data and not meaningful by itself."],
    ["b1", T`\beta_1`, "coefficient of the first predictor", "The average change in y when x₁ is one unit higher and all other predictors stay the same. Greek, because it is the true, unknown value; the estimate from data is written b₁ or β̂₁."],
    ["x1", "x_1", "the first predictor", "For example living area in m². The small number is only a label."],
    ["b2", T`\beta_2`, "coefficient of the second predictor", "The same for x₂, holding x₁ and the rest fixed."],
    ["x2", "x_2", "the second predictor", "For example the number of bedrooms."],
    ["bk", T`\beta_k`, "coefficient of the last predictor", "There are k predictors in all."],
    ["xk", "x_k", "the last predictor", "The dots stand for all the predictors in between."],
    ["e", T`\varepsilon`, "the error (“epsilon”)", "Everything that affects y and is not in the model: unmeasured influences and pure chance. It is what the residuals estimate."]
  ],
  example: T`<p>Exercise 10.1, fitted to 400 houses (prices in €1,000): \(\widehat{\text{price}} = 111 + 2.97 \cdot \text{area} - 11.2 \cdot \text{bedrooms} - 0.85 \cdot \text{age} - 6.4 \cdot \text{distance} + 26.8 \cdot \text{garage}\).</p>
<p>A 140 m² house with 4 bedrooms, 20 years old, 5 km from the centre, with a garage (garage = 1): \(111 + 416 - 45 - 17 - 32 + 27 = 460\), so about €460,000.</p>
<p>Reading one coefficient: among houses equal in bedrooms, age, distance and garage, each extra square metre goes with €2,970 more.</p>`
});
SVL.formula("u10-ovb", {
  title: "What happens when a variable is left out",
  tex: T`\p{short}{b_1^{\text{short}}} \;=\; \p{b1}{b_1} \;+\; \p{b2}{b_2} \cdot \p{d}{\delta}`,
  say: "the coefficient in the short model equals the coefficient in the full model, plus the effect of the omitted variable times the amount by which the omitted variable changes along with the predictor.",
  parts: [
    ["short", T`b_1^{\text{short}}`, "coefficient when x₂ is left out", "What you get from the model with only x₁."],
    ["b1", "b_1", "coefficient with x₂ in the model", "The effect of x₁ with x₂ held fixed."],
    ["b2", "b_2", "effect of the omitted variable", "How much the outcome changes per unit of x₂."],
    ["d", T`\delta`, "how x₂ moves with x₁", "The slope of a regression of the omitted variable on the included one: by how much x₂ is higher, on average, when x₁ is one unit higher. If the two are unrelated this is zero, and leaving x₂ out does no harm."]
  ],
  example: T`<p>Houses: with area in the model, a bedroom is “worth” \(b_1 = -11.1\) and a square metre \(b_2 = 2.96\) (thousand euros). Houses with one more bedroom are on average \(\delta = 29.1\) m² larger.</p>
<p>Leave area out: \(-11.1 + 2.96 \times 29.1 = -11.1 + 86.1 = 75.0\). That is exactly the +75 the regression on bedrooms alone reports.</p>`,
  why: T`<p>The bias is a product. It needs both: the omitted variable must matter for the outcome, <i>and</i> it must be related to the predictor. A randomised experiment sets δ to zero for every omitted variable at once, which is why it needs no adjustment.</p>`
});
SVL.formula("u10-vif", {
  title: "The variance inflation factor",
  tex: T`\p{vif}{\mathrm{VIF}_j} \;=\; \frac{1}{1 - \p{r2}{R_j^{2}}}`,
  say: "the variance inflation factor of predictor j equals one divided by one minus the R squared obtained when predictor j is regressed on all the other predictors.",
  parts: [
    ["vif", T`\mathrm{VIF}_j`, "variance inflation factor of predictor j", "By what factor the variance of this coefficient is larger than it would be if the predictor were unrelated to the others. Its square root is the factor for the standard error."],
    ["r2", "R_j^{2}", "how well the other predictors predict this one", "Between 0 and 1. If it is 0.9, nine tenths of this predictor's variation is shared with the others, and only one tenth is left to estimate its own effect."]
  ],
  example: T`<p>Two predictors correlated at 0.9: \(R^2 = 0.81\), so VIF = \(1/0.19 = 5.3\). Each standard error is \(\sqrt{5.3} = 2.3\) times as large as with unrelated predictors.</p>
<p>At a correlation of 0.99: VIF = 50, standard errors 7 times as large. You would need 50 times the data to get back the precision.</p>`
});
SVL.formula("u10-ridge", {
  title: "What ridge and lasso minimise",
  tex: T`\p{fit}{\sum_{i=1}^{n} \big(y_i - \hat{y}_i\big)^2} \;+\; \p{lam}{\lambda} \cdot \p{pen}{\sum_{j=1}^{k} b_j^{\,2}} \quad \text{(ridge)} \qquad\qquad \p{fit}{\sum_{i=1}^{n} \big(y_i - \hat{y}_i\big)^2} \;+\; \p{lam}{\lambda} \cdot \p{pen1}{\sum_{j=1}^{k} |b_j|} \quad \text{(lasso)}`,
  say: "both minimise the sum of squared residuals plus a penalty: lambda times the sum of the squared coefficients for ridge, lambda times the sum of their absolute values for lasso.",
  parts: [
    ["fit", T`\sum (y_i - \hat{y}_i)^2`, "the misfit", "The sum of squared residuals, exactly what ordinary least squares minimises."],
    ["lam", T`\lambda`, "the strength of the penalty (“lambda”)", "A dial you set. At 0 you get ordinary regression. The larger it is, the harder the coefficients are pushed towards zero. It is chosen by cross-validation."],
    ["pen", T`\sum b_j^{\,2}`, "ridge penalty", "Large coefficients are punished out of proportion, so ridge spreads an effect over correlated predictors instead of betting on one."],
    ["pen1", T`\sum |b_j|`, "lasso penalty", "Every bit of coefficient costs the same. Small coefficients are not worth their price and are set exactly to zero."]
  ],
  example: T`<p>Before either method is used, the predictors are put on a common scale (standardised), so that the penalty treats them alike whether they were measured in grams or tonnes.</p>
<p>In the lab below, lasso with a moderate λ typically keeps the three predictors that truly matter and drops most or all of the five that do not. Ordinary regression gives all eight a non-zero coefficient.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u10-ovb", {
  title: "What is a bedroom worth?",
  lead: T`400 houses (exercise 10.1). Left: price against bedrooms, as it comes. Right: the same after the influence of living area has been removed from both.`,
  controls: [R("rho", "How closely the number of bedrooms follows the area", 0, 0.98, 0.02, 0.86, { sim: true }), R("b", "True effect of a bedroom at fixed area", -30, 30, 1, -9, { sim: true, unit: "k€" }), B("again", "New sample of houses", { again: true })],
  plots: [{ id: "raw", height: 270, title: "Price against bedrooms" }, { id: "part", height: 270, title: "Both adjusted for area" }],
  cols: 2,
  stats: [["s", "Bedroom coefficient, bedrooms alone"], ["f", "Bedroom coefficient, area in the model"], ["d", "Extra area per extra bedroom"], ["chk", "Check: second + (area effect × third)"]],
  sim(L) { const r = L.rng, n = 400, rho = L.s.rho, area = [], bed = [], price = []; for (let i = 0; i < n; i++) { const z = r.norm(), a = 150 + 52 * z, b = 3.9 + 1.5 * (rho * z + Math.sqrt(1 - rho * rho) * r.norm()); area.push(a); bed.push(b); price.push(120 + 2.9 * a + L.s.b * b + r.norm(0, 38)); } L.data = { area, bed, price }; },
  draw(L) {
    const { area, bed, price } = L.data, A = L.P.raw, Bp = L.P.part, s = S.linreg(bed, price), full = S.ols(bed.map((b, i) => [1, b, area[i]]), price), rb = S.linreg(area, bed).resid, rp = S.linreg(area, price).resid, pr = S.linreg(rb, rp), dl = S.linreg(bed, area).b1;
    A.begin([0, 8.5], [S.min(price) - 20, S.max(price) + 20], { xlabel: "bedrooms", ylabel: "price in €1,000" }); A.dots(bed, price, { color: "blue", r: 2.6, alpha: 0.55, ring: false }).line([0.3, 8.2], [s.predict(0.3), s.predict(8.2)], { color: "orange", width: 2.5 });
    const lx = Math.max(...rb.map(Math.abs)) * 1.1, ly = Math.max(...rp.map(Math.abs)) * 1.1;
    Bp.begin([-lx, lx], [-ly, ly], { xlabel: "bedrooms more or fewer than typical for the area", ylabel: "price above or below typical for the area" }); Bp.dots(rb, rp, { color: "blue", r: 2.6, alpha: 0.55, ring: false }).line([-lx, lx], [pr.predict(-lx), pr.predict(lx)], { color: "orange", width: 2.5 });
    const k = v => (v >= 0 ? "+" : "−") + fmt(Math.abs(v), 1) + " k€";
    L.set("s", k(s.b1)); L.set("f", k(full.b[1])); L.set("d", fmt(dl, 1) + " m²"); L.set("chk", k(full.b[1] + full.b[2] * dl));
    L.say(`Compared by bedrooms alone, each bedroom goes with ${k(s.b1)}. Among houses of the same area it is ${k(full.b[1])} (the truth in this simulation is ${k(L.s.b)}). The difference is the price of the ${fmt(dl, 0)} m² that an extra bedroom typically brings along: ${fmt(full.b[2], 2)} × ${fmt(dl, 1)} = ${k(full.b[2] * dl)}.` + (L.s.rho < 0.1 ? " With bedrooms and area unrelated, both comparisons agree: leaving area out does no harm." : ""));
  },
  read: T`<p>Left: one dot per house, with the regression line of price on bedrooms. Right: each house is placed by how many bedrooms it has compared with other houses of its size, and how its price compares with other houses of its size. The slope of the right-hand line is the bedroom coefficient of the multiple regression.</p>`,
  tryit: ["Compare the slopes of the two orange lines at the default setting.", "Slide the first control to 0. The two pictures become alike. Why?", "Set the true bedroom effect to +20. Does the left-hand slope get the sign right? The size?"],
  shows: T`<p>“The effect of x” has no single answer until you say what is being held fixed. A multiple-regression coefficient is the slope that remains after the other predictors have been removed from both the predictor and the outcome.</p>`
});

SVL.lab("u10-dummy", {
  title: "Shifts and tilts",
  lead: T`Salary against years of experience for two groups of employees. One coefficient shifts the second group's line, another tilts it.`,
  controls: [R("shift", "Gap between the groups at 0 years", -15, 15, 0.5, -3, { sim: true, unit: "k€" }), R("tilt", "Difference in the yearly rise", -1, 1, 0.05, 0, { sim: true, unit: "k€" }), R("sd", "Scatter of individual salaries", 1, 12, 0.5, 6, { sim: true, unit: "k€" }), B("again", "New employees", { again: true })],
  plots: [{ id: "main", height: 320, label: "Salary against experience for two groups with fitted lines" }],
  stats: [["b0", "Group A at 0 years"], ["b1", "Yearly rise in group A"], ["b2", "Shift for group B"], ["b3", "Extra yearly rise for group B"], ["p3", "p-value of the tilt"]],
  sim(L) { const r = L.rng, x = [], y = [], g = []; for (let i = 0; i < 240; i++) { const k = i % 2, e = r.unif(0, 25); x.push(e); g.push(k); y.push(42 + 1.1 * e + k * (L.s.shift + L.s.tilt * e) + r.norm(0, L.s.sd)); } L.data = { x, y, g }; },
  draw(L) {
    const { x, y, g } = L.data, P = L.P.main, m = S.ols(x.map((v, i) => [1, v, g[i], g[i] * v]), y), b = m.b;
    P.begin([0, 25], [Math.min(25, S.min(y) - 2), Math.max(85, S.max(y) + 2)], { xlabel: "years of experience", ylabel: "salary in €1,000" });
    P.dots(x, y, { color: g.map(k => (k ? "orange" : "blue")), shape: g.map(k => (k ? "square" : "circle")), r: 3, alpha: 0.55 });
    P.line([0, 25], [b[0], b[0] + 25 * b[1]], { color: "blue", width: 2.5 }).line([0, 25], [b[0] + b[2], b[0] + b[2] + 25 * (b[1] + b[3])], { color: "orange", width: 2.5 });
    P.legend([{ label: "group A", color: "blue", kind: "circle" }, { label: "group B", color: "orange", kind: "square" }]);
    const k = v => (v >= 0 ? "+" : "−") + fmt(Math.abs(v), 2);
    L.set("b0", fmt(b[0], 1) + " k€"); L.set("b1", k(b[1]) + " k€"); L.set("b2", k(b[2]) + " k€"); L.set("b3", k(b[3]) + " k€ per year"); L.set("p3", pval(m.p[3]));
    L.say(T`The fitted model is \(\widehat{\text{salary}} = ${fmt(b[0], 1)} ${k(b[1])}\cdot\text{years} ${k(b[2])}\cdot B ${k(b[3])}\cdot B \cdot \text{years}\), where \(B\) is 1 for group B and 0 for group A. ` + (m.p[3] <= 0.05 ? `The lines are not parallel: the gap is ${k(b[2])} k€ at the start and ${k(b[2] + 20 * b[3])} k€ after 20 years. “The” pay gap does not exist here; it depends on experience.` : L.s.tilt === 0 ? `The lines are parallel within the limits of chance, so the gap between the groups is about ${k(b[2] + 12.5 * b[3])} k€ at every level of experience.` : `No tilt is detected (${SVL.peq(m.p[3])}). In the middle of the career the gap is about ${k(b[2] + 12.5 * b[3])} k€. In this simulation the lines truly do tilt, by ${k(L.s.tilt)} k€ a year: too little to show through this scatter.`));
  },
  read: T`<p>Each marker is one employee. The two lines are the fitted model for group A (circles) and group B (squares). The readouts are the four coefficients.</p>`,
  tryit: ["Set the tilt to 0 and move the shift. Which coefficient follows?", "Now set the shift to 0 and the tilt to −0.5. Describe the pay gap in words.", "With a tilt in the model, what exactly does the “shift” coefficient tell you? At which point on the horizontal axis is it measured?"],
  shows: T`<p>A dummy variable moves the line up or down; an interaction lets its slope differ between groups. Once an interaction is in the model, the dummy's coefficient is the gap at zero of the other predictor only, not “the” gap.</p>`
});

SVL.lab("u10-collin", {
  title: "Two channels that always move together",
  lead: T`Two years of weekly spend on TV and online advertising, and sales (exercise 10.3). In truth, each euro on TV brings 1.8 and each euro online 3.0. The experiment is repeated 400 times to see how well a regression can recover those two numbers.`,
  controls: [R("rho", "How closely the two budgets move together", 0, 0.99, 0.01, 0.9, { sim: true }), B("again", "Repeat the 400 experiments", { again: true })],
  plots: [{ id: "x", height: 270, title: "One experiment: the two budgets, week by week" }, { id: "b", height: 270, title: "400 experiments: the two estimated effects" }],
  cols: 2,
  stats: [["vif", "Variance inflation factor"], ["sd1", "Typical error, TV effect"], ["sd2", "Typical error, online effect"], ["sds", "Typical error of their sum"]],
  sim(L) {
    const r = L.rng, rho = L.s.rho, n = 104, est = []; let first = null;
    for (let k = 0; k < 400; k++) { const X = [], y = [], tv = [], on = []; for (let i = 0; i < n; i++) { const z = r.norm(), a = 30 + 6 * z, b = 18 + 6 * (rho * z + Math.sqrt(1 - rho * rho) * r.norm()); tv.push(a); on.push(b); X.push([1, a, b]); y.push(200 + 1.8 * a + 3.0 * b + r.norm(0, 25)); } const m = S.ols(X, y); est.push([m.b[1], m.b[2]]); if (!first) first = { tv, on }; }
    L.data = { est, first };
  },
  draw(L) {
    const { est, first } = L.data, A = L.P.x, Bp = L.P.b, rho = L.s.rho;
    A.begin([5, 55], [0, 36], { xlabel: "TV spend in €1,000", ylabel: "online spend in €1,000" }); A.dots(first.tv, first.on, { color: "blue", r: 3.5, alpha: 0.7 });
    const b1 = est.map(e => e[0]), b2 = est.map(e => e[1]), w = Math.max(3, S.quantile(b1.map(v => Math.abs(v - 1.8)), 0.995) * 1.15, S.quantile(b2.map(v => Math.abs(v - 3)), 0.995) * 1.15);
    Bp.begin([1.8 - w, 1.8 + w], [3 - w, 3 + w], { xlabel: "estimated effect of TV", ylabel: "estimated effect of online", xgrid: true });
    Bp.vline(0, { dash: false, color: "axis" }).hline(0, { dash: false, color: "axis" }).dots(b1, b2, { color: "blue", r: 2.6, alpha: 0.5, ring: false }).dots([1.8], [3], { color: "orange", shape: "diamond", r: 8 });
    Bp.legend([{ label: "one experiment's two estimates", color: "blue", kind: "dot" }, { label: "the truth (1.8 and 3.0)", color: "orange", kind: "diamond" }]);
    const neg = est.filter(e => e[0] < 0 || e[1] < 0).length / est.length;
    L.set("vif", fmt(1 / (1 - rho * rho), 1)); L.set("sd1", "± " + fmt(S.sd(b1), 2)); L.set("sd2", "± " + fmt(S.sd(b2), 2)); L.set("sds", "± " + fmt(S.sd(est.map(e => e[0] + e[1])), 2));
    L.say(rho < 0.5 ? "The budgets vary fairly independently, so each effect is estimated well: the cloud of estimates is small and round." : `The cloud of estimates is a long, tilted streak: when an experiment overestimates TV it underestimates online by about the same amount. Each single effect is uncertain (in ${pct(neg, 0)} of experiments one of them even comes out negative), but their <b>sum</b> is pinned down about as well as before. The data know what the two channels achieve together and cannot tell who deserves the credit.`);
  },
  read: T`<p>Left: one dot per week; the closer the dots lie to a line, the more the budgets move in step. Right: one dot per repetition of the whole two-year experiment, placed at the two effects the regression estimated. The diamond is the truth.</p>`,
  tryit: ["Slide from 0 to 0.99 and watch both pictures.", "At 0.95, how large is the typical error of each effect compared with the error of their sum?", "What kind of data would the marketing department have to create to learn the effect of each channel?"],
  shows: T`<p>Multicollinearity does not bias the estimates or spoil the predictions. It makes the individual coefficients uncertain, because the data contain almost no weeks in which one budget changed and the other did not.</p>`
});

SVL.lab("u10-overfit", {
  title: "A model that is too clever",
  lead: T`30 noisy observations of a smooth relationship. Fit curves of increasing flexibility and watch two errors: on the data used for fitting, and on data held back.`,
  controls: [R("deg", "Flexibility of the curve (degree of the polynomial)", 1, 12, 1, 1), R("sd", "Noise", 0.2, 1.5, 0.05, 0.6, { sim: true }), B("again", "New data", { again: true })],
  plots: [{ id: "fit", height: 280, title: "Data and fitted curve" }, { id: "err", height: 280, title: "Prediction error for every degree" }],
  cols: 2,
  stats: [["tr", "Error on the fitting data"], ["cv", "Error on held-back data (cross-validation)"], ["best", "Degree with the smallest held-back error"]],
  sim(L) { const r = L.rng, x = S.range(30, i => 0.1 + 5.8 * (i + r.u()) / 30), f = v => 2 + 1.5 * Math.sin(1.4 * v) + 0.25 * v; L.f = f; L.data = { x, y: x.map(v => f(v) + r.norm(0, L.s.sd)) };
    const z = x.map(v => (v - 3) / 3); L.fits = S.range(12, d => { const X = S.polyX(z, d + 1), m = S.ols(X, L.data.y); return { m, tr: Math.sqrt(m.rss / x.length), cv: Math.sqrt(S.mean(m.resid.map((e, i) => (e / Math.max(1e-6, 1 - m.hat[i])) ** 2))) }; }); },
  draw(L) {
    const { x, y } = L.data, deg = L.s.deg, ft = L.fits[deg - 1], A = L.P.fit, Bp = L.P.err, xs = S.linspace(0, 6, 200), pred = v => { const z = (v - 3) / 3; let s = 0; for (let k = 0; k <= deg; k++) s += ft.m.b[k] * Math.pow(z, k); return s; };
    A.begin([0, 6], [0, 6.5], { xlabel: "x", ylabel: "y" }); A.line(xs, xs.map(L.f), { color: "ink2", width: 1.5, dash: [5, 4] }).line(xs, xs.map(v => S.clamp(pred(v), -3, 10)), { color: "orange", width: 2.5 }).dots(x, y, { color: "blue", r: 4 });
    A.legend([{ label: "data", color: "blue", kind: "dot" }, { label: "fitted curve", color: "orange" }, { label: "true relationship", color: "ink2", kind: "dash" }]);
    const ds = S.range(12, i => i + 1), top = Math.max(1.6, L.s.sd * 2.6);
    Bp.begin([0.5, 12.5], [0, top], { xlabel: "degree of the polynomial", ylabel: "typical prediction error", xticks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] });
    Bp.hline(L.s.sd, { color: "ink2", label: "the noise itself: no model can beat this" }).line(ds, L.fits.map(f => f.tr), { color: "blue" }).line(ds, L.fits.map(f => Math.min(f.cv, top * 1.5)), { color: "orange" }).dots([deg], [ft.tr], { color: "blue", r: 5 }).dots([deg], [Math.min(ft.cv, top)], { color: "orange", shape: "square", r: 5 });
    Bp.legend([{ label: "on the fitting data", color: "blue", kind: "circle" }, { label: "on held-back data", color: "orange", kind: "square" }]);
    const best = 1 + L.fits.map(f => f.cv).indexOf(Math.min(...L.fits.map(f => f.cv)));
    L.set("tr", fmt(ft.tr, 2)); L.set("cv", fmt(ft.cv, 2)); L.set("best", String(best));
    L.say(deg < best - 1 ? `Degree ${deg} is too stiff: the curve cannot follow the true shape, and both errors are high. This is underfitting.` : deg > best + 2 ? `Degree ${deg} follows the individual points, wiggles between them, and shoots off at the edges. The error on the fitting data keeps falling (${fmt(ft.tr, 2)}), while the error on held-back data is ${fmt(ft.cv, 2)}: the curve has learned this sample's noise. This is overfitting.` : `Around degree ${best} the curve is flexible enough for the true shape and not flexible enough to chase the noise. The held-back error (${fmt(ft.cv, 2)}) is near its minimum, close to the noise level of ${fmt(L.s.sd, 2)}.`);
  },
  read: T`<p>Left: the data, the fitted curve, and the true relationship (known only because this is a simulation). Right: for every degree, the typical prediction error on the same 30 points used for fitting, and on points left out one at a time.</p>`,
  tryit: ["Step the degree from 1 to 12. The blue line on the right only ever falls. What does the orange one do?", "At degree 12, look at the left edge and right edge of the fitted curve.", "Raise the noise. Does the best degree go up or down? Why?"],
  shows: T`<p>Error on the fitting data always improves with more flexibility and is useless for choosing a model. Error on unseen data is U-shaped: too simple misses the pattern, too flexible learns the noise.</p>`
});

SVL.lab("u10-ridge", {
  title: "Shrinking coefficients on purpose",
  lead: T`60 observations and 8 standardised predictors, of which only three truly matter. Turn up the penalty and watch what happens to the eight coefficients.`,
  controls: [O("m", "Method", [["ridge", "ridge"], ["lasso", "lasso"]], "lasso", { seg: true }), R("ll", "Strength of the penalty", -2.5, 1.5, 0.05, -2.5, { fmt: v => (v <= -2.45 ? "none" : v < -1 ? "weak" : v < 0 ? "moderate" : "strong") }), B("again", "New data", { again: true })],
  plots: [{ id: "path", height: 280, title: "Each coefficient as the penalty grows" }, { id: "bars", height: 280, title: "The eight coefficients at your setting" }],
  cols: 2,
  stats: [["nz", "Coefficients set exactly to zero"], ["te", "Error on 2,000 new observations"], ["ols", "Same, ordinary regression"], ["best", "Best penalty for this method"]],
  sim(L) {
    const r = L.rng, p = 8, beta = [3, -2, 1.5, 0, 0, 0, 0, 0], gen = n => { const X = [], y = []; for (let i = 0; i < n; i++) { const c = r.norm(), row = S.range(p, () => 0.6 * c + 0.8 * r.norm()); X.push(row); y.push(S.dot(row, beta) + r.norm(0, 3)); } return { X, y }; };
    const tr = gen(60), te = gen(2000), st = S.standardize(tr.X), ym = S.mean(tr.y), yc = tr.y.map(v => v - ym), Zt = te.X.map(row => row.map((v, j) => (v - st.mean[j]) / st.sd[j])), grid = S.linspace(-2.5, 1.5, 81);
    const path = m => { let start = null; return grid.map(g => { const lam = Math.pow(10, g), b = m === "ridge" ? S.ridge(st.Z, yc, lam * 60) : (start = S.lasso(st.Z, yc, lam, start)); return { b: b.slice(), err: Math.sqrt(S.mean(Zt.map((row, i) => (te.y[i] - ym - S.dot(row, b)) ** 2))) }; }); };
    L.data = { grid, ridge: path("ridge"), lasso: path("lasso"), truth: beta.map((v, j) => v * st.sd[j]) };
  },
  draw(L) {
    const { grid, truth } = L.data, path = L.data[L.s.m], i = Math.round((L.s.ll + 2.5) / 0.05), cur = path[S.clamp(i, 0, 80)], A = L.P.path, Bp = L.P.bars;
    A.begin([-2.5, 1.5], [-3.2, 4.2], { xlabel: "penalty strength (each step right is ten times stronger)", ylabel: "coefficient", xticks: [-2, -1, 0, 1], xnames: ["weak", "", "moderate", "strong"] });
    A.hline(0, { dash: false, color: "axis" }); for (let j = 7; j >= 0; j--) A.line(grid, path.map(pt => pt.b[j]), { color: j < 3 ? "blue" : "mute", width: j < 3 ? 2.2 : 1.6 });
    A.vline(L.s.ll, { color: "ink" }); A.legend([{ label: "the three predictors that truly matter", color: "blue" }, { label: "the five that do not", color: "mute" }]);
    Bp.begin([0.4, 8.6], [-3.2, 4.2], { xticks: [1, 2, 3, 4, 5, 6, 7, 8], xlabel: "predictor", ylabel: "coefficient" });
    Bp.hline(0, { dash: false, color: "axis" }).bars(S.range(8, j => j + 1), cur.b, { w: 1, maxw: 22, color: cur.b.map((_, j) => (j < 3 ? "blue" : "mute")) }).dots(S.range(8, j => j + 1), truth, { color: "orange", shape: "diamond", r: 5 });
    Bp.legend([{ label: "estimated coefficient", color: "blue", kind: "rect" }, { label: "true value", color: "orange", kind: "diamond" }]);
    const errs = path.map(pt => pt.err), bi = errs.indexOf(Math.min(...errs));
    L.set("nz", String(cur.b.filter(v => v === 0).length) + " of 8"); L.set("te", fmt(cur.err, 2)); L.set("ols", fmt(path[0].err, 2)); L.set("best", grid[bi] < -1 ? "weak" : grid[bi] < 0 ? "moderate" : "strong");
    L.say(i <= 1 ? "No penalty: this is ordinary regression. All eight predictors get a coefficient, including the five that have no effect at all; those five coefficients are pure noise." : L.s.m === "lasso" ? `Lasso has set ${cur.b.filter(v => v === 0).length} coefficients exactly to zero` + (cur.b.slice(3).every(v => v === 0) && cur.b.slice(0, 3).every(v => v !== 0) ? ": precisely the five that truly do not matter. " : ". ") + `The error on new data is ${fmt(cur.err, 2)}, against ${fmt(path[0].err, 2)} without a penalty.` + (cur.err > path[0].err * 1.05 ? " The penalty is now too strong: it is squeezing the real effects as well." : "") : `Ridge has shrunk all eight coefficients towards zero, and none is exactly zero. The error on new data is ${fmt(cur.err, 2)}, against ${fmt(path[0].err, 2)} without a penalty.` + (cur.err > path[0].err * 1.05 ? " The penalty is now too strong." : ""));
  },
  read: T`<p>Left: one line per coefficient, from no penalty on the left to a strong one on the right; the vertical line is your setting. Right: the coefficients at that setting as bars, with the true values as diamonds.</p>`,
  tryit: ["Lasso: slide the penalty up slowly. In which order do the coefficients hit zero?", "Find the penalty with the smallest error on new data, for each method.", "Switch between ridge and lasso at the same penalty. What is the visible difference in the left-hand chart?"],
  shows: T`<p>A little bias can buy a lot of stability: shrunken coefficients are deliberately “wrong” and still predict better. Lasso additionally sorts predictors into kept and dropped. The right strength is found by testing on unseen data.</p>`
});
})();
