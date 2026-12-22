/* Reference: the method chooser (#chooser) and the About page (#about) */
(function () {
"use strict";
const T = String.raw;

SVL.chooser = {
  goals: [["describe", "Describe one variable"], ["estimate", "Estimate a value"], ["compare2", "Compare two groups"], ["compare3", "Compare three or more groups"], ["relate", "Relate two variables"], ["predict", "Explain or predict from several variables"], ["time", "Durations and data over time"], ["cause", "Find the effect of an action"], ["structure", "Find structure in many variables"], ["gaps", "Handle missing values"], ["evidence", "Show “no worse”, or combine studies"], ["plan", "Plan a study"]],
  outcomes: [["num", "A measurement"], ["bin", "Yes or no"], ["count", "A count or a category"], ["dur", "Time until an event"]],
  rows: [
    /* describe */
    { goal: "describe", outcome: "num", when: "Roughly symmetric, no extreme values", method: "Mean and standard deviation, with a histogram", note: "Always draw the data first. The pair of numbers is a fair summary only if the picture has one hump and no long tail.", unit: 1 },
    { goal: "describe", outcome: "num", when: "Skewed, or with outliers", method: "Median and interquartile range, with a box plot", note: "Incomes, waiting times, order values. Report quartiles; consider a logarithmic scale.", unit: 1 },
    { goal: "describe", outcome: "bin", when: "A share", method: "The proportion, with the number it rests on", note: "“60 %” means little without “of 15” or “of 15,000”.", unit: 1 },
    { goal: "describe", outcome: "count", when: "Events per period, or categories", method: "A frequency table or bar chart; for counts per period, compare with a Poisson distribution", note: "If the variance is far above the mean, the events cluster more than chance alone would produce.", unit: 3 },
    { goal: "describe", outcome: "dur", when: "Durations, some not finished yet", method: "Kaplan–Meier curve, median and shares at fixed times", note: "Never average only the durations that have ended.", unit: 14 },
    /* estimate */
    { goal: "estimate", outcome: "num", when: "An average", method: "The mean with a t confidence interval", note: "Mean ± t × standard error. Fine for skewed data too once the sample is moderately large.", alt: "a bootstrap interval, or the median with a bootstrap interval.", unit: 5 },
    { goal: "estimate", outcome: "bin", when: "A share", method: "The proportion with a Wilson interval", note: "The simple “± 1.96 standard errors” interval fails for small samples and for shares near 0 or 1. With zero events in n trials, the rule of three gives the upper limit 3/n.", unit: 5 },
    { goal: "estimate", outcome: "count", when: "A rate: events per time or per unit", method: "Events divided by exposure, with an interval from Poisson regression", note: "Always relate counts to how much was observed: per 1,000 patients, per month.", unit: 11 },
    { goal: "estimate", outcome: "any", when: "Little data, but relevant earlier knowledge", method: "A Bayesian estimate with a credible interval", note: "Write the prior down before seeing the data, and show how much the result depends on it.", unit: 12 },
    { goal: "estimate", outcome: "any", when: "Many groups of very different size", method: "Partial pooling with a mixed model", note: "Estimates for small groups are pulled towards the overall average. Fairer rankings, smaller errors.", unit: 16 },
    /* compare two */
    { goal: "compare2", outcome: "num", when: "Two separate groups", method: "Welch's t-test, with a confidence interval for the difference", note: "Report the difference and its interval, and an effect size such as Cohen's d, before the p-value.", alt: "the Mann–Whitney test or a permutation test.", unit: 6 },
    { goal: "compare2", outcome: "num", when: "The same units measured twice, or matched pairs", method: "Paired t-test on the differences", note: "Pairing removes the variation between units and can make a small study conclusive. Analysing pairs as separate groups throws this away.", alt: "a permutation test that flips the signs of the differences.", unit: 6 },
    { goal: "compare2", outcome: "bin", when: "Two shares, for example an A/B test", method: "Two-proportion z-test, with an interval for the difference", note: "Decide the sample size and the stopping rule beforehand (week 8).", alt: "Fisher's exact test for small counts; a Bayesian A/B test if you want the probability that B is better (week 12).", unit: 6 },
    { goal: "compare2", outcome: "count", when: "Categories in two groups", method: "Chi-square test of the table, with Cramér's V", note: "Look at where observed and expected counts differ; the test alone only says “somewhere”.", alt: "Fisher's exact test when expected counts are below 5.", unit: 7 },
    { goal: "compare2", outcome: "dur", when: "Time to an event in two groups", method: "Log-rank test and hazard ratio", note: "Show the Kaplan–Meier curves with numbers at risk. Precision depends on the number of events.", alt: "the difference in restricted mean survival time when the curves cross or separate late.", unit: 14 },
    /* compare three or more */
    { goal: "compare3", outcome: "num", when: "One grouping variable", method: "One-way ANOVA, then pairwise comparisons with a correction", note: "The F test says whether any group differs. Which ones, and by how much, needs the follow-up.", alt: "the Kruskal–Wallis test.", unit: 7 },
    { goal: "compare3", outcome: "num", when: "Two grouping variables", method: "Two-way ANOVA with an interaction", note: "Check the interaction first: if the effect of one factor depends on the other, “the” effect of a factor does not exist.", unit: 7 },
    { goal: "compare3", outcome: "bin", when: "Shares in several groups", method: "Chi-square test of the table", note: "Follow up with the residuals, or with pairwise comparisons and a correction for multiple testing.", unit: 7 },
    { goal: "compare3", outcome: "count", when: "Categories in several groups", method: "Chi-square test of the table", note: "Report Cramér's V as the strength of the association.", unit: 7 },
    { goal: "compare3", outcome: "any", when: "Dozens of groups, or groups within groups", method: "A mixed model", note: "Treat the groups as a sample of groups: estimate how much they vary, and shrink the individual estimates.", unit: 16 },
    /* relate */
    { goal: "relate", outcome: "num", when: "Two measurements, roughly a straight-line pattern", method: "Scatter plot, correlation coefficient, regression line", note: "The correlation says how tight the pattern is, the slope how steep. Neither says what causes what.", alt: "the Spearman correlation for curved but steadily rising or falling patterns, and with outliers.", unit: 9 },
    { goal: "relate", outcome: "bin", when: "A yes/no outcome against a measurement", method: "Logistic regression with one explanatory variable", note: "Read the result as an odds ratio, and plot the fitted probability curve.", unit: 11 },
    { goal: "relate", outcome: "count", when: "Two categorical variables", method: "Contingency table, chi-square test, Cramér's V", note: "For a 2 × 2 table, report the relative risk or the odds ratio and the absolute difference.", unit: 7 },
    { goal: "relate", outcome: "any", when: "Two series measured over time", method: "Relate the changes, not the levels", note: "Two trending series correlate whether or not they are connected. Difference both first.", unit: 13 },
    /* predict */
    { goal: "predict", outcome: "num", when: "A measurement, several explanatory variables", method: "Multiple regression", note: "Each coefficient is the effect of one variable with the others held constant. Check residuals and collinearity.", alt: "robust standard errors; ridge or lasso when there are many explanatory variables.", unit: 10 },
    { goal: "predict", outcome: "bin", when: "A yes/no outcome", method: "Logistic regression", note: "Judge it on held-back data: discrimination (ROC curve), calibration, and a threshold chosen from the costs of the two kinds of error.", unit: 11 },
    { goal: "predict", outcome: "count", when: "A count of events", method: "Poisson regression with exposure", note: "Coefficients are rate ratios.", alt: "a negative binomial model when the counts vary more than a Poisson model allows.", unit: 11 },
    { goal: "predict", outcome: "dur", when: "Time to an event", method: "Cox regression", note: "Each variable gets a hazard ratio. Check that the hazards are roughly proportional.", unit: 14 },
    { goal: "predict", outcome: "num", when: "Grouped data or repeated measurements", method: "A mixed model with random intercepts, and random slopes where needed", note: "Ordinary regression would treat the observations as independent and overstate the precision.", unit: 16 },
    /* time */
    { goal: "time", outcome: "dur", when: "How long until something happens?", method: "Kaplan–Meier curve", note: "Uses unfinished cases as “at least this long”.", unit: 14 },
    { goal: "time", outcome: "num", when: "Understand a series", method: "Decomposition into trend, season and remainder", note: "Compare months only after seasonal adjustment. Multiplicative patterns call for a logarithm first.", unit: 13 },
    { goal: "time", outcome: "num", when: "Forecast a series", method: "Exponential smoothing or (S)ARIMA, tested against a naive benchmark", note: "Judge on held-back periods, from several starting points, and give a range.", unit: 13 },
    { goal: "time", outcome: "count", when: "Counts per period over time", method: "Poisson regression with time and season as explanatory variables", note: "Check the residuals for remaining autocorrelation.", unit: 11 },
    /* cause */
    { goal: "cause", outcome: "any", when: "You can decide who gets the treatment", method: "A randomised experiment", note: "The only design that balances the causes nobody recorded. Plan the sample size first.", unit: 15 },
    { goal: "cause", outcome: "any", when: "Treatment was chosen, and the reasons were recorded", method: "Adjustment by regression, or propensity-score weighting", note: "Check balance and overlap. State which causes may be missing from the data.", unit: 15 },
    { goal: "cause", outcome: "any", when: "Before and after, with an untreated comparison group", method: "Difference-in-differences", note: "Rests on parallel trends: inspect the periods before the change.", unit: 15 },
    { goal: "cause", outcome: "any", when: "A threshold decides who is treated", method: "Regression discontinuity", note: "Compare units just below and just above. The result holds near the threshold.", unit: 15 },
    /* structure */
    { goal: "structure", outcome: "num", when: "Many correlated columns", method: "Principal component analysis", note: "Standardise first. Read the scree plot and the weights of the leading components.", unit: 17 },
    { goal: "structure", outcome: "num", when: "Looking for groups of similar cases", method: "k-means or hierarchical clustering", note: "Standardise first. Compare several numbers of clusters and several starts; check that the groups are stable and useful.", unit: 17 },
    /* plan */
    { goal: "plan", outcome: "num", when: "How many observations?", method: "Power analysis for a difference in means", note: "Fix the smallest difference worth detecting, the significance level and the power; the sample size follows.", unit: 8 },
    /* missing values */
    { goal: "gaps", outcome: "any", when: "Few gaps, or gaps that depend only on the explanatory variables of a regression", method: "Complete-case analysis, after counting and comparing", note: "Count what is missing and compare cases with and without values first. For a mean or a share, gaps related to the value bias the result.", unit: 18 },
    { goal: "gaps", outcome: "any", when: "Gaps that depend on recorded variables", method: "Multiple imputation with Rubin's rules", note: "Put the outcome and every variable that predicts the gaps into the imputation model. Never analyse a single filled-in data set as if it were measured.", alt: "weighting the complete cases by the inverse of their probability of being observed.", unit: 18 },
    { goal: "gaps", outcome: "any", when: "Gaps that may depend on the missing values themselves", method: "Delta adjustment and tipping-point analysis", note: "Report how large a departure from “missing at random” would change the conclusion, in the units of the outcome.", unit: 18 },
    { goal: "gaps", outcome: "any", when: "Gaps in the inputs of a prediction model", method: "Fill from the training data and add a missing indicator", note: "The gap itself can carry information. Compute fill values on the training data only.", unit: 18 },
    /* equivalence, non-inferiority, synthesis */
    { goal: "evidence", outcome: "num", when: "Show that two products or methods are practically the same", method: "Equivalence test: two one-sided tests, or the 90 % interval inside ±Δ", note: "Fix the margin in advance. To judge single measurements, add limits of agreement.", unit: 19 },
    { goal: "evidence", outcome: "bin", when: "Show that a new option is not much worse", method: "Non-inferiority: the 95 % interval of new − standard lies above −M", note: "Justify the margin from the standard's effect over placebo. Report intention-to-treat and per-protocol results.", unit: 19 },
    { goal: "evidence", outcome: "any", when: "Several studies of the same question", method: "Meta-analysis: forest plot, random effects and a prediction interval", note: "Check heterogeneity (I², τ) and look for its causes with subgroups or meta-regression.", unit: 19 },
    { goal: "evidence", outcome: "any", when: "Is the published evidence complete?", method: "Funnel plot, Egger's test and the most precise studies", note: "Search registries for unpublished studies. A non-significant Egger test does not clear a literature.", unit: 19 },
    { goal: "plan", outcome: "bin", when: "How long must the A/B test run?", method: "Power analysis for two proportions", note: "Small differences in small shares need very large samples. Do not stop early because the result looks good.", unit: 8 },
    { goal: "plan", outcome: "dur", when: "How many events?", method: "Events needed for a target hazard ratio", note: "Plan patients and follow-up so that the required number of events is reached.", unit: 14 },
    { goal: "plan", outcome: "any", when: "Treatment is given to whole groups", method: "Inflate the sample size by the design effect", note: "The number of groups matters more than the number of individuals in them.", unit: 16 },
    { goal: "plan", outcome: "any", when: "Many outcomes, segments or interim looks", method: "Plan the correction for multiple testing", note: "Name one primary outcome in advance. Control the false discovery rate for the rest.", unit: 8 }
  ]
};

SVL.page("about", {
  title: "About this course", eyebrow: "Reference",
  lead: "How it is organised, where the numbers come from, and what it does not do.",
  html: T`
<h2>What this is</h2>
<p>The Statistics Visual Lab is the interactive companion to the notebooks in the repository <code>dthemann/statistics</code>. Each of its 19 units belongs to one notebook. The unit explains the ideas with pictures you can change; the notebook is where you do the calculations yourself in Python and work through five exercises. Most labs use the scenario of one of the notebook's exercises, so that you meet the same problem twice: first as a picture, then as code.</p>
<p>The intended pace is one unit per week: about an hour here, then three to five hours in the notebook. Units 14 to 19 go beyond the original 13 notebooks and come with six new notebooks.</p>

<h2>How every unit is built</h2>
<ul>
<li><b>In plain words:</b> each idea is first explained without symbols.</li>
<li><b>Formulas, taken apart:</b> every formula is shown, read aloud as a sentence, and explained symbol by symbol, with a worked example in numbers. Point at a symbol to see where it sits in the formula. If a symbol is unfamiliar, the page <a href="#notation">How to read formulas</a> starts from zero.</li>
<li><b>Labs:</b> each lab says how to read its picture, what to try, and what it shows.</li>
<li><b>Words:</b> technical terms are underlined where they first matter; select one to see its definition. All of them are in the <a href="#glossary">glossary</a>.</li>
<li><b>At work:</b> one application to pharmaceutical or market data per unit.</li>
<li><b>Check yourself:</b> five questions or more, with explanations.</li>
</ul>

<h2>Where the numbers come from</h2>
<p>Labs marked <b>simulated data</b> generate their data in your browser from a random-number generator. The same settings give the same data until you press the button for a new sample. Simulation has one great advantage for learning: the truth is known, so you can see how far a method is from it.</p>
<p>Labs marked <b>real data</b> use small published data sets:</p>
<ul>
<li>Admissions to the six largest graduate departments at Berkeley in 1973: Bickel, Hammel and O'Connell, “Sex Bias in Graduate Admissions: Data from Berkeley”, <i>Science</i> 187 (1975).</li>
<li>O-ring damage and launch temperature of the 23 space-shuttle flights before the Challenger accident: Dalal, Fowlkes and Hoadley, “Risk Analysis of the Space Shuttle”, <i>Journal of the American Statistical Association</i> 84 (1989).</li>
<li>Remission times of 42 children with leukaemia treated with 6-mercaptopurine or placebo: Freireich and others, <i>Blood</i> 21 (1963).</li>
<li>Chemical analyses of 178 wines from three grape varieties: Forina and others, distributed by the UCI Machine Learning Repository and with scikit-learn.</li>
<li>Thirteen trials of the BCG vaccine against tuberculosis, with the latitude of each trial site: Colditz and others, “Efficacy of BCG vaccine in the prevention of tuberculosis: meta-analysis of the published literature”, <i>JAMA</i> 271 (1994).</li>
</ul>
<p>Anscombe's quartet (week 1) is marked <b>constructed data</b>: four artificial data sets published by F. J. Anscombe in <i>The American Statistician</i> 27 (1973) to show why data must be plotted.</p>
<p>Labs without a mark are calculators or drawings of a formula; they contain no data.</p>

<h2>How the calculations were checked</h2>
<p>All statistics on these pages are computed in your browser by a small library written for this course. Its results were compared with SciPy, statsmodels and scikit-learn in more than 1,500 automated checks: distributions and their quantiles, tests, regression and generalised linear models, Kaplan–Meier, log-rank and Cox, mixed models, time-series functions, principal components and clustering, multiple imputation and meta-analysis. The numbers quoted in the worked examples were computed separately in Python.</p>

<h2>Limits</h2>
<ul>
<li>The labs are for understanding. For an analysis that matters, use the notebooks or a statistics package.</li>
<li>Some labs use the simplest version of a method where packages offer refinements. The Cox model here handles tied event times by Breslow's method, and the mixed models are fitted by maximum likelihood, so results can differ in the second or third digit from a package that uses other defaults.</li>
<li>The examples from pharmaceutical and market data are generic illustrations with invented numbers. They describe no particular product, company or data source.</li>
<li>The meta-analyses of week 19 estimate the spread between studies by the DerSimonian–Laird method. Packages also offer restricted maximum likelihood and other estimators, which give slightly different numbers.</li>
<li>The causal methods of week 15 rest on assumptions that data cannot prove. The labs make those assumptions true or false on purpose; in real data you do not get to choose.</li>
</ul>

<h2>Your progress</h2>
<p>Ticks, quiz answers and predictions are stored in this browser only. Nothing is sent anywhere. If you open the course on another device or clear the browser's storage, the progress starts again.</p>
`
});
})();
