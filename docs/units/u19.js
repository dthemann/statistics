/* Unit 19 — Equivalence, non-inferiority and meta-analysis (notebook 19_equivalence_meta_analysis.ipynb, new in the pull request) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;
const sgn = (v, d = 1) => (v >= 0 ? "+" : "−") + fmt(Math.abs(v), d);
const pTxt = v => { const t = pval(v); return t.startsWith("<") ? "p " + t : "p = " + t; };
const bcgData = (drop) => {
  const b = SVL.data.bcg, idx = b.trial.map((_, i) => i).filter(i => !(drop && b.trial[i].startsWith("TPT")));
  return idx.map(i => { const a = b.tbv[i], bb = b.ntv[i], c = b.tbc[i], d = b.ntc[i]; return { name: b.trial[i], lat: b.lat[i], y: Math.log((a / (a + bb)) / (c / (c + d))), v: 1 / a - 1 / (a + bb) + 1 / c - 1 / (c + d) }; });
};

SVL.unit({
  n: 19, part: 5, title: "No worse, and all the evidence together", short: "Equivalence & meta-analysis", nb: "19_equivalence_meta_analysis",
  ask: "How do you show that something is the same or no worse, and how do you combine several studies of the same question?",
  time: [75, 165, 285],
  plan: "A long session, about 1 h 15 min. In the notebook, sections 1 to 3 repeat what the session showed and can be read quickly.",
  goals: [
    "explain why a non-significant difference is not evidence of no difference",
    "test equivalence with a margin and two one-sided tests, or with a 90 % confidence interval",
    "read one confidence interval against zero and against a margin: better, equivalent, non-inferior, inconclusive",
    "judge a non-inferiority comparison, including why sloppiness favours the claim",
    "combine studies with inverse-variance weights and read a forest plot",
    "measure heterogeneity (Q, I², τ) and use random effects and a prediction interval",
    "recognise publication bias in a funnel plot, and know the limits of Egger's test",
    "explain where a non-inferiority margin comes from"
  ],
  html: T`
<h2>“Not significant” is not “the same”</h2>
<aside class="plain"><p>Every test so far asked whether two things <i>differ</i>. Many decisions need the opposite. A cheaper analyser should give the <i>same</i> readings as the old one. A generic tablet should act <i>like</i> the original. A tablet should work <i>no worse</i> than an injection. A large p-value shows none of this. It says only that the data are not surprising if there is no difference, and a small or noisy study is never surprising.</p>
<p>The confidence interval makes the problem visible: it lists every difference compatible with the data. If it runs from “much worse” to “much better”, the study has not shown that the two are alike. It has shown nothing.</p></aside>
<div data-predict="u19-p1"></div>
<aside class="key"><p><i>Absence of evidence is not evidence of absence.</i> To show that two things are alike, say in advance how large a difference would matter, then show that the difference is smaller than that.</p></aside>

<h2>Equivalence: a margin and two one-sided tests</h2>
<aside class="plain"><p>Fix an <b>[[equivalence margin]]</b> Δ before collecting data: the largest difference that would not matter in practice. Then turn the test around. The starting assumption is now that the difference is at least Δ in one direction or the other, and the data must refute both possibilities. This is done by <b>[[two one-sided tests]]</b>: one shows that the difference is above −Δ, the other that it is below +Δ. Both must succeed.</p>
<p>There is a shortcut that makes this easy to see. The two tests at the 5 % level succeed exactly when the <b>90 % confidence interval</b> (not the 95 % one) lies entirely inside the band from −Δ to +Δ.</p></aside>
<div data-formula="u19-tost"></div>
<p>The best-known application is <b>[[bioequivalence]]</b>. A generic tablet is approved if the ratio of the average amount of drug in the blood (generic to original) lies between 80 % and 125 % with 90 % confidence. Each volunteer takes both tablets, with a pause in between, so every volunteer is compared with themselves.</p>
<div data-lab="u19-tost"></div>
<aside class="trap"><p>In an equivalence study imprecision counts <i>against</i> the claim. A difference test is the other way round: there, a small and noisy study simply fails to find a difference, and that failure is sometimes misread as proof of sameness. Putting the burden of proof on similarity prevents exactly this.</p></aside>

<h2>One interval, several verdicts</h2>
<aside class="plain"><p>Draw the confidence interval of a difference next to two references: zero (no difference) and the margins (the smallest difference that matters). Where the interval lies relative to them gives the whole verdict. Superior, equivalent, non-inferior, inferior or inconclusive: one picture answers all of these questions, while a p-value answers only one.</p></aside>
<div data-lab="u19-verdict"></div>

<h2>Non-inferiority</h2>
<aside class="plain"><p>A new treatment is often not meant to work better. It is meant to be easier (a tablet instead of an injection), cheaper or gentler, and it is good enough if it works <i>not much worse</i>. A <b>[[non-inferiority]]</b> comparison has a single margin M: the largest loss that would still be acceptable in exchange for the other advantages. The new treatment is non-inferior if the confidence interval for “new minus standard” lies entirely above −M.</p></aside>
<div data-formula="u19-ni"></div>
<aside class="plain"><p>Non-inferiority has pitfalls of its own:</p>
<ul>
<li><b>The margin</b> must be fixed before the study and justified. A generous margin makes any treatment “non-inferior”.</li>
<li><b>Sloppiness helps the claim.</b> In a superiority trial, patients who do not take their treatment dilute the difference and make it <i>harder</i> to show superiority. In a non-inferiority trial the same dilution makes it <i>easier</i> to show non-inferiority, because everything that blurs the arms pushes the difference towards zero. The analysis of all patients as randomised (<b>[[intention to treat]]</b>) must therefore be complemented by the analysis of those treated as planned (<b>[[per protocol]]</b>), and both should agree.</li>
<li><b>[[Assay sensitivity]].</b> The comparison means something only if the standard treatment worked as usual in this trial. If neither worked, both are “equally good”.</li>
<li><b>Creep.</b> If each new treatment is compared only with the previous “non-inferior” one, small losses can add up from generation to generation.</li>
</ul></aside>
<div data-lab="u19-ni"></div>

<h2>Combining studies: meta-analysis</h2>
<aside class="plain"><p>Thirteen trials tested whether the BCG vaccine protects against tuberculosis. Some found strong protection, some none. Counting how many were significant (<i>vote counting</i>) is a poor summary: small studies miss real effects. A <b>[[meta-analysis]]</b> combines the estimates themselves and weights each by its precision. In the simplest model, the <b>[[common-effect model]]</b>, all studies estimate the same true effect and differ only by chance; the pooled estimate is then a weighted average with <b>[[inverse-variance weight]]s</b>. The result is shown in a <b>[[forest plot]]</b>.</p></aside>
<div data-formula="u19-iv"></div>
<div data-lab="u19-forest"></div>

<h2>When studies disagree</h2>
<aside class="plain"><p>Studies differ in populations, doses, settings and years, so their <i>true</i> effects may differ too. This is <b>[[heterogeneity]]</b>. It is measured by asking whether the estimates scatter more around the pooled value than their standard errors allow. If they do, a <b>[[random-effects model]]</b> treats the true effects of the studies as drawn from a distribution, estimates its average and its spread τ (the [[between-study variance]] is τ²), and widens the interval accordingly. It is the mixed model of week 16, applied to studies instead of patients.</p></aside>
<div data-formula="u19-het"></div>
<div data-formula="u19-re"></div>
<div data-predict="u19-p2"></div>
<div data-lab="u19-hetero"></div>
<aside class="trap"><p>A random-effects model does not explain heterogeneity; it only admits it. With strong heterogeneity, report the [[prediction interval]] (where the effect in a new setting is likely to lie) and look for the causes. For BCG, the distance of the trial from the equator explains most of the disagreement; a regression of study results on study characteristics is a <b>[[meta-regression]]</b>.</p></aside>
<div data-lab="u19-metareg"></div>

<h2>Missing studies: publication bias</h2>
<aside class="plain"><p>A meta-analysis can only combine the studies it finds. Studies with exciting, significant results are published more often, sooner and more prominently than studies that found nothing. If the unexciting ones are missing, the pooled estimate is too optimistic: this is <b>[[publication bias]]</b>, the winner's curse of week 8 on the scale of a whole literature.</p>
<p>A <b>[[funnel plot]]</b> shows each study's estimate against its standard error, precise studies at the top. Without bias the studies form a symmetric funnel around the true effect. If small studies with unfavourable results are missing, one side of the funnel's lower part is empty. <b>[[Egger's test]]</b> turns this into a regression and asks whether small studies report systematically larger effects (a <b>[[small-study effect]]</b>).</p></aside>
<div data-lab="u19-funnel"></div>
<aside class="trap"><p>A non-significant Egger test does not clear a literature. The test has little power with a few dozen studies, and it is nearly blind to selection that strikes studies of every size alike. Search trial registries and regulatory documents for unpublished results, and compare the pooled estimate with that of the most precise studies.</p></aside>

<h2>Where a non-inferiority margin comes from</h2>
<aside class="plain"><p>“Not much worse than the standard” only helps if the standard itself is clearly better than nothing. The margin is therefore derived from a meta-analysis of the trials that compared the standard treatment with placebo. Its conservative end, the limit of the confidence interval closest to no effect, is called M₁: a new treatment that is no worse than the standard by more than M₁ still beats placebo. The margin actually used, M₂, is a fraction of it, often half: the new treatment must keep at least half of the standard's proven benefit.</p></aside>
<div data-formula="u19-margin"></div>
<p>The derivation rests on the <b>constancy assumption</b>: the standard treatment must work in the new trial's patients as well as it did in the old placebo-controlled trials. Changes in diagnosis, background care or patient populations erode this, which is one reason why margins are debated.</p>
`,
  work: T`<p><b>Equivalence and synthesis in pharmaceutical and commercial work.</b></p>
<ul>
<li><b>Generics and biosimilars.</b> Approval rests on equivalence, not superiority: bioequivalence with the 80–125 % rule for generics, equivalence margins on clinical or pharmacodynamic endpoints for biosimilars. “No significant difference” is never the argument.</li>
<li><b>New formulations and routes.</b> An oral or subcutaneous form, a longer dosing interval or a cheaper manufacturing site is usually tested for non-inferiority. Read the margin, its justification and both the intention-to-treat and per-protocol results before repeating a claim of “as effective as”.</li>
<li><b>Method and data-source changes.</b> A new market-data provider, a new laboratory method or a revised patient-counting algorithm should be shown to agree with the old one within a margin agreed in advance, both on average and for individual values (limits of agreement, exercise 19.1).</li>
<li><b>Evidence summaries.</b> Value dossiers and health-technology assessments combine trials; where treatments were never compared directly, network meta-analyses extend the same ideas to indirect comparisons through common comparators. Check the heterogeneity, the prediction interval and whether unpublished trials were searched.</li>
<li><b>Tests across markets.</b> The same campaign, price change or website change tested in several countries is a small meta-analysis (exercise 19.3). Use random effects, report the prediction interval for a new market, and judge small markets in the light of the others instead of by their own noisy result.</li>
</ul>`,
  quiz: [
    { q: "A study of 15 patients per group compares two suppliers' tablets and finds p = 0.35. The report concludes that the tablets are equivalent. What is wrong?", options: ["Nothing.", "A non-significant result is not evidence of no difference; equivalence needs a margin and a confidence interval inside it.", "p must be below 0.05 for equivalence.", "The sample is too large."], answer: 1, why: "With 15 per group the interval is probably wide, compatible with large differences in either direction. Equivalence is shown only if the (90 %) confidence interval lies inside a margin fixed in advance." },
    { q: "Equivalence is tested at the 5 % level by two one-sided tests. Which confidence interval must lie inside the margins?", options: ["The 95 % interval", "The 90 % interval", "The 99 % interval", "The 80 % interval"], answer: 1, why: "Each one-sided test at 5 % corresponds to one end of a 90 % interval, which leaves 5 % outside on each side." },
    { q: "A huge study finds that two analysers differ by 0.1 units (95 % CI 0.05 to 0.15), with p < 0.001. The equivalence margin is ±0.5. What is the verdict?", options: ["They are different, so not equivalent.", "They are both different and equivalent: the difference is real but lies well inside the margin.", "The result is inconclusive.", "The p-value is too small to be trusted."], answer: 1, why: "Significance and equivalence answer different questions. The interval excludes zero (a real difference) and lies inside ±0.5 (an unimportant one)." },
    { q: "In a non-inferiority trial, many patients in both arms did not take their treatment. The intention-to-treat analysis shows non-inferiority, the per-protocol analysis does not. What do you conclude?", options: ["Non-inferiority is shown, because intention to treat is the primary analysis.", "Be cautious: in non-inferiority trials poor adherence blurs the difference and favours the claim, so the disagreement means non-inferiority is not convincingly shown.", "The per-protocol analysis is always wrong.", "The new treatment is superior."], answer: 1, why: "Dilution pushes the difference towards zero, which helps a non-inferiority claim. Both analyses should agree before the claim is accepted." },
    { q: "A meta-analysis of 12 trials reports I² = 85 %. What does that mean?", options: ["85 % of the trials are significant.", "The trials disagree far more than chance allows: most of the variation between their results is real.", "The pooled effect explains 85 % of the outcome.", "The random-effects model fits 85 % of the data."], answer: 1, why: "I² is the share of the variation between study estimates that goes beyond chance. With 85 %, the average effect hides large differences; use random effects, report the prediction interval and look for the reasons." },
    { q: "A funnel plot of 25 published studies looks lopsided, but Egger's test gives p = 0.20. What follows?", options: ["There is no publication bias.", "Nothing reassuring: the test has little power with 25 studies, and the lopsided funnel remains a warning.", "The studies must be excluded.", "The pooled estimate is exact."], answer: 1, why: "A non-significant test is not evidence that bias is absent, the first lesson of this unit again. Compare with the most precise studies and look for unpublished ones." },
    { q: "Placebo-controlled trials show that the standard drug raises the response rate by 25 percentage points (95 % CI 20 to 30). Half of its effect may be lost. What is the non-inferiority margin?", options: ["25 points", "12.5 points", "10 points", "20 points"], answer: 2, why: "M₁ is the conservative end of the interval, 20 points; M₂ = 50 % of M₁ = 10 points." }
  ],
  traps: [
    "Concluding “no difference” or “equivalent” from a non-significant test.",
    "Choosing the equivalence or non-inferiority margin after seeing the data.",
    "Using the 95 % interval for a test of equivalence at the 5 % level (it is the 90 % interval).",
    "Accepting non-inferiority from an intention-to-treat analysis alone when adherence was poor.",
    "Combining studies by counting how many were significant.",
    "Reporting a common-effect estimate and its narrow interval when the studies clearly disagree.",
    "Reporting only the average of a heterogeneous meta-analysis without the prediction interval.",
    "Taking a non-significant Egger test as proof that a literature is free of publication bias.",
    "Reading a meta-regression across studies as a causal relationship within patients."
  ],
  terms: [
    ["equivalence margin", "The largest difference that is considered unimportant, fixed before a study; equivalence is shown if the difference is credibly smaller."],
    ["two one-sided tests", "The standard test of equivalence (TOST): one test shows that the difference is above −Δ, the other that it is below +Δ. Equivalent to a 90 % confidence interval inside the margins."],
    ["bioequivalence", "Equivalence of the amount of drug that reaches the blood from two formulations; for generics, the 90 % interval of the ratio must lie within 80–125 %."],
    ["non-inferiority", "Showing that a new option is not worse than the standard by more than a pre-specified margin: the confidence interval of new minus standard lies above −M."],
    ["non-inferiority margin", "The largest acceptable loss of effect, M; usually derived as a fraction of the standard treatment's proven effect over placebo."],
    ["intention to treat", "Analysing every participant in the group they were randomised to, whatever treatment they actually received."],
    ["per protocol", "Analysing only participants who received the treatment as planned. No longer fully randomised, but less diluted."],
    ["assay sensitivity", "The ability of a trial to detect a difference if there is one; without it, a non-inferiority result is meaningless."],
    ["meta-analysis", "A statistical combination of the results of several studies of the same question."],
    ["forest plot", "The standard picture of a meta-analysis: one row per study with its estimate and confidence interval, and a diamond for the pooled estimate."],
    ["inverse-variance weight", "The weight of a study in a meta-analysis: one over its squared standard error, so that precise studies count more."],
    ["common-effect model", "A meta-analysis that assumes all studies estimate the same true effect; also called the fixed-effect model."],
    ["random-effects model", "A meta-analysis that lets the true effects differ between studies, around an average, with a spread τ that is estimated from the data."],
    ["heterogeneity", "Variation between the true effects of different studies, beyond what chance would produce."],
    ["I²", "The share of the variation between study estimates that is due to real differences rather than chance; above about 75 % is usually called strong."],
    ["between-study variance", "τ², the variance of the true effects across studies in a random-effects model."],
    ["meta-regression", "A regression of study results on study characteristics (such as dose, year or location), weighted by precision."],
    ["publication bias", "Distortion of the published literature because studies with significant or favourable results are more likely to be published."],
    ["funnel plot", "A plot of each study's effect against its standard error; without bias the studies form a symmetric funnel around the true effect."],
    ["small-study effect", "The tendency of small studies to report larger effects than large ones, often a sign of publication bias."],
    ["Egger's test", "A regression test for funnel-plot asymmetry: standardised effect against precision; an intercept far from 0 indicates small-study effects."],
    ["limits of agreement", "Mean difference ± 1.96 standard deviations of the differences between two methods: the range within which most single paired measurements differ."]
  ],
  nbnote: "It tests bioequivalence with two one-sided tests, simulates how poor adherence inflates false non-inferiority claims, works out sample sizes, analyses the 13 BCG vaccine trials with common and random effects (the numbers match the published analysis), and simulates publication bias with funnel plots and Egger's test.",
  exercises: [
    ["19.1", "Equivalence (TOST) and agreement", "Can the cheaper analyser replace the old one?", "Laboratory"],
    ["19.2", "Non-inferiority of proportions", "Is a video consultation as good as a visit?", "Health services"],
    ["19.3", "Common and random effects", "One checkout change, eight countries", "E-commerce"],
    ["19.4", "Meta-regression", "Why does the BCG vaccine protect in some places and not in others? (real data)", "Public health"],
    ["19.5", "Funnel plot and Egger's test", "What do 24 published studies of a sales training really show?", "Evidence review"]
  ]
});

/* ------------------------------------------------------------------ formulas */
SVL.formula("u19-tost", {
  title: "Two one-sided tests for equivalence",
  tex: T`\p{tl}{t_{\text{lower}}}=\frac{\p{est}{\hat\theta}-(\p{D}{-\Delta})}{\p{se}{\operatorname{SE}}},\qquad \p{tu}{t_{\text{upper}}}=\frac{\p{D}{\Delta}-\p{est}{\hat\theta}}{\p{se}{\operatorname{SE}}}`,
  say: "t lower equals the estimated difference minus minus delta, divided by its standard error; t upper equals delta minus the estimated difference, divided by its standard error. Equivalence is shown if both exceed the one-sided critical value.",
  parts: [
    ["est", T`\hat\theta`, "estimated difference", "For example new minus old; for bioequivalence the difference of the logarithms, which is the logarithm of the ratio."],
    ["D", T`\pm\Delta`, "equivalence margin", "The smallest difference that matters, fixed in advance. For bioequivalence: ln 0.80 = −0.223 and ln 1.25 = +0.223."],
    ["se", T`\operatorname{SE}`, "standard error", "The precision of the estimate (week 5)."],
    ["tl", T`t_{\text{lower}}`, "distance from the lower margin", "How many standard errors the estimate lies above −Δ."],
    ["tu", T`t_{\text{upper}}`, "distance from the upper margin", T`How many standard errors it lies below +Δ. Both must exceed \(t_{1-\alpha,\,df}\), about 1.7 for α = 0.05; then the 90 % interval lies inside the margins.`]
  ],
  example: T`<p>\(\hat\theta = 0.8\), \(\operatorname{SE} = 0.6\), \(\Delta = 2\), 24 degrees of freedom (critical value 1.71).</p>
<p>\(t_{\text{lower}} = (0.8 + 2)/0.6 = 4.67\), \(t_{\text{upper}} = (2 - 0.8)/0.6 = 2.0\). Both exceed 1.71: equivalent. The 90 % interval, \(0.8 \pm 1.71 \times 0.6\), runs from −0.23 to 1.83, inside ±2.</p>`,
  why: T`<p>The burden of proof lies on similarity: the starting assumption is “not equivalent”, and an imprecise study cannot overturn it.</p>`
});
SVL.formula("u19-ni", {
  title: "Non-inferiority",
  tex: T`\text{non-inferior if}\quad \p{est}{\hat\theta}\;-\;\p{z}{z_{0.975}}\,\p{se}{\operatorname{SE}} \;>\; \p{M}{-M}`,
  say: "the new treatment is non-inferior if the estimated difference minus 1.96 standard errors, the lower end of the 95 % interval, lies above minus M.",
  parts: [
    ["est", T`\hat\theta`, "estimated difference", "New minus standard, positive meaning better."],
    ["z", T`z_{0.975}`, "1.96", "The lower end of the two-sided 95 % interval, which corresponds to a one-sided test at 2.5 %."],
    ["se", T`\operatorname{SE}`, "standard error", "For a difference in response rates: the square root of p₁(1 − p₁)/n₁ + p₂(1 − p₂)/n₂."],
    ["M", T`-M`, "the margin", "The largest acceptable loss, fixed in advance and justified clinically and statistically."]
  ],
  example: T`<p>Response rates 68 % (new tablet) and 71 % (standard injection), 300 patients each, margin 10 points. \(\hat\theta = -3\) points, \(\operatorname{SE} = 3.76\) points, lower end \(-3 - 1.96 \times 3.76 = -10.4\).</p>
<p>Just below −10: non-inferiority is <i>not</i> shown, although the estimate is only 3 points worse. More patients would narrow the interval.</p>`,
  why: T`<p>If the lower end also lies above 0, superiority can be claimed as well. The reverse, switching to non-inferiority after a failed superiority trial, is only acceptable if the margin was fixed beforehand.</p>`
});
SVL.formula("u19-iv", {
  title: "Inverse-variance pooling (common effect)",
  tex: T`\p{ce}{\hat\theta_{\text{CE}}}=\frac{\sum_i \p{w}{w_i}\,\p{y}{y_i}}{\sum_i \p{w}{w_i}},\qquad \p{w}{w_i}=\frac{1}{\p{v}{v_i}},\qquad \p{se}{\operatorname{SE}(\hat\theta_{\text{CE}})}=\frac{1}{\sqrt{\sum_i w_i}}`,
  say: "the pooled estimate is the weighted average of the study estimates, each weighted by one over its squared standard error; its standard error is one over the square root of the sum of the weights.",
  parts: [
    ["y", T`y_i`, "estimate of study i", "On a scale on which it is roughly normal: a difference in means, or the logarithm of a risk ratio or odds ratio."],
    ["v", T`v_i`, "squared standard error", T`For a log risk ratio: \(1/a - 1/(a+b) + 1/c - 1/(c+d)\) (week 7).`],
    ["w", T`w_i`, "weight", "Precise studies count more."],
    ["ce", T`\hat\theta_{\text{CE}}`, "pooled estimate", "The common-effect estimate."],
    ["se", T`\operatorname{SE}`, "its standard error", "More studies, more total weight, smaller standard error."]
  ],
  example: T`<p>Two studies: \(y_1 = -0.5\) with \(v_1 = 0.04\), \(y_2 = -0.1\) with \(v_2 = 0.01\). Weights 25 and 100.</p>
<p>\(\hat\theta_{\text{CE}} = (25 \times (-0.5) + 100 \times (-0.1))/125 = -0.18\), standard error \(1/\sqrt{125} = 0.089\).</p>`,
  why: T`<p>This is exactly right if all studies measure the same true effect. If they do not, the next two formulas apply.</p>`
});
SVL.formula("u19-het", {
  title: "Heterogeneity: Q and I²",
  tex: T`\p{Q}{Q}=\sum_i \p{w}{w_i}\,(\p{y}{y_i}-\p{ce}{\hat\theta_{\text{CE}}})^2,\qquad \p{I}{I^2}=\max\Big(0,\ \frac{\p{Q}{Q}-(\p{k}{k}-1)}{\p{Q}{Q}}\Big)`,
  say: "Q is the weighted sum of squared distances of the studies from the pooled estimate. I squared is Q minus k minus one, divided by Q, and at least zero.",
  parts: [
    ["Q", T`Q`, "Cochran's Q", "If all studies estimate one effect, Q follows a chi-square distribution with k − 1 degrees of freedom, so it is about k − 1 on average."],
    ["w", T`w_i`, "weight", "One over the squared standard error, as before."],
    ["y", T`y_i`, "study estimate", ""],
    ["ce", T`\hat\theta_{\text{CE}}`, "common-effect estimate", ""],
    ["k", T`k`, "number of studies", ""],
    ["I", T`I^2`, "I squared", "The share of the variation between the study estimates that goes beyond chance. 0 % means the studies agree as well as chance allows."]
  ],
  example: T`<p>The 13 BCG trials: \(Q = 152\) on 12 degrees of freedom. \(I^2 = (152 - 12)/152 = 0.92\): 92 % of the variation is real.</p>`,
  why: T`<p>I² depends on the precision of the studies: the same real spread of effects gives a higher I² when the studies are large. It describes how much of what you see is signal, not how large the differences are; that is τ.</p>`
});
SVL.formula("u19-re", {
  title: "Random effects and the prediction interval",
  tex: T`\p{wr}{w_i^*}=\frac{1}{\p{v}{v_i}+\p{tau}{\hat\tau^2}},\qquad \text{prediction interval: }\ \p{re}{\hat\theta_{\text{RE}}}\pm \p{t}{t_{k-2}}\sqrt{\p{tau}{\hat\tau^2}+\operatorname{SE}(\hat\theta_{\text{RE}})^2}`,
  say: "random-effects weights are one over the study's own variance plus the between-study variance tau squared; the prediction interval is the random-effects estimate plus or minus a t quantile times the square root of tau squared plus the squared standard error.",
  parts: [
    ["tau", T`\hat\tau^2`, "between-study variance", T`How much the true effects of the studies differ. The DerSimonian–Laird estimate is \((Q - (k-1))\) divided by \(\sum w_i - \sum w_i^2/\sum w_i\), at least 0.`],
    ["v", T`v_i`, "within-study variance", "The squared standard error of study i."],
    ["wr", T`w_i^*`, "random-effects weight", "Every study carries the between-study variance in addition to its own, so the weights become more equal: even a huge study says nothing about how much settings differ."],
    ["re", T`\hat\theta_{\text{RE}}`, "random-effects estimate", "The estimated average effect across settings, a weighted average with the weights w*."],
    ["t", T`t_{k-2}`, "t quantile", "With k − 2 degrees of freedom, about 2.2 for 13 studies."]
  ],
  example: T`<p>BCG: \(\hat\tau^2 = 0.309\), random-effects risk ratio 0.49 (95 % CI 0.35 to 0.70). The prediction interval runs from 0.14 to 1.77: in a new setting, anything from strong protection to none.</p>`,
  why: T`<p>The confidence interval says where the <i>average</i> effect lies; the prediction interval says where the effect in a <i>new</i> setting may lie. With strong heterogeneity the second is the more useful number.</p>`
});
SVL.formula("u19-margin", {
  title: "The non-inferiority margin",
  tex: T`\p{M1}{M_1}=\text{lower 95 \% limit of the standard's effect vs placebo},\qquad \p{M2}{M_2}=\p{f}{f}\times\p{M1}{M_1}`,
  say: "M one is the conservative end of the 95 % interval for the standard treatment's effect over placebo, from a meta-analysis; M two, the margin used, is a fraction f of M one.",
  parts: [
    ["M1", T`M_1`, "the standard's assured effect", "The smallest effect over placebo compatible with the placebo-controlled trials. A new treatment worse than the standard by less than this still beats placebo."],
    ["f", T`f`, "fraction that may be lost", "Often 0.5: the new treatment keeps at least half of the standard's benefit."],
    ["M2", T`M_2`, "the margin", "The non-inferiority margin of the new trial."]
  ],
  example: T`<p>Standard against placebo: +25 percentage points (95 % CI 20 to 30). \(M_1 = 20\), and with \(f = 0.5\), \(M_2 = 10\) points.</p>`,
  why: T`<p>The margin links the new trial to evidence that is not in it. That is why it rests on the constancy assumption: the standard must still work today as it did in those trials.</p>`
});
SVL.predict("u19-p1", { q: "Two suppliers' tablets are compared in 12 patients each. The difference in effect is not significant (p = 0.40). What can be concluded?", options: ["The tablets are equivalent.", "Nothing about equivalence: the study may simply be too small to see a difference that matters.", "The tablets are different.", "The cheaper supplier is better."], answer: 1, why: "A large p-value says only that the data would not be surprising without a difference. With 12 patients per group the confidence interval is probably wide enough to include differences that matter in either direction." });
SVL.predict("u19-p2", { q: "Ten studies whose true effects differ with the same spread τ. Now every study is made ten times larger. What happens to I²?", options: ["It stays the same, because τ is the same.", "It rises: with more precise studies, a larger share of the visible variation is real.", "It falls.", "It becomes zero."], answer: 1, why: "I² compares real variation (τ²) with chance variation (the studies' own standard errors). Larger studies shrink the chance part, so the same τ² makes up a larger share. I² is not a measure of how much effects differ; τ is. Check it in the lab below." });

/* ------------------------------------------------------------------ labs */
SVL.lab("u19-verdict", {
  title: "One interval, several verdicts",
  simulated: false,
  lead: T`A confidence interval for the difference “new minus old” (positive = better), the zero line and a margin Δ of differences that do not matter. Move the interval and read the verdicts.`,
  controls: [R("est", "Estimated difference", -8, 8, 0.5, 1.5), R("half", "Half-width of the interval", 0.5, 8, 0.5, 2), R("D", "Margin Δ", 1, 6, 0.5, 3)],
  plots: [{ id: "main", height: 170 }],
  stats: [["diff", "Different from zero?"], ["eq", "Equivalent (inside ±Δ)?"], ["ni", "Non-inferior (above −Δ)?"]],
  draw(L) {
    const { est, half, D: Dm } = L.s, lo = est - half, hi = est + half, P = L.P.main;
    P.begin([-12, 12], [-1, 1], { xlabel: "difference new − old", yaxis: false, grid: false, xgrid: true });
    P.rect(-Dm, -1, Dm, 1, { color: "aqua", alpha: 0.18 }); P.vline(-Dm, { color: "aqua", label: "−Δ", left: true }).vline(Dm, { color: "aqua", label: "+Δ" }).vline(0, { color: "ink", dash: false });
    P.hbar(0, lo, hi, { color: "blue", mid: est, width: 5, r: 6 });
    const diff = lo > 0 ? "yes, better" : hi < 0 ? "yes, worse" : "no", eq = lo > -Dm && hi < Dm, ni = lo > -Dm;
    L.set("diff", diff); L.set("eq", eq ? "yes" : "no"); L.set("ni", ni ? "yes" : "no");
    let v;
    if (hi < 0) v = hi < -Dm ? "Worse, by a relevant amount." : lo > -Dm ? "Worse, but by an unimportant amount: the difference is real and still inside the margin." : "Worse; whether by a relevant amount is open.";
    else if (lo > 0) v = lo > Dm ? "Better, by a relevant amount." : hi < Dm ? "Better, but trivially: significant and equivalent at the same time." : "Better; whether by a relevant amount is open. Non-inferior and superior.";
    else v = eq ? "Equivalent: every difference compatible with the data is unimportant." : ni ? "Non-inferior: not worse by a relevant amount; whether it is better is open." : "Inconclusive: the interval includes zero and relevant differences. The study is too small to say anything.";
    L.say(v + " (For equivalence the interval would be the 90 % one; for the other verdicts the 95 % one. The lab uses one interval for simplicity.)");
  },
  read: T`<p>The blue bar is the confidence interval with its estimate. The black line is zero, the band between the two dashed lines the differences that do not matter.</p>`,
  tryit: ["Find a setting that is significant and equivalent at the same time.", "Make the interval wide around zero. Why is that not equivalence?", "Find an interval that is non-inferior but not equivalent."],
  shows: T`<p>The same interval answers several questions at once. Which one matters must be decided before the study, together with the margin.</p>`
});

SVL.lab("u19-tost", {
  title: "Bioequivalence: does the generic pass?",
  lead: T`Volunteers take both tablets. For each, the ratio of the amount of drug in the blood (generic to original) is measured. The generic passes if the 90 % interval of the average ratio lies within 80–125 %.`,
  controls: [R("n", "Volunteers", 6, 60, 2, 24, { sim: true }), R("ratio", "True ratio generic / original", 80, 125, 1, 95, { sim: true, unit: "%" }), R("cv", "Within-person variability (coefficient of variation)", 10, 50, 5, 25, { sim: true, unit: "%" }), B("again", "New study", { again: true })],
  plots: [{ id: "main", height: 170, title: "90 % confidence interval of the ratio" }, { id: "power", height: 230, title: "Chance of passing, by the true ratio (approximate)" }],
  stats: [["est", "Estimated ratio (90 % CI)"], ["tost", "TOST p-value"], ["t", "Ordinary t-test of no difference"], ["pass", "Chance of passing with these settings"]],
  sim(L) { const r = L.rng, sw = Math.sqrt(Math.log(1 + (L.s.cv / 100) ** 2)); L.data.d = S.range(L.s.n, () => r.norm(Math.log(L.s.ratio / 100), Math.SQRT2 * sw)); },
  draw(L) {
    const d = L.data.d, n = d.length, m = S.mean(d), se = S.sd(d) / Math.sqrt(n), tq = D.t.q(0.95, n - 1), lo = m - tq * se, hi = m + tq * se, a = Math.log(0.8), b = Math.log(1.25);
    const pl = D.t.sf((m - a) / se, n - 1), pu = D.t.cdf((m - b) / se, n - 1), ptost = Math.max(pl, pu), pt = 2 * D.t.sf(Math.abs(m / se), n - 1), pass = lo > a && hi < b;
    const xt = [0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.25, 1.4, 1.6], P = L.P.main;
    P.begin([0.6, 1.6], [-1, 1], { xlog: true, xticks: xt, xfmt: v => fmt(100 * v, 0) + " %", yaxis: false, grid: false, xgrid: true, xlabel: "ratio generic / original" });
    P.rect(0.8, -1, 1.25, 1, { color: "aqua", alpha: 0.18 }); P.vline(1, { color: "ink", dash: false });
    P.hbar(0, Math.exp(lo), Math.exp(hi), { color: pass ? "blue" : "orange", mid: Math.exp(m), width: 5, r: 6 });
    const sw = Math.sqrt(Math.log(1 + (L.s.cv / 100) ** 2)), seT = Math.SQRT2 * sw / Math.sqrt(n), tT = D.t.q(0.95, n - 1);
    const pp = th => Math.max(0, D.norm.cdf((b - tT * seT - th) / seT) - D.norm.cdf((a + tT * seT - th) / seT));
    const Q = L.P.power; Q.begin([0.75, 1.33], [0, 1], { xlog: true, xticks: [0.8, 0.9, 1, 1.1, 1.25], xfmt: v => fmt(100 * v, 0) + " %", xlabel: "true ratio", yfmt: v => fmt(100 * v, 0) + " %" });
    Q.rect(0.8, 0, 1.25, 1, { color: "aqua", alpha: 0.12 }); Q.fn(x => pp(Math.log(x)), 0.75, 1.33, { color: "blue" }); Q.dots([L.s.ratio / 100], [pp(Math.log(L.s.ratio / 100))], { color: "orange", r: 6 });
    L.set("est", fmt(100 * Math.exp(m), 1) + " % (" + fmt(100 * Math.exp(lo), 1) + " to " + fmt(100 * Math.exp(hi), 1) + " %)"); L.set("tost", pval(ptost)); L.set("t", pTxt(pt)); L.set("pass", pct(pp(Math.log(L.s.ratio / 100)), 0));
    L.say(pass ? `The interval lies inside 80–125 %: bioequivalent (TOST ${pTxt(ptost)}).${pt < 0.05 ? ` The ordinary t-test calls the tablets different (${pTxt(pt)}); both are true: the difference is real and unimportant.` : ""}`
      : `The interval pokes out of the range: bioequivalence is not shown (TOST ${pTxt(ptost)}).${pt >= 0.05 ? ` The ordinary t-test finds no difference (${pTxt(pt)}), but that does not help: the study cannot exclude a relevant one.` : ""} With these settings a study passes ${pct(pp(Math.log(L.s.ratio / 100)), 0)} of the time.`);
  },
  read: T`<p>Top: the 90 % interval of this study's ratio, blue if it lies inside the acceptance range (shaded), orange if not. Bottom: for this number of volunteers and this variability, the approximate chance that a study passes, depending on the true ratio; the orange dot marks the chosen true ratio.</p>`,
  tryit: ["Set the true ratio to 100 % and the volunteers to 8. How often does a perfect copy pass? Press “New study” a few times.", "Set the variability to 45 %. How many volunteers are needed for a good chance of passing?", "Set the true ratio to 85 %. Can a large study still pass? Should it?"],
  shows: T`<p>A small or noisy study fails even for a perfect copy: imprecision counts against the claim. The chance of passing falls steeply as the true ratio approaches the limits.</p>`
});

SVL.lab("u19-ni", {
  title: "Why a sloppy trial helps a non-inferiority claim",
  simulated: false,
  lead: T`A new treatment against a standard that helps 70 % of patients; untreated patients improve in 40 %. Some patients in both arms do not take their treatment. How often does a trial declare the new treatment non-inferior, depending on how good it truly is?`,
  controls: [R("M", "Margin M", 5, 15, 1, 10, { unit: "points" }), R("n", "Patients per arm", 100, 1000, 50, 500), R("non", "Patients in each arm who do not take their treatment", 0, 60, 5, 30, { unit: "%" })],
  plots: [{ id: "main", height: 320, title: "Chance that the trial claims non-inferiority" }],
  stats: [["bad", "If the new treatment is truly 2 points worse than the margin"], ["good", "If it is truly as good as the standard"]],
  draw(L) {
    const M = L.s.M / 100, n = L.s.n, a = L.s.non / 100, ps = 0.7, pu = 0.4;
    const claim = (th, aa) => { const p1 = (1 - aa) * (ps + th) + aa * pu, p0 = (1 - aa) * ps + aa * pu, d = p1 - p0, se = Math.sqrt(p1 * (1 - p1) / n + p0 * (1 - p0) / n); return D.norm.cdf((d + M) / se - 1.96); };
    const P = L.P.main; P.begin([-25, 5], [0, 1], { xlabel: "true difference new − standard, percentage points", yfmt: v => fmt(100 * v, 0) + " %" });
    P.rect(-25, 0, -L.s.M, 1, { color: "orange", alpha: 0.08 });
    P.fn(x => claim(x / 100, 0), -25, 5, { color: "blue" }); P.fn(x => claim(x / 100, a), -25, 5, { color: "orange" });
    P.vline(-L.s.M, { color: "ink", label: "margin −M", left: true }).hline(0.025, { color: "ink2", label: "2.5 %" });
    P.legend([{ label: "everybody takes the treatment", color: "blue" }, { label: L.s.non + " % do not", color: "orange" }, { label: "truly worse than the margin", color: "orange", kind: "box" }]);
    const th = -(L.s.M + 2) / 100;
    L.set("bad", pct(claim(th, 0), 1) + " → " + pct(claim(th, a), 1)); L.set("good", pct(claim(0, 0), 0) + " → " + pct(claim(0, a), 0));
    L.say(a === 0 ? "With full adherence, a treatment that is truly worse than the margin is rarely declared non-inferior: at most 2.5 % of trials, at the margin itself." : `When ${L.s.non} % of patients in each arm do not take their treatment, both arms move towards the untreated rate of 40 %, the difference shrinks, and a treatment truly 2 points worse than the margin is declared non-inferior in ${pct(claim(th, a), 1)} of trials instead of ${pct(claim(th, 0), 1)}.`);
  },
  read: T`<p>Horizontal axis: how good the new treatment truly is, compared with the standard. Vertical axis: the chance that the trial's 95 % interval lies above −M, so that non-inferiority is claimed. In the shaded region the new treatment is truly worse than the margin, and every claim there is wrong. Blue: everybody takes their treatment. Orange: a share does not. (Calculated with the normal approximation, not simulated.)</p>`,
  tryit: ["Set 0 % non-adherence. How high is the blue curve at the margin?", "Raise non-adherence to 50 %. What happens in the shaded region?", "Why does non-adherence lower the curve on the right but raise it on the left?"],
  shows: T`<p>Anything that blurs the difference between the arms pushes the estimate towards zero. In a superiority trial that makes a claim harder; in a non-inferiority trial it makes a false claim easier. Hence the per-protocol analysis.</p>`
});

function forestDraw(P, rows, pooled, opts) {
  const k = rows.length, top = k + 1.2;
  P.begin(opts.xd, [-(pooled.length + 0.2), top], { xlog: opts.log, xticks: opts.xticks, xfmt: opts.xfmt, yaxis: false, grid: false, xgrid: true, xlabel: opts.xlabel, ml: opts.ml || 175 });
  P.vline(opts.ref, { color: "ink2" });
  const wmax = Math.max(...rows.map(r => r.w));
  rows.forEach((r, i) => { const y = k - i; P.textPx(8, P.Y(y), r.name, { base: "middle", color: "ink", size: 11.5 }); P.hbar(y, r.lo, r.hi, { color: "ink2", width: 1.4, cap: 0 }); P.dots([r.est], [y], { color: "blue", shape: "square", r: 2.5 + 6 * Math.sqrt(r.w / wmax) }); });
  pooled.forEach((p, j) => { const y = -0.2 - j; P.textPx(8, P.Y(y), p.name, { base: "middle", color: "ink", size: 11.5, weight: 600 });
    if (p.diamond) P.band([p.lo, p.est, p.hi], [y, y - 0.32, y], [y, y + 0.32, y], { color: p.color, alpha: 0.9 }); else P.hbar(y, p.lo, p.hi, { color: p.color, width: 3, cap: 4 }); });
}

SVL.lab("u19-forest", {
  title: "The 13 BCG vaccine trials",
  simulated: "real",
  lead: T`Tuberculosis among vaccinated and unvaccinated people in 13 trials (Colditz and colleagues, 1994). Risk ratio below 1 means protection.`,
  controls: [O("model", "Model", [["ce", "Common effect"], ["re", "Random effects"]], "ce", { seg: true }), C("pi", "Show the prediction interval", true), C("drop", "Leave out the Madras trial", false)],
  plots: [{ id: "main", height: 420, title: "Forest plot (squares sized by the weight in the chosen model)" }],
  stats: [["pool", "Pooled risk ratio (95 % CI)"], ["het", "Q, I²"], ["tau", "τ (between-study spread, log scale)"], ["pi", "Prediction interval"], ["wmax", "Largest weight"]],
  draw(L) {
    const rows0 = bcgData(L.s.drop), y = rows0.map(r => r.y), v = rows0.map(r => r.v), m = S.meta(y, v), re = L.s.model === "re", w = re ? m.ws : m.w, sw = S.sum(w);
    const rows = rows0.map((r, i) => ({ name: r.name, est: Math.exp(r.y), lo: Math.exp(r.y - 1.96 * Math.sqrt(r.v)), hi: Math.exp(r.y + 1.96 * Math.sqrt(r.v)), w: w[i] }));
    const est = re ? m.re : m.ce, ci = re ? m.ciRE : m.ciCE, pooled = [{ name: re ? "random effects" : "common effect", est: Math.exp(est), lo: Math.exp(ci[0]), hi: Math.exp(ci[1]), diamond: true, color: "orange" }];
    if (L.s.pi) pooled.push({ name: "prediction interval (RE)", lo: Math.exp(m.pi[0]), hi: Math.exp(m.pi[1]), color: "aqua" });
    forestDraw(L.P.main, rows, pooled, { xd: [0.05, 4], log: true, xticks: [0.05, 0.1, 0.2, 0.5, 1, 2, 4], xfmt: v2 => String(v2), xlabel: "risk ratio, vaccinated / unvaccinated (log scale)", ref: 1 });
    const iMax = w.indexOf(Math.max(...w));
    L.set("pool", fmt(Math.exp(est), 2) + " (" + fmt(Math.exp(ci[0]), 2) + " to " + fmt(Math.exp(ci[1]), 2) + ")"); L.set("het", "Q = " + fmt(m.Q, 1) + " on " + m.df + " df, I² = " + pct(m.I2, 0));
    L.set("tau", fmt(Math.sqrt(m.tau2), 2)); L.set("pi", fmt(Math.exp(m.pi[0]), 2) + " to " + fmt(Math.exp(m.pi[1]), 2)); L.set("wmax", rows[iMax].name + ", " + pct(w[iMax] / sw, 0));
    L.say(re ? `Random effects estimate the average protection across settings: risk ratio ${fmt(Math.exp(est), 2)}, a wider interval, and weights that are far more even (the largest is ${pct(w[iMax] / sw, 0)}). The prediction interval, ${fmt(Math.exp(m.pi[0]), 2)} to ${fmt(Math.exp(m.pi[1]), 2)}, says where the effect in a new setting may lie.`
      : `The common-effect model pretends all trials measure one effect. Its interval is narrow, and ${rows[iMax].name} alone carries ${pct(w[iMax] / sw, 0)} of the weight. But Q is ${fmt(m.Q / m.df, 0)} times its expected value and I² = ${pct(m.I2, 0)}: the trials disagree far beyond chance, so the narrow diamond rests on a false assumption.`);
  },
  read: T`<p>One row per trial: the square is its risk ratio (its size shows the trial's weight), the line its 95 % confidence interval. The orange diamond is the pooled estimate, its width the pooled interval. The bar below it, if shown, is the prediction interval for a new setting. Left of the grey line means protection.</p>`,
  tryit: ["Switch between the two models. How do the weights of the big trials change, and the width of the diamond?", "Leave out the Madras trial. Which model moves more? Why?", "Compare the prediction interval with the confidence interval of the random-effects estimate."],
  shows: T`<p>With strong heterogeneity, the common-effect interval is far too narrow and is dominated by a few large trials. The random-effects estimate describes an average, and the prediction interval shows how much the effect can vary from setting to setting.</p>`
});

SVL.lab("u19-hetero", {
  title: "What I² measures, and what it does not",
  lead: T`Ten or more studies of the same question. Their true effects differ around an average of 0.3 with a spread τ that you set. Each study estimates its own true effect with an error that depends on its size.`,
  controls: [R("k", "Number of studies", 3, 30, 1, 10, { sim: true }), R("tau", "True spread τ of the effects", 0, 0.5, 0.05, 0.15, { sim: true }), R("n", "Participants per group in each study", 20, 2000, 20, 100, { sim: true }), B("again", "New studies", { again: true })],
  plots: [{ id: "main", height: 340, title: "The studies: estimates (blue) and true effects (orange, known only in a simulation)" }],
  stats: [["I2", "I²"], ["tauh", "Estimated τ (true value set above)"], ["ce", "Common effect (95 % CI)"], ["re", "Random effects (95 % CI)"], ["pi", "Prediction interval"]],
  sim(L) {
    const r = L.rng, k = L.s.k;
    L.data.st = S.range(k, () => { const nn = Math.max(10, Math.round(L.s.n * Math.exp(r.norm(0, 0.5)))), th = 0.3 + r.norm(0, L.s.tau), v = 2 / nn; return { n: nn, th, v, y: th + r.norm(0, Math.sqrt(v)) }; });
  },
  draw(L) {
    const st = L.data.st, k = st.length, m = S.meta(st.map(s => s.y), st.map(s => s.v)), P = L.P.main;
    const lo = Math.min(...st.map(s => s.y - 1.96 * Math.sqrt(s.v)), m.pi[0] || 0) - 0.05, hi = Math.max(...st.map(s => s.y + 1.96 * Math.sqrt(s.v)), m.pi[1] || 0.6) + 0.05;
    P.begin([Math.max(lo, -1.5), Math.min(hi, 2)], [-2.6, k + 0.5], { xlabel: "effect (standardised mean difference)", yaxis: false, grid: false, xgrid: true });
    P.vline(0.3, { color: "ink2", label: "true average 0.3" });
    st.forEach((s, i) => { const y = k - i; P.hbar(y, s.y - 1.96 * Math.sqrt(s.v), s.y + 1.96 * Math.sqrt(s.v), { color: "blue", mid: s.y, r: 3.5, width: 1.5, cap: 0 }); P.dots([s.th], [y], { color: "orange", shape: "diamond", r: 4 }); });
    P.band([m.ciCE[0], m.ce, m.ciCE[1]], [-0.6, -0.9, -0.6], [-0.6, -0.3, -0.6], { color: "blue", alpha: 0.8 });
    P.band([m.ciRE[0], m.re, m.ciRE[1]], [-1.6, -1.9, -1.6], [-1.6, -1.3, -1.6], { color: "orange", alpha: 0.9 });
    if (k > 2) P.hbar(-2.3, m.pi[0], m.pi[1], { color: "aqua", width: 3, cap: 4 });
    P.legend([{ label: "study estimate and 95 % interval", color: "blue" }, { label: "study's true effect", color: "orange", kind: "diamond" }, { label: "common effect", color: "blue", kind: "diamond" }, { label: "random effects", color: "orange", kind: "diamond" }, { label: "prediction interval", color: "aqua" }]);
    const exI = L.s.tau ** 2 / (L.s.tau ** 2 + 2 / L.s.n);
    L.set("I2", pct(m.I2, 0)); L.set("tauh", fmt(Math.sqrt(m.tau2), 2) + " (true " + fmt(L.s.tau, 2) + ")"); L.set("ce", fmt(m.ce, 2) + " (" + fmt(m.ciCE[0], 2) + " to " + fmt(m.ciCE[1], 2) + ")");
    L.set("re", fmt(m.re, 2) + " (" + fmt(m.ciRE[0], 2) + " to " + fmt(m.ciRE[1], 2) + ")"); L.set("pi", k > 2 ? fmt(m.pi[0], 2) + " to " + fmt(m.pi[1], 2) : "needs 3 or more studies");
    L.say(L.s.tau === 0 ? `The studies share one true effect. Whatever I² shows (${pct(m.I2, 0)}) is chance, and both models agree.` : `The true effects differ with τ = ${fmt(L.s.tau, 2)}. With about ${L.s.n} participants per group, I² is ${pct(m.I2, 0)}${Math.abs(m.I2 - exI) > 0.12 ? ` in this draw; studies like these show about ${pct(exI, 0)} on average, and with so few studies I² itself is a rough estimate` : ""}. ${exI > 0.75 ? "Here most of the visible variation is real, so I² is high. That alone does not say whether the differences are large in practice; τ does." : exI < 0.5 ? "With studies this small for such a spread, much of the visible variation is chance, which hides the real differences: try larger studies with the same τ." : "Real differences and chance contribute about equally to what you see."}`);
  },
  read: T`<p>One row per study: the blue interval is what the study estimates, the orange diamond its true effect. At the bottom: the common-effect estimate (blue diamond), the random-effects estimate (orange diamond) and the prediction interval for a new study (aqua bar).</p>`,
  tryit: ["Keep τ = 0.15 and raise the study size from 100 to 2,000. What happens to I²? Did the true differences change?", "Set τ = 0. How often does I² come out above 0 anyway?", "With τ = 0.3 and 5 studies, how far apart are the two diamonds? How wide is the prediction interval?"],
  shows: T`<p>I² says which share of what you see is real, not how large the real differences are. The same τ gives a low I² with small studies and a high I² with large ones. To judge how much effects differ, look at τ and the prediction interval.</p>`
});

SVL.lab("u19-metareg", {
  title: "Distance from the equator explains the BCG trials",
  simulated: "real",
  lead: T`The same 13 trials, now plotted against the absolute latitude of the trial site. Bubble size: random-effects weight.`,
  controls: [C("line", "Show the meta-regression line", true)],
  plots: [{ id: "main", height: 330, title: "Risk ratio against latitude" }],
  stats: [["slope", "Change in risk ratio per 10° of latitude"], ["tau", "τ²: without / with latitude"], ["expl", "Share of the heterogeneity explained"], ["pred", "Predicted risk ratio at 13° and at 55°"]],
  draw(L) {
    const rows = bcgData(false), y = rows.map(r => r.y), v = rows.map(r => r.v), x = rows.map(r => r.lat), m = S.meta(y, v), mr = S.metareg(y, v, x), P = L.P.main, wmax = Math.max(...mr.ws);
    P.begin([8, 60], [0.12, 2], { ylog: true, yticks: [0.15, 0.2, 0.3, 0.5, 1, 1.5], yfmt: v2 => String(v2), xlabel: "absolute latitude of the trial, degrees", ylabel: "risk ratio (log scale)" });
    P.hline(1, { color: "ink2" });
    if (L.s.line) { const xs = S.range(53, i => 8 + i), lin = a => mr.b[0] + mr.b[1] * a, sea = a => Math.sqrt(mr.cov[0][0] + 2 * a * mr.cov[0][1] + a * a * mr.cov[1][1]);
      P.band(xs, xs.map(a => Math.exp(lin(a) - 1.96 * sea(a))), xs.map(a => Math.exp(lin(a) + 1.96 * sea(a))), { color: "orange", alpha: 0.15 }).line(xs, xs.map(a => Math.exp(lin(a))), { color: "orange" }); }
    P.dots(x, y.map(Math.exp), { color: "blue", r: mr.ws.map(w => 3 + 9 * Math.sqrt(w / wmax)), alpha: 0.7 });
    rows.forEach((r, i) => P.text(r.lat, Math.exp(r.y), " " + r.name.split(" ")[0] + " ’" + r.name.slice(-2), { dx: 8, dy: r.name.startsWith("Aronson") || r.name.startsWith("Rosenthal 1961") ? 11 : 0, size: 10.5, color: "ink2", base: "middle" }));
    if (L.s.line) P.legend([{ label: "trial (size: weight)", color: "blue", kind: "dot" }, { label: "meta-regression with 95 % band", color: "orange" }]);
    const pr = a => Math.exp(mr.b[0] + mr.b[1] * a);
    L.set("slope", "× " + fmt(Math.exp(10 * mr.b[1]), 2) + " (" + pTxt(mr.p) + ")"); L.set("tau", fmt(m.tau2, 3) + " / " + fmt(mr.tau2, 3)); L.set("expl", pct(1 - mr.tau2 / m.tau2, 0)); L.set("pred", fmt(pr(13), 2) + " and " + fmt(pr(55), 2));
    L.say(`Every 10° further from the equator multiplies the risk ratio by ${fmt(Math.exp(10 * mr.b[1]), 2)}: near the equator the vaccine barely protects (${fmt(pr(13), 2)} at 13°), far from it the risk falls by about three quarters (${fmt(pr(55), 2)} at 55°). Latitude accounts for ${pct(1 - mr.tau2 / m.tau2, 0)} of the between-trial variance. It is a comparison of 13 trials, not of people: latitude goes together with year, vaccine strain and design, so this suggests an explanation rather than proving one.`);
  },
  read: T`<p>Each bubble is a trial: its risk ratio against the latitude of its site; bigger bubbles weigh more. The orange line is the weighted regression of the log risk ratio on latitude, with its 95 % band.</p>`,
  tryit: ["Which trials lie far from the line? What do they have in common?", "Hide the line. Would you have seen the pattern without it?"],
  shows: T`<p>Heterogeneity is a question, not a nuisance. A meta-regression can point to the reason why studies disagree, with the caveat that it compares studies, not patients.</p>`
});

SVL.lab("u19-funnel", {
  title: "The studies that never appeared",
  lead: T`Many studies of the same intervention are run; every significant one is published, of the others only the share you set. What does the published literature show?`,
  controls: [R("eff", "True effect", 0, 0.5, 0.05, 0.1, { sim: true }), R("pub", "Share of non-significant studies that get published", 0, 100, 5, 25, { unit: "%" }), R("k", "Studies carried out", 20, 200, 10, 80, { sim: true }), B("again", "New literature", { again: true })],
  plots: [{ id: "main", height: 360, title: "Funnel plot (precise studies at the top)" }],
  stats: [["npub", "Published studies"], ["all", "Pooled effect: all studies"], ["pub", "Pooled effect: published studies"], ["egger", "Egger's test on the published studies"]],
  sim(L) { const r = L.rng; L.data.st = S.range(L.s.k, () => { const n = 15 + r.int(386), se = Math.sqrt(2 / n), y = r.norm(L.s.eff, se); return { se, y, sig: y / se > 1.96, u: r.u() }; }); },
  draw(L) {
    const st = L.data.st, pubShare = L.s.pub / 100, pub = st.filter(s => s.sig || s.u < pubShare), unp = st.filter(s => !(s.sig || s.u < pubShare));
    const mAll = S.meta(st.map(s => s.y), st.map(s => s.se ** 2)), mPub = pub.length >= 3 ? S.meta(pub.map(s => s.y), pub.map(s => s.se ** 2)) : null, eg = pub.length >= 4 ? S.egger(pub.map(s => s.y), pub.map(s => s.se)) : null;
    const P = L.P.main, smax = 0.4; P.begin([-0.8, 1.2], [smax, 0], { yticks: [0, 0.1, 0.2, 0.3, 0.4], xlabel: "estimated effect (standardised)", ylabel: "standard error" });
    const ss = S.range(41, i => i * smax / 40);
    P.line(ss.map(s => L.s.eff - 1.96 * s), ss, { color: "mute", width: 1 }).line(ss.map(s => L.s.eff + 1.96 * s), ss, { color: "mute", width: 1 }).line(ss.map(s => 1.96 * s), ss, { color: "red", dash: [3, 3], width: 1 });
    P.dots(unp.map(s => s.y), unp.map(s => s.se), { color: "mute", r: 3.5, hollow: true }).dots(pub.map(s => s.y), pub.map(s => s.se), { color: "blue", r: 3.5 });
    P.vline(L.s.eff, { color: "ink" }); if (mPub) P.vline(mPub.ce, { color: "orange", dash: false, width: 2 });
    P.legend([{ label: "published", color: "blue", kind: "dot" }, { label: "never published", color: "mute", kind: "ring" }, { label: "true effect", color: "ink", kind: "dash" }, { label: "pooled, published", color: "orange" }, { label: "right of this: significant", color: "red", kind: "dash" }]);
    L.set("npub", pub.length + " of " + st.length); L.set("all", fmt(mAll.ce, 3) + " (true " + fmt(L.s.eff, 2) + ")"); L.set("pub", mPub ? fmt(mPub.ce, 3) : "too few"); L.set("egger", eg ? "intercept " + fmt(eg.b0, 2) + ", " + pTxt(eg.p) : "too few");
    L.say(!mPub ? "Too few studies were published to pool." : pubShare >= 0.99 ? "Everything is published: the funnel is symmetric and the pooled estimate is right apart from chance." : `Only ${pub.length} of ${st.length} studies were published, and the pooled estimate of the published ones is ${fmt(mPub.ce, 3)} instead of about ${fmt(mAll.ce, 3)}. ${eg && eg.p < 0.05 ? "Egger's test flags the asymmetry." : "Egger's test does not flag it (" + (eg ? pTxt(eg.p) : "p not available") + "): the test is weak, and here the selection removes non-significant studies of every size, so the funnel thins out on the left rather than becoming lopsided."}`);
  },
  read: T`<p>Each point is a study: its estimated effect (horizontal) against its standard error (vertical, precise studies at the top). Grey lines: where 95 % of studies would fall around the true effect. Right of the red dotted line a study is significant. Filled: published; hollow: carried out but never published (visible only in a simulation). Orange line: the pooled estimate of the published studies.</p>`,
  tryit: ["Set the publication share to 100 %, then to 0 %. How far does the orange line move?", "Set the true effect to 0. What does the published literature show?", "With 200 studies and 10 % publication, how often does Egger's test notice the bias? Press “New literature” several times."],
  shows: T`<p>Selective publication makes a small or zero effect look real. A funnel plot can reveal it when small studies are hit hardest, and Egger's test turns that into a number; both miss bias that strikes studies of every size, which is why searching for unpublished studies matters more than any test.</p>`
});
})();
