/* Unit 7 — ANOVA, rank-based tests and categorical data (notebook 07_anova_nonparametric_chisquare.ipynb) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;

SVL.unit({
  n: 7, part: 2, title: "More groups, ranks and counts", short: "Groups, ranks, counts", nb: "07_anova_nonparametric_chisquare",
  ask: "What if there are more than two groups, or the data are not really numbers?",
  time: [55, 180, 300],
  goals: [
    "explain analysis of variance as a comparison of signal and noise",
    "recognise an interaction: “the effect of one thing depends on another”",
    "say when a rank-based test is the safer choice, and what it gives up",
    "test whether counts in a table differ from what independence would predict",
    "describe a two-by-two table with absolute and relative effect measures"
  ],
  html: T`
<h2>The idea: one question, several groups</h2>
<aside class="plain"><p>Last week compared two groups. Real questions are rarely that tidy: four fertilisers, three sales channels, star ratings from 1 to 5, counts in a table. This unit extends the toolbox. The logic stays the same throughout: work out what the data would look like if nothing were going on, and measure how far the real data are from that.</p></aside>

<h2>Several groups at once: analysis of variance</h2>
<aside class="plain"><p>Four fertilisers are tried on ten plots each. The four average yields differ a little; they always will. The question is whether they differ <b>more than plots treated the same way differ from each other</b>. So we compare two amounts of variation: the variation <i>between</i> the group averages (the signal) and the variation <i>within</i> the groups (the noise). That is why a method for comparing averages is called analysis of <i>variance</i>, [[ANOVA]] for short.</p></aside>
<p>Why not simply run a t-test for every pair of groups? With four groups there are six pairs, and with six tests at the 5 % level the chance of at least one false alarm is no longer 5 % but about 26 %. ANOVA asks one question with one test, and keeps the false-alarm rate at 5 %.</p>
<div data-lab="u07-anova"></div>
<div data-formula="u07-f"></div>
<aside class="key"><p>A significant F says only that not all group averages are equal. It does not say which ones differ. For that you follow up with a method built for many pairwise comparisons, such as Tukey's test, which keeps the overall false-alarm rate under control. The notebook shows how.</p></aside>

<h2>Two influences at once: interaction</h2>
<aside class="plain"><p>A retailer tests three discount levels in three sales channels. It would be convenient if one could say “the 20 % discount adds €9 per customer” and “search customers spend €6 more than e-mail customers”, full stop. Often one cannot. If the discount works much better in one channel than in the others, the honest answer to “how well does the discount work?” is “it depends on the channel”. That dependence is called an [[interaction]].</p></aside>
<div data-lab="u07-inter"></div>
<aside class="trap"><p>When there is a clear interaction, an “average effect of the discount” describes no channel correctly. Report the effect separately for each channel instead. And an experiment that changes only one thing at a time can never find an interaction; testing the combinations is the only way.</p></aside>

<h2>When numbers misbehave: tests based on ranks</h2>
<aside class="plain"><p>The t-test works with averages, and averages are fragile: one wild value can ruin them (week 1). A rank-based test replaces every value by its position in the sorted list: smallest gets rank 1, next gets rank 2, and so on. A wild value simply gets the highest rank, no matter how wild it is. The test then asks whether one group tends to hold the higher ranks.</p></aside>
<p>The best-known rank test for two groups is the [[Mann–Whitney test]]. It is also the right tool when the data are only ordered categories, such as star ratings, where the distance between 1 and 2 stars need not equal the distance between 4 and 5.</p>
<div data-lab="u07-ranks"></div>
<div data-formula="u07-pab"></div>
<p>What does the robustness cost? Surprisingly little. When the data really are bell-shaped, the rank test needs only about 5 % more observations than the t-test to reach the same power. When the data have outliers or long tails, it can be far more powerful.</p>

<h2>Counts in categories: the chi-square test</h2>
<aside class="plain"><p>A survey asks 1,000 subscribers which plan they have and how old they are. The result is a table of counts. If plan and age had nothing to do with each other, every age group would show the same mix of plans. The [[chi-square test]] computes the counts you would <i>expect</i> under that assumption and measures how far the <i>observed</i> counts are from them.</p></aside>
<div data-formula="u07-chi2"></div>
<div data-lab="u07-chi2"></div>
<p>The same statistic answers a second kind of question: do observed counts follow a claimed pattern? Auditors use it to compare the first digits of expense claims with Benford's law, which says that in many natural collections of amounts 30.1 % start with a 1 and only 4.6 % with a 9. Invented numbers rarely follow it. That is exercise 7.4.</p>
<aside class="trap"><p>A tiny p-value in a chi-square test says the variables are related, not how strongly. With thousands of cases even a negligible relationship is “significant”. Look at the size of the differences, or at [[Cramér's V]], which runs from 0 (no relationship) to 1 (perfect).</p></aside>

<h2>The two-by-two table: four ways to describe one effect</h2>
<aside class="plain"><p>A small trial: 14 of 22 patients on a new migraine drug are pain-free after two hours, against 6 of 21 on placebo. “The drug more than doubles the chance of relief” and “the drug helps one extra patient in three” are both correct descriptions of the same four numbers. They sound very different, and which one a reader hears shapes what they think of the drug.</p></aside>
<div data-formula="u07-effects"></div>
<div data-lab="u07-2x2"></div>
<aside class="trap"><p>A relative effect on its own can make almost anything sound impressive: “halves the risk” may mean from 2 in a million to 1 in a million. Always report an absolute measure as well. And do not read an [[odds ratio]] as if it were a relative risk: the two are close only when the outcome is rare.</p></aside>
`,
  work: T`<p><b>Reading a safety table.</b> A trial reports nausea in 60 of 400 patients on the drug (15 %) and 40 of 400 on placebo (10 %).</p>
<ul>
<li><b>Absolute:</b> 5 percentage points more. One additional patient with nausea for every 20 treated (the “number needed to harm”).</li>
<li><b>Relative:</b> the risk is 1.5 times as high. The odds ratio is 1.59, already a little further from 1 than the relative risk, because nausea is not rare.</li>
<li>A chi-square test on the table gives p = 0.03. With several dozen adverse-event rows in a safety table, a few such p-values appear by chance alone; week 8 explains why and what to do about it.</li>
</ul>
<p><b>Comparing regions.</b> The mix of therapy lines among new patients (first line, second line, later) in five sales regions is a five-by-three table of counts. A chi-square test tells you whether the regions differ at all; the coloured residuals of the lab show <i>where</i>: which region has more later-line patients than the national mix would predict.</p>`,
  quiz: [
    { q: "An ANOVA comparing five diets gives F = 0.9. What does that mean?", options: ["The diets differ strongly.", "The averages of the five groups differ about as much as chance alone would produce.", "One diet is much better than the rest.", "The test was done wrongly; F must be above 1."], answer: 1, why: "F is signal divided by noise. A value near 1 means the group averages scatter no more than you would expect from the variation between individuals. There is no evidence that the diets differ." },
    { q: "A discount raises sales by €5 in shops and by €20 online. What is this called?", options: ["A main effect", "An interaction between discount and channel", "A confounder", "An outlier"], answer: 1, why: "The effect of one factor (discount) depends on the level of another (channel). In an interaction plot the lines are not parallel." },
    { q: "Why might you prefer a Mann–Whitney test to a t-test for comparing customer ratings on a 1-to-5 star scale?", options: ["Because it always gives smaller p-values.", "Because stars are ordered categories, and the test uses only the order, not the distances between values.", "Because it needs fewer observations.", "Because it tests medians exactly."], answer: 1, why: "Star ratings tell you which rating is better, but not that the step from 1 to 2 equals the step from 4 to 5. A rank test uses only the ordering, which is all the data really contain." },
    { q: "In a table of plan by age group, one cell contains 80 customers where 50 would be expected if plan and age were unrelated. What does this cell tell you?", options: ["Nothing; only the p-value matters.", "This combination occurs more often than independence predicts; it is one place where the relationship shows.", "The data contain an error.", "The sample is too small."], answer: 1, why: "The chi-square statistic adds up such gaps between observed and expected counts over all cells. Looking at the individual gaps shows where the association comes from." },
    { q: "A treatment lowers the risk of an event from 4 % to 2 %. Which description is correct?", options: ["Relative risk 0.5; absolute reduction 2 percentage points; 50 patients must be treated to prevent one event.", "Relative risk 2; absolute reduction 50 %; 2 patients must be treated.", "Relative risk 0.5; absolute reduction 50 percentage points; 2 patients must be treated.", "Relative risk 0.02; absolute reduction 4 points; 25 patients must be treated."], answer: 0, why: "Relative risk: 2 % divided by 4 % = 0.5 (“halves the risk”). Absolute reduction: 4 − 2 = 2 percentage points. Number needed to treat: 1 divided by 0.02 = 50. All three describe the same effect." }
  ],
  traps: [
    "Running many pairwise t-tests instead of one ANOVA with a proper follow-up.",
    "Interpreting a main effect when there is a clear interaction.",
    "Treating ordinal ratings as if the distances between categories were equal.",
    "Taking a small chi-square p-value as a sign of a strong relationship.",
    "Reporting only a relative effect (“doubles the risk”) without the absolute one.",
    "Reading an odds ratio as a relative risk when the outcome is common."
  ],
  terms: [
    ["ANOVA", "Analysis of variance: a test of whether the averages of several groups differ, made by comparing the variation between the group averages with the variation within the groups."],
    ["F statistic", "The ratio of variation between groups to variation within groups, each adjusted for the number of groups and observations. Near 1 when the groups do not differ."],
    ["interaction", "Two factors interact when the effect of one depends on the level of the other. In a plot, the lines for different groups are then not parallel."],
    ["rank", "The position of a value in the sorted data: 1 for the smallest, 2 for the next, and so on. Tied values share the average of their positions."],
    ["Mann–Whitney test", "A test for two groups that uses only the ranks of the values. It asks whether values from one group tend to be larger than values from the other. Also called the Wilcoxon rank-sum test."],
    ["contingency table", "A table of counts that cross-classifies cases by two categorical variables, such as age group by plan."],
    ["chi-square test", "A test that compares observed counts with the counts expected under a hypothesis, such as independence of two variables."],
    ["expected count", "The count a cell of a table would have, on average, if the hypothesis being tested were true."],
    ["Cramér's V", "A measure of how strongly two categorical variables are related, from 0 (not at all) to 1 (perfectly). Unlike the p-value it does not grow with the sample size."],
    ["relative risk", "The risk in one group divided by the risk in another. A relative risk of 2 means “twice as likely”."],
    ["odds", "The probability that something happens divided by the probability that it does not. A probability of 0.2 is odds of 0.25, or 1 to 4."],
    ["odds ratio", "The odds in one group divided by the odds in another. Close to the relative risk when the outcome is rare, further from 1 when it is common."],
    ["number needed to treat", "How many patients must receive a treatment for one additional patient to benefit: one divided by the absolute difference in risk. Short: NNT."]
  ],
  nbnote: "Sections 1 to 9 build the ANOVA table by hand, add Tukey's follow-up test, two-way ANOVA, the family of rank tests and Fisher's exact test.",
  exercises: [
    ["7.1", "One-way ANOVA and Tukey HSD", "Which fertiliser blend should the cooperative buy?", "Agriculture"],
    ["7.2", "Two-way ANOVA and interaction", "Where does the discount pay off?", "Marketing"],
    ["7.3", "Mann–Whitney U", "Did the app redesign improve ratings?", "Product analytics"],
    ["7.4", "χ² goodness of fit", "Benford's law and suspicious expense claims", "Forensic accounting"],
    ["7.5", "χ² test of independence", "Is the chosen subscription plan related to age?", "Market research"],
    ["7.6", "Fisher's exact test, RR, OR, NNT", "A small migraine trial", "Clinical research"]
  ]
});

SVL.formula("u07-f", {
  title: "The F statistic of a one-way ANOVA",
  tex: T`\p{F}{F} \;=\; \frac{\p{ssb}{SS_{\text{between}}} \,/\, \p{dfb}{(k-1)}}{\p{ssw}{SS_{\text{within}}} \,/\, \p{dfw}{(N-k)}}`,
  say: "F equals the variation between the group averages, per group compared, divided by the variation within the groups, per observation available.",
  parts: [
    ["F", "F", "the F statistic", "Signal divided by noise. About 1 if the groups do not really differ; clearly above 1 if they do."],
    ["ssb", T`SS_{\text{between}}`, "sum of squares between groups", "For each group: (group average − overall average)², multiplied by the group size, then added up. Large when the group averages are far apart."],
    ["dfb", "(k-1)", "number of groups minus 1", "k is the number of groups. Dividing by k − 1 turns the sum into an average amount of signal per comparison."],
    ["ssw", T`SS_{\text{within}}`, "sum of squares within groups", "For each observation: (value − its own group's average)², added up over everybody. It measures how much individuals differ although they were treated alike."],
    ["dfw", "(N-k)", "observations minus groups", "N is the total number of observations. Dividing by N − k gives the typical squared noise of one observation."]
  ],
  example: T`<p>Three groups of three: A = 4, 5, 6 (average 5); B = 7, 8, 9 (average 8); C = 5, 6, 7 (average 6). Overall average 6.33.</p>
<p>Between: \(3 \times [(5-6.33)^2 + (8-6.33)^2 + (6-6.33)^2] = 14\). Within: each group contributes \(1 + 0 + 1 = 2\), together 6.</p>
<p>\(F = (14/2) / (6/6) = 7.0\). With 2 and 6 degrees of freedom this gives \(p = 0.027\): the group averages differ more than chance would explain.</p>`,
  why: T`<p>The total variation in the data splits exactly into these two parts: \(SS_{\text{total}} = SS_{\text{between}} + SS_{\text{within}}\). ANOVA asks how the total is divided between the two.</p>`
});
SVL.formula("u07-pab", {
  title: "What a rank test measures",
  tex: T`\p{p}{\hat{P}(B > A)} \;=\; \frac{\p{U}{U}}{\p{na}{n_A} \cdot \p{nb}{n_B}}`,
  say: "the estimated probability that a random value from group B is larger than a random value from group A equals U divided by the number of possible pairs.",
  parts: [
    ["p", T`\hat{P}(B > A)`, "chance that B beats A", "Pick one value at random from each group. How often is the one from B the larger? 50 % means no difference; 100 % means every B exceeds every A."],
    ["U", "U", "the Mann–Whitney statistic", "The number of pairs (one value from A, one from B) in which the B value is larger. Ties count half."],
    ["na", "n_A", "size of group A", "Number of values in A."],
    ["nb", "n_B", "size of group B", "Number of values in B. The product is the number of possible pairs."]
  ],
  example: T`<p>A = 3, 5, 8 and B = 6, 9, 10. The 6 beats two A values, the 9 beats three, the 10 beats three: \(U = 8\) out of \(3 \times 3 = 9\) pairs. So \(\hat{P}(B > A) = 8/9 = 0.89\).</p>
<p>Replace the 10 by 10,000 and nothing changes: it still beats three A values. The difference of the averages would explode.</p>`
});
SVL.formula("u07-chi2", {
  title: "The chi-square statistic",
  tex: T`\p{chi}{\chi^{2}} \;=\; \p{sum}{\sum_{\text{all cells}}} \frac{\big(\p{O}{O} - \p{E}{E}\big)^{2}}{\p{E}{E}} \qquad \text{with} \qquad \p{E}{E} \;=\; \frac{\p{row}{\text{row total}} \times \p{col}{\text{column total}}}{\p{N}{N}}`,
  say: "chi-square equals the sum, over all cells of the table, of the squared gap between observed and expected count, divided by the expected count. The expected count of a cell is its row total times its column total, divided by the grand total.",
  parts: [
    ["chi", T`\chi^{2}`, "the chi-square statistic", "One number for the whole table. Zero if every observed count equals its expected count; large if the table is far from what independence predicts."],
    ["sum", T`\sum`, "add up over all cells", "One term per cell of the table."],
    ["O", "O", "observed count", "How many cases actually fell into the cell."],
    ["E", "E", "expected count", "How many would fall into it if rows and columns were unrelated."],
    ["row", T`\text{row total}`, "row total", "All cases in that row, for example all customers aged 18 to 29."],
    ["col", T`\text{column total}`, "column total", "All cases in that column, for example all customers on the Premium plan."],
    ["N", "N", "grand total", "All cases in the table."]
  ],
  example: T`<p>100 younger and 100 older customers. Younger: 60 Basic, 40 Premium. Older: 40 Basic, 60 Premium.</p>
<p>Half of all customers have Basic, so if age did not matter each age group would have \(100 \times 100 / 200 = 50\) of each. Every cell is off by 10: \(\chi^2 = 4 \times 10^2 / 50 = 8.0\), which gives \(p = 0.005\).</p>`,
  why: T`<p>Dividing by the expected count puts all cells on the same footing: being off by 10 is a lot when 20 were expected and nothing when 2,000 were.</p>`
});
SVL.formula("u07-effects", {
  title: "Four summaries of a two-by-two table",
  tex: T`\p{rd}{\mathrm{RD} = p_1 - p_0} \qquad \p{nnt}{\mathrm{NNT} = \frac{1}{p_1 - p_0}} \qquad \p{rr}{\mathrm{RR} = \frac{p_1}{p_0}} \qquad \p{or}{\mathrm{OR} = \frac{p_1 / (1 - p_1)}{p_0 / (1 - p_0)}}`,
  say: "risk difference: one share minus the other. Number needed to treat: one divided by that difference. Relative risk: one share divided by the other. Odds ratio: the odds in one group divided by the odds in the other.",
  parts: [
    ["rd", T`\mathrm{RD}`, "risk difference", "p₁ is the share with the outcome in the treated group, p₀ in the comparison group. Their difference is the absolute effect, in percentage points."],
    ["nnt", T`\mathrm{NNT}`, "number needed to treat", "How many people must be treated for one additional person to have the outcome. The absolute effect, turned into a head count."],
    ["rr", T`\mathrm{RR}`, "relative risk", "How many times as likely the outcome is with treatment. 1 means no effect."],
    ["or", T`\mathrm{OR}`, "odds ratio", "The same comparison made with odds (the chance of the outcome divided by the chance of no outcome). The natural measure for logistic regression (week 11) and for studies that start from cases."]
  ],
  example: T`<p>Migraine trial (exercise 7.6): pain-free with the drug \(p_1 = 14/22 = 0.636\), with placebo \(p_0 = 6/21 = 0.286\).</p>
<p>RD = 0.636 − 0.286 = 0.35, or 35 percentage points. NNT = 1/0.35 = 2.9: treat three patients for one extra pain-free patient. RR = 0.636/0.286 = 2.2. Odds: 14 to 8 = 1.75 and 6 to 15 = 0.40, so OR = 1.75/0.40 = 4.4.</p>
<p>The outcome is common here, and the odds ratio (4.4) is twice the relative risk (2.2). Fisher's exact test gives \(p = 0.033\).</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u07-anova", {
  title: "Signal against noise",
  lead: T`A wheat trial with a control and three fertiliser blends (exercise 7.1). Each dot is the yield of one plot. Change how different the blends really are, how much plots vary, and how many plots there are.`,
  controls: [R("f", "How different the blends really are", 0, 2, 0.05, 1, { sim: true, fmt: v => (v === 0 ? "not at all" : fmt(v, 2) + " × the exercise") }), R("sd", "How much plots with the same blend vary", 0.15, 1.5, 0.05, 0.55, { sim: true, unit: "t/ha" }), R("n", "Plots per blend", 3, 40, 1, 10, { sim: true }), B("again", "New trial", { again: true })],
  plots: [{ id: "data", height: 230, title: "Yields by blend" }, { id: "f", height: 190, title: "Where this F falls if the blends were all the same" }],
  stats: [["ssb", "Variation between blends"], ["ssw", "Variation within blends"], ["F", "F (signal ÷ noise)"], ["p", "p-value"], ["eta", "Share of variation explained"]],
  sim(L) { const base = [5.2, 5.5, 6.3, 6.1], mb = S.mean(base), r = L.rng; L.data = base.map(m => S.range(L.s.n, () => r.norm(mb + L.s.f * (m - mb), L.s.sd))); },
  draw(L) {
    const g = L.data, names = ["control", "blend A", "blend B", "blend C"], a = S.anova1(g), all = [].concat(...g), gm = S.mean(all), P = L.P.data, lo = Math.min(3.5, S.min(all) - 0.2), hi = Math.max(8, S.max(all) + 0.2);
    P.begin([lo, hi], [-0.6, 3.6], { yaxis: false, grid: false, xlabel: "yield in tonnes per hectare", ml: 76 });
    P.vline(gm, { color: "ink2", label: "overall average" });
    g.forEach((v, i) => { const y = 3 - i, m = S.mean(v); P.textPx(8, P.Y(y), names[i], { base: "middle", color: "ink" }); P.dots(v, v.map((_, k) => y + 0.11 * ((k * 7) % 5 - 2)), { color: "blue", r: 3.5, alpha: 0.7 }); P.seg(m, y - 0.36, m, y + 0.36, { color: "orange", width: 3.5 }); });
    P.legend([{ label: "one plot", color: "blue", kind: "dot" }, { label: "average of the blend", color: "orange" }]);
    const Q = L.P.f, xmax = Math.max(6, Math.min(40, a.F * 1.25)), dens = x => D.F.pdf(x, a.dfb, a.dfw);
    Q.begin([0, xmax], [0, 0.8], { yaxis: false, grid: false, xlabel: "F" });
    Q.shade(dens, Math.min(a.F, xmax), xmax, { color: "red", alpha: 0.5 }).fn(dens, 0.01, xmax, { color: "blue" }).vline(Math.min(a.F, xmax), { label: "your F = " + fmt(a.F, 2), left: a.F > xmax * 0.6 });
    Q.legend([{ label: "F values that chance alone produces", color: "blue" }, { label: "p-value", color: "red", kind: "area" }]);
    L.set("ssb", fmt(a.ssb, 2)); L.set("ssw", fmt(a.ssw, 2)); L.set("F", fmt(a.F, 2)); L.set("p", pval(a.p)); L.set("eta", pct(a.eta2, 0));
    L.say(`The blend averages vary ${fmt(a.F, 1)} times as much as the scatter between like-treated plots would lead you to expect. ` + (a.p <= 0.05 ? `That is too much for chance (${SVL.peq(a.p)}): at least one blend differs. Which one, the F test does not say.` : `That is within what chance produces (${SVL.peq(a.p)}). The trial gives no evidence that the blends differ` + (L.s.f > 0 ? ", although in this simulation they truly do. More plots, or less scatter, would be needed." : ".")));
  },
  read: T`<p>Top: one row per blend; dots are plots, the orange mark is the blend's average, the dashed line the average of all plots. Bottom: the curve shows which F values turn up when all blends are equal; the red tail beyond your F is the p-value.</p>`,
  tryit: ["Set the blends to “not at all” different and run several trials. How often is F above 3?", "Back to the exercise setting. Double the scatter between plots. What happens to F, although the blends are exactly as different as before?", "With the larger scatter, how many plots per blend bring the p-value back below 5 %?"],
  shows: T`<p>ANOVA does not ask whether the averages differ; they always do. It asks whether they differ by more than the noise within the groups explains. More noise needs more data to show the same true differences.</p>`
});

SVL.lab("u07-inter", {
  title: "Does the discount work? It depends",
  lead: T`A campaign experiment with three channels and three discount levels (exercise 7.2). Each point is the average revenue of the customers in one combination.`,
  controls: [R("extra", "Extra effect of the 20 % discount in the social channel", -10, 20, 1, 8, { sim: true, unit: "€" }), R("sd", "How much customers differ", 2, 20, 1, 9, { sim: true, unit: "€" }), R("n", "Customers per combination", 5, 150, 5, 30, { sim: true }), B("again", "New experiment", { again: true })],
  plots: [{ id: "main", height: 300, label: "Average revenue by discount level, one line per channel" }],
  stats: [["e", "20 % discount adds, e-mail"], ["so", "20 % discount adds, social"], ["se", "20 % discount adds, search"], ["p", "p-value for the interaction"]],
  sim(L) {
    const r = L.rng, base = [40, 34, 46], lift = [0, 6, 9], cells = [], X1 = [], X2 = [], y = [];
    for (let c = 0; c < 3; c++) for (let d = 0; d < 3; d++) { const mu = base[c] + lift[d] + (c === 1 && d === 2 ? L.s.extra : 0), v = S.range(L.s.n, () => r.norm(mu, L.s.sd)); cells.push(v);
      v.forEach(val => { const main = [1, c === 1 ? 1 : 0, c === 2 ? 1 : 0, d === 1 ? 1 : 0, d === 2 ? 1 : 0]; X1.push(main); X2.push(main.concat([c === 1 && d === 1 ? 1 : 0, c === 1 && d === 2 ? 1 : 0, c === 2 && d === 1 ? 1 : 0, c === 2 && d === 2 ? 1 : 0])); y.push(val); }); }
    const a = S.ols(X1, y), f = S.ols(X2, y), F = ((a.rss - f.rss) / 4) / (f.rss / f.df);
    L.data = { cells, p: D.F.sf(F, 4, f.df) };
  },
  draw(L) {
    const { cells, p } = L.data, P = L.P.main, m = cells.map(S.mean), se = cells.map(v => S.sd(v) / Math.sqrt(v.length)), cols = ["blue", "orange", "aqua"], names = ["e-mail", "social", "search"], shapes = ["circle", "square", "triangle"];
    P.begin([-0.4, 2.4], [Math.min(25, ...m) - 4, Math.max(65, ...m) + 4], { xticks: [0, 1, 2], xnames: ["no discount", "10 % discount", "20 % discount"], ylabel: "average revenue per customer in euros" });
    for (let c = 0; c < 3; c++) { const mm = [0, 1, 2].map(d => m[c * 3 + d]); P.line([0, 1, 2], mm, { color: cols[c] }); [0, 1, 2].forEach(d => P.vbar(d, mm[d] - se[c * 3 + d], mm[d] + se[c * 3 + d], { color: cols[c], cap: 4, width: 1.5 })); P.dots([0, 1, 2], mm, { color: cols[c], shape: shapes[c], r: 5.5 }); P.text(2, mm[2], names[c], { dx: 12, color: "ink", size: 12 }); }
    P.legend(names.map((nm, c) => ({ label: nm, color: cols[c], kind: shapes[c] })));
    const add = c => m[c * 3 + 2] - m[c * 3], eur = (v, dd) => (v >= 0 ? "+" : "−") + "€" + fmt(Math.abs(v), dd);
    L.set("e", eur(add(0), 1)); L.set("so", eur(add(1), 1)); L.set("se", eur(add(2), 1)); L.set("p", pval(p));
    L.say(p <= 0.05 ? `The lines are not parallel: the 20 % discount changes revenue by about ${eur(add(1), 0)} in the social channel and by about ${eur((add(0) + add(2)) / 2, 0)} in the other two. The test confirms an interaction (${SVL.peq(p)}). A single “effect of the discount” would describe none of the channels correctly.` : `The lines are roughly parallel: the discount adds a similar amount in every channel, and the differences between the three slopes are within what chance produces (${SVL.peq(p)}). ` + (L.s.extra === 0 ? "Here it makes sense to speak of “the” effect of the discount." : "But not finding an interaction does not prove that there is none: in this simulation the discount truly works differently in the social channel, and the experiment is too small or too noisy to show it."));
  },
  read: T`<p>Left to right: the three discount levels. Height: average revenue. One line per channel; the small bars show one standard error up and down. Parallel lines mean the discount has the same effect in every channel.</p>`,
  tryit: ["Set the extra effect to 0. The lines should be parallel. Run several experiments: how parallel are they in practice?", "Set the extra effect to 20. Describe the discount's effect in one honest sentence.", "With the default extra effect of 8, reduce the customers per combination to 10. Can the experiment still detect the interaction?"],
  shows: T`<p>An interaction means the lines are not parallel. Detecting one takes considerably more data than detecting a main effect, because it is a difference between differences.</p>`
});

SVL.lab("u07-ranks", {
  title: "One wild value against two tests", simulated: false,
  lead: T`Two groups of 14 values. Group B is clearly higher. <b>Drag any dot</b>, or add a wild value, and watch what each test makes of it.`,
  controls: [B("wild", "Add a wild value to group A", { primary: true }), B("reset", "Start over")],
  plots: [{ id: "main", height: 200, label: "Values of two groups as dots on a common axis" }],
  stats: [["t", "Welch t-test: p"], ["u", "Mann–Whitney test: p"], ["dm", "Difference of averages (B − A)"], ["dmed", "Difference of medians"], ["pab", "A random B beats a random A in"]],
  init(L) { L.a0 = [38, 41, 43, 44, 46, 47, 49, 50, 51, 53, 55, 57, 60, 62]; L.b0 = [45, 49, 52, 53, 55, 57, 58, 59, 61, 63, 64, 66, 69, 73]; L.a = L.a0.slice(); L.b = L.b0.slice(); },
  actions: { wild(L) { if (L.a.length < 16) L.a.push(190); }, reset(L) { L.a = L.a0.slice(); L.b = L.b0.slice(); } },
  draw(L) {
    const { a, b } = L, P = L.P.main, hi = Math.max(100, S.max(a.concat(b)) + 12), w = S.welch(b, a), u = S.mannWhitney(b, a);
    P.begin([25, hi], [0, 1], { yaxis: false, grid: false, xlabel: "value", ml: 30 });
    P.textPx(6, P.Y(0.7), "A", { base: "middle", color: "ink", weight: 600 }).textPx(6, P.Y(0.3), "B", { base: "middle", color: "ink", weight: 600 });
    P.dots(a, a.map(() => 0.7), { color: "blue", r: 6 }).dots(b, b.map(() => 0.3), { color: "orange", r: 6, shape: "square" });
    P.seg(S.mean(a), 0.56, S.mean(a), 0.84, { color: "ink", width: 2.5 }).seg(S.mean(b), 0.16, S.mean(b), 0.44, { color: "ink", width: 2.5 });
    P.legend([{ label: "group A", color: "blue", kind: "circle" }, { label: "group B", color: "orange", kind: "square" }, { label: "group average", color: "ink" }]);
    const pts = a.map((v, i) => ["a", i]).concat(b.map((v, i) => ["b", i]));
    P.drag({ hit: p => { let best = null, bd = 16; pts.forEach(([g, i]) => { const d = Math.hypot(P.X(L[g][i]) - p.px, P.Y(g === "a" ? 0.7 : 0.3) - p.py); if (d < bd) { bd = d; best = [g, i]; } }); return best; }, move: (h, p) => { L[h[0]][h[1]] = Math.round(S.clamp(p.x, 25, 220)); L.redraw(); } });
    L.set("t", pval(w.p)); L.set("u", pval(u.p)); L.set("dm", fmt(w.diff, 1)); L.set("dmed", fmt(S.median(b) - S.median(a), 1)); L.set("pab", pct(u.auc, 0) + " of pairs");
    L.say(w.p > 0.05 && u.p <= 0.05 ? `The t-test has lost the difference (${SVL.peq(w.p)}): the wild value drags group A's average up and inflates its spread. The rank test still sees it (${SVL.peq(u.p)}), because for ranks the wild value is merely “the largest”, however large it is.` : w.p <= 0.05 && u.p <= 0.05 ? `Both tests agree that B is higher (t-test ${SVL.peq(w.p)}, rank test ${SVL.peq(u.p)}). With well-behaved data the two give nearly the same answer.` : `t-test ${SVL.peq(w.p)}, rank test ${SVL.peq(u.p)}.`);
  },
  read: T`<p>Top row: group A. Bottom row: group B. The short black lines are the two averages.</p>`,
  tryit: ["Compare the two p-values at the start. Then add the wild value.", "Drag the wild value back and forth between 100 and 220. Which p-value moves, which does not?", "Remove the difference: drag B's dots down until the rank test no longer finds one."],
  shows: T`<p>A test on averages can be overturned by a single value; a test on ranks cannot. With clean, bell-shaped data they agree, so the rank test is cheap insurance when you do not trust the tails.</p>`
});

SVL.lab("u07-chi2", {
  title: "Observed against expected",
  lead: T`A survey of streaming subscribers by age group and plan (exercise 7.5). Each cell shows the observed count and, in brackets, the count expected if plan and age were unrelated. Colour shows the gap.`,
  controls: [R("s", "How strongly the choice of plan depends on age", 0, 1.5, 0.05, 1, { sim: true, fmt: v => (v === 0 ? "not at all" : fmt(v, 2) + " × the exercise") }), R("scale", "Number of people surveyed", 0.2, 4, 0.1, 1, { sim: true, fmt: v => fmt(Math.round(1000 * v), 0) }), B("again", "New survey", { again: true })],
  plots: [{ id: "main", height: 270, label: "Table of observed and expected counts of plan by age group, shaded by residual" }],
  stats: [["chi", "Chi-square"], ["df", "Degrees of freedom"], ["p", "p-value"], ["v", "Cramér's V (0 to 1)"]],
  sim(L) {
    const pr = [[0.55, 0.33, 0.12], [0.35, 0.42, 0.23], [0.30, 0.42, 0.28], [0.45, 0.40, 0.15]], nr = [220, 310, 270, 200], tot = 1000, base = [0, 1, 2].map(j => S.sum(pr.map((p, i) => p[j] * nr[i])) / tot), r = L.rng;
    L.data = pr.map((p, i) => { const q = p.map((v, j) => Math.max(0.005, base[j] + L.s.s * (v - base[j]))), sq = S.sum(q), n = Math.round(nr[i] * L.s.scale), c = [0, 0, 0]; for (let k = 0; k < n; k++) c[r.categorical(q.map(v => v / sq))]++; return c; });
  },
  draw(L) {
    const Tb = L.data, c2 = S.chi2Table(Tb), P = L.P.main, rows = ["18–29", "30–44", "45–59", "60+"], cols = ["Basic", "Standard", "Premium"];
    P.begin([0, 3], [0, 4], { xaxis: false, yaxis: false, grid: false, ml: 70, mt: 14 });
    for (let i = 0; i < 4; i++) { P.textPx(8, P.Y(3.5 - i), rows[i], { base: "middle", color: "ink" }); for (let j = 0; j < 3; j++) { const r = c2.resid[i][j]; P.rect(j + 0.03, 3 - i + 0.04, j + 0.97, 4 - i - 0.04, { color: r >= 0 ? "blue" : "red", alpha: Math.min(0.8, Math.abs(r) / 5.5) + 0.03 }); P.text(j + 0.5, 3.5 - i, Tb[i][j] + "  (" + fmt(c2.expected[i][j], 0) + ")", { align: "center", color: "ink", size: 13, weight: 600, dy: 4, halo: false }); } }
    cols.forEach((cn, j) => P.textPx(P.X(j + 0.5), P.m.t - 6, cn, { align: "center", color: "ink" }));
    P.legend([{ label: "more than expected", color: "blue", kind: "rect" }, { label: "fewer than expected", color: "red", kind: "rect" }, { label: "numbers: observed (expected)", color: "mute", kind: "rect" }]);
    L.set("chi", fmt(c2.chi2, 1)); L.set("df", String(c2.df)); L.set("p", pval(c2.p)); L.set("v", fmt(c2.cramersV, 2));
    let bi = 0, bj = 0; c2.resid.forEach((rw, i) => rw.forEach((v, j) => { if (Math.abs(v) > Math.abs(c2.resid[bi][bj])) { bi = i; bj = j; } }));
    L.say(c2.p <= 0.05 ? `Plan and age are related (${SVL.peq(c2.p)}). The largest gap: customers aged ${rows[bi]} on ${cols[bj]} number ${Tb[bi][bj]}, where ${fmt(c2.expected[bi][bj], 0)} would be expected. Cramér's V of ${fmt(c2.cramersV, 2)} says the relationship is ${c2.cramersV < 0.1 ? "very weak" : c2.cramersV < 0.2 ? "weak" : c2.cramersV < 0.35 ? "moderate" : "strong"}, whatever the p-value.` : `The observed counts are close to the expected ones (${SVL.peq(c2.p)}): no evidence that the plan depends on age.`);
  },
  read: T`<p>Rows: age groups. Columns: plans. Bold number: customers observed. In brackets: customers expected if every age group chose plans in the same proportions. Blue cells hold more than expected, red cells fewer; the stronger the colour, the larger the gap relative to chance.</p>`,
  tryit: ["Which age groups over-buy Basic, which Premium? Read it from the colours.", "Set the dependence to “not at all” and run several surveys. Faint colours still appear: that is chance.", "Keep a weak dependence (0.25) and raise the number surveyed to 4,000. The p-value becomes tiny. What does Cramér's V do?"],
  shows: T`<p>The chi-square test compares a table with the table independence would produce. The p-value mixes strength of relationship and sample size; the coloured gaps and Cramér's V tell you where the relationship is and how strong.</p>`
});

SVL.lab("u07-2x2", {
  title: "One trial, four numbers", simulated: false,
  lead: T`Each panel shows 100 patients. Coloured squares are pain-free after two hours. Start with the migraine trial of exercise 7.6, then change the two rates.`,
  controls: [R("p0", "Pain-free with placebo", 0.01, 0.95, 0.01, 0.29, { fmt: v => pct(v, 0) }), R("p1", "Pain-free with the drug", 0.01, 0.99, 0.01, 0.64, { fmt: v => pct(v, 0) }), R("n", "Patients per group in the trial", 10, 400, 1, 22)],
  plots: [],
  stats: [["rd", "Absolute difference"], ["nnt", "Number needed to treat"], ["rr", "Relative “risk” (ratio of shares)"], ["or", "Odds ratio"], ["p", "Fisher's exact test, p"]],
  init(L) {
    const el = SVL.el, mk = t => { const box = el("div", null, [el("div", { class: "plot-title", text: t })]); return box; };
    const a = mk("Placebo: 100 patients"), b = mk("Drug: 100 patients"); L.extra.append(el("div", { class: "lab-plots cols-2" }, [a, b])); L.ia = SVL.icons(a, { cols: 20, label: "100 patients on placebo" }); L.ib = SVL.icons(b, { cols: 20, label: "100 patients on the drug" });
  },
  draw(L) {
    const { p0, p1, n } = L.s, k0 = Math.round(p0 * 100), k1 = Math.round(p1 * 100);
    L.ia.draw([{ n: k0, color: "blue" }, { n: 100 - k0, color: "mute", alpha: 0.45 }], 20); L.ib.draw([{ n: k1, color: "blue" }, { n: 100 - k1, color: "mute", alpha: 0.45 }], 20);
    const rd = p1 - p0, rr = p1 / p0, or = (p1 / (1 - p1)) / (p0 / (1 - p0)), a = Math.round(p1 * n), c = Math.round(p0 * n), fp = S.fisher(a, n - a, c, n - c).p;
    L.set("rd", (rd >= 0 ? "+" : "−") + fmt(Math.abs(rd) * 100, 0) + " points"); L.set("nnt", Math.abs(rd) < 0.005 ? "–" : fmt(1 / Math.abs(rd), 1)); L.set("rr", fmt(rr, 2)); L.set("or", fmt(or, 2)); L.set("p", pval(fp));
    L.say(Math.abs(rd) < 0.005 ? "Both groups have the same rate: no effect by any measure." : `Of 100 patients, ${k0} are pain-free on placebo and ${k1} on the drug: <b>${fmt(Math.abs(k1 - k0), 0)} ${rd > 0 ? "more" : "fewer"} per 100</b>, so about ${fmt(1 / Math.abs(rd), 0)} must be treated for one ${rd > 0 ? "extra success" : "success fewer"}. The same data as a ratio: ${fmt(rr, 1)} times the rate. As an odds ratio: ${fmt(or, 1)}. ` + (Math.abs(or - rr) / rr > 0.25 ? "The outcome is common, so the odds ratio is much further from 1 than the relative risk; reading it as “" + fmt(or, 1) + " times as likely” would be wrong." : Math.max(p0, p1) <= 0.1 ? "The outcome is rare, so odds ratio and relative risk nearly agree." : "The outcome is not rare, but the two rates are close together, so odds ratio and relative risk do not differ much here.") + ` With ${n} patients per group, Fisher's test gives ${SVL.peq(fp)}.`);
  },
  read: T`<p>Two blocks of 100 squares. Blue squares are patients with the outcome. Compare the blue areas: their difference is the absolute effect, their ratio the relative effect.</p>`,
  tryit: ["Keep the ratio at about 2 but make the outcome rare: 2 % against 4 %. What happens to the number needed to treat? To the gap between odds ratio and relative risk?", "Set 50 % against 75 %. Which of the four numbers sounds most impressive? Which is most useful to a patient?", "With 29 % against 64 %, how few patients per group still give p below 0.05?"],
  shows: T`<p>Absolute and relative measures answer different questions and can leave opposite impressions. Report both. The odds ratio exaggerates when read as a relative risk unless the outcome is rare.</p>`
});
})();
