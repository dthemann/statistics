/* Unit 17 — Multivariate methods: principal components and clustering (notebook 17_multivariate_methods.ipynb, new in the pull request) */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, pval } = SVL, T = String.raw;
const CC = ["blue", "orange", "aqua", "magenta", "yellow", "green"], SH = ["circle", "square", "triangle", "diamond", "cross", "circle"];   // colour plus shape: identity never rests on colour alone
const zcols = X => { const p = X[0].length, m = S.range(p, j => S.mean(X.map(r => r[j]))), s = S.range(p, j => S.sd(X.map(r => r[j]))); return X.map(r => r.map((v, j) => (v - m[j]) / s[j])); };

SVL.unit({
  n: 17, part: 5, title: "Many variables at once", short: "Multivariate methods", nb: "17_multivariate_methods",
  ask: "How do I find structure in a table with many columns, when nobody has told me what to look for?",
  time: [55, 180, 300],
  goals: [
    "explain a principal component as a weighted sum that captures as much variation as possible",
    "read explained variance, a scree plot and the weights of a component",
    "say why variables must usually be standardised first",
    "explain how k-means forms clusters, and what it assumes",
    "read a dendrogram and cut it into clusters",
    "judge a cluster solution critically: clusters are always found, whether they exist or not"
  ],
  html: T`
<h2>The idea: too many columns to look at</h2>
<aside class="plain"><p>Two variables fit in a scatter plot. A table with thirteen measurements per wine, or forty figures per customer, does not fit in any picture. Two questions help. First: do the columns repeat each other, so that a few well-chosen combinations say nearly everything? That is [[dimension reduction]]. Second: do the rows fall into groups of similar cases? That is [[cluster analysis]].</p>
<p>Both differ from everything since week 9 in one respect: there is no outcome to predict and so no right answer to compare with. The methods describe structure; whether the structure is useful is for you to judge. This is called [[unsupervised learning]].</p></aside>

<h2>Principal components: the best viewing angle</h2>
<aside class="plain"><p>Pupils sit two tests. Those who do well in one mostly do well in the other, so the two results largely repeat each other. One number, something like “overall ability”, would capture most of what both say. [[Principal component analysis]] finds that number. It looks for the direction through the cloud of points along which the points are spread out the most. Each pupil's position along that direction is the new variable: the first [[principal component]].</p>
<p>The second component is the direction of greatest remaining spread at right angles to the first, and so on. Together the components are the same data, seen from a better angle: sorted so that the first few carry most of the variation.</p></aside>
<div data-lab="u17-rotate"></div>
<div data-formula="u17-pc"></div>
<div data-formula="u17-var"></div>

<h2>A real case: thirteen measurements per wine</h2>
<aside class="plain"><p>How many components are worth keeping? A [[scree plot]] shows the share of the variation that each one carries. Usually the first few are large and the rest trail off. What a component means is read from its weights, also called [[loading|loadings]]: which original variables enter it strongly, and with which sign.</p></aside>
<div data-predict="u17-p1"></div>
<div data-lab="u17-wine"></div>
<aside class="trap"><p>Principal components chase variance, and variance depends on the unit of measurement. A variable recorded in grams has a million times the variance of the same variable in kilograms. Unless all variables share a meaningful common unit, put them on the same footing first by [[standardisation]]: subtract the mean and divide by the standard deviation (the z-score of week 1).</p></aside>

<h2>Finding groups: k-means</h2>
<aside class="plain"><p>Are there types of customers? [[k-means]] looks for a given number of groups, k, with a very simple recipe. Put k centre points somewhere. Assign every customer to the nearest centre. Move each centre to the middle of the customers assigned to it. Repeat until nothing changes. “Near” is the ordinary straight-line distance, which is why the variables have to be standardised here as well.</p></aside>
<div data-formula="u17-dist"></div>
<div data-formula="u17-wss"></div>
<div data-lab="u17-kmeans"></div>
<aside class="trap"><p>k-means always delivers exactly k clusters, whether or not the data contain groups. It prefers round clusters of similar size, and its result can depend on the starting points. A cluster solution is a proposal. Check that it is stable when the algorithm is started again or part of the data is left out, and that the groups differ in ways that matter for the purpose.</p></aside>

<h2>A family tree of similarity: hierarchical clustering</h2>
<aside class="plain"><p>[[Hierarchical clustering]] does not ask for the number of groups in advance. It starts with every case alone, joins the two most similar ones, then the next most similar, and continues until everything is in one group. The record of these joins is a tree, the [[dendrogram]]. The height at which two branches join shows how different they are. Cutting the tree at a chosen height gives the clusters: a low cut many small ones, a high cut few large ones.</p></aside>
<div data-lab="u17-hclust"></div>
<aside class="key"><p>How to choose between solutions? There is no test that settles it. Prefer a solution that is stable, that can be described in the language of the subject, and that leads to different decisions for different clusters. If two analysts with two reasonable methods find quite different groups, the data probably contain a continuum and no groups.</p></aside>
`,
  work: T`<p><b>Segmenting accounts.</b> A classic use: group physicians, pharmacies or hospitals by their behaviour so that each group can be served in a fitting way.</p>
<ul>
<li><b>Size swamps everything.</b> Units sold, number of patients, number of prescriptions, sales value: all measure how large an account is. Fed raw into a principal component analysis or a cluster analysis, they produce “large”, “medium” and “small”, which was known before. Convert to shares, rates and growth, standardise, and look at the components after the first.</li>
<li><b>Choose variables for the purpose.</b> A segmentation meant to guide visits should rest on what visits can respond to: potential, current share, openness to new therapies, preferred channel. Clusters are only as meaningful as the columns that formed them.</li>
<li><b>Test stability before building on it.</b> Run the analysis on last year's data and on this year's. If a third of the accounts change segment without having changed their behaviour, the segments are an artefact of the method.</li>
<li><b>Do not validate with the same variables.</b> Clusters always differ significantly in the variables used to form them; that is what the algorithm does. A useful check is whether they differ in something that was held back, such as the response to a past campaign.</li>
</ul>`,
  quiz: [
    { q: "A principal component analysis of body measurements (height, arm length, leg length, shoulder width, weight) gives a first component in which all variables have positive weights of similar size. What does this component measure?", options: ["Nothing interpretable.", "Overall body size.", "The difference between height and weight.", "Measurement error."], answer: 1, why: "When all variables correlate positively, the direction of greatest spread is “everything larger together”. In such data the first component is a size component; the later ones describe shape." },
    { q: "A data set contains annual revenue in euros (from thousands to millions) and customer satisfaction on a scale from 1 to 5. A principal component analysis is run on the raw values. What will the first component be?", options: ["A balanced mixture of both.", "Practically revenue alone, because its numbers, and so its variance, are vastly larger.", "Satisfaction.", "It cannot be computed."], answer: 1, why: "The method maximises variance in the units given. Without standardisation the variable with the largest numbers wins, whatever its importance." },
    { q: "The first two principal components of 20 variables carry 85 % of the variation. What does that tell you?", options: ["85 % of the variables are redundant and can be deleted.", "A two-dimensional picture of the data loses only 15 % of the variation; the 20 variables are strongly related to each other.", "The model is 85 % accurate.", "There are two clusters."], answer: 1, why: "Explained variance says how much of the spread survives when the data are reduced to those components. It does not say which original variables to drop: each component mixes many of them." },
    { q: "You run k-means with k = 4 on customer data and obtain four neat clusters. What may you conclude?", options: ["There are four types of customers.", "The algorithm has split the data into four parts, as instructed. Whether these are real, separate groups needs checking.", "k = 4 is the right number.", "The data are normally distributed."], answer: 1, why: "k-means returns k clusters from any data, including a featureless cloud. Stability under restarts and resampling, and a comparison across different k, show whether the split reflects structure." },
    { q: "In a dendrogram, stores A and B join at height 0.4, and this pair joins store C at height 3.1. What does that mean?", options: ["A and B are very similar; C is quite different from both.", "C is the largest store.", "A and B opened first.", "There are three clusters."], answer: 0, why: "The height of a join is the dissimilarity at which it happened. Low joins connect near-twins; a long vertical stretch before the next join marks a clear separation, and a good place to cut." }
  ],
  traps: [
    "Running principal components or clustering on variables with different units without standardising.",
    "Letting several versions of “size” dominate the analysis.",
    "Reading explained variance as importance for some outcome.",
    "Taking the number of clusters asked for as the number of clusters that exist.",
    "Trusting a single run of k-means.",
    "Proving that clusters are real by testing them on the variables that formed them.",
    "Over-interpreting the weights of components that carry little variation."
  ],
  terms: [
    ["unsupervised learning", "Methods that look for structure in data without an outcome variable that says what is right: dimension reduction and clustering."],
    ["dimension reduction", "Replacing many variables by a few new ones that retain most of the information."],
    ["principal component analysis", "A method that replaces correlated variables by uncorrelated weighted sums, ordered by how much of the total variation each one carries. Abbreviated PCA."],
    ["principal component", "One of the new variables of a principal component analysis: a weighted sum of the original variables."],
    ["loading", "The weight with which an original variable enters a principal component. Large weights, positive or negative, show what the component is about."],
    ["explained variance", "The share of the total variation of all variables that one component, or the first few together, carry."],
    ["scree plot", "A chart of the explained variance of each component in order. Used to decide how many components to keep."],
    ["standardisation", "Subtracting the mean from a variable and dividing by its standard deviation, so that all variables have mean 0 and standard deviation 1."],
    ["cluster analysis", "Methods that sort cases into groups so that cases in the same group are similar and cases in different groups are not."],
    ["k-means", "A clustering method that places k centres and assigns each case to the nearest one, moving the centres until the assignment no longer changes."],
    ["centroid", "The centre of a cluster: the average of its cases on every variable."],
    ["within-cluster sum of squares", "The sum of the squared distances of all cases from the centre of their cluster. Small values mean tight clusters."],
    ["elbow plot", "A chart of the within-cluster sum of squares against the number of clusters. A bend, the elbow, suggests a number beyond which further clusters gain little."],
    ["hierarchical clustering", "A clustering method that joins the most similar cases and groups step by step, producing a tree of nested clusters."],
    ["dendrogram", "The tree diagram of a hierarchical clustering. The height of each join shows how dissimilar the joined groups are."],
    ["linkage", "The rule by which hierarchical clustering measures the distance between two groups, for example by their nearest members, their farthest members or the increase in spread."]
  ],
  nbnote: "It computes principal components by hand from the covariance matrix and with scikit-learn, and applies k-means, the silhouette score and hierarchical clustering to simulated and real data.",
  exercises: [
    ["17.1", "Principal components in two dimensions", "One score from two test results", "Education"],
    ["17.2", "PCA, scree plot and loadings", "What distinguishes the wines? (real data)", "Food chemistry"],
    ["17.3", "k-means and the choice of k", "Customer segments for a retailer", "Marketing"],
    ["17.4", "Hierarchical clustering", "Which stores behave alike?", "Retail chain"],
    ["17.5", "PCA as compression", "How many numbers does a handwritten digit need? (real data)", "Image data"]
  ]
});

SVL.predict("u17-p1", { q: "A laboratory records 13 chemical measurements for each of 178 wines. One of them, proline, takes values from 280 to 1,680; most of the others lie between 0 and 30. A principal component analysis is run on the raw numbers. How much of the total variation will the first component carry?", options: ["About 8 %, one thirteenth", "About 36 %", "About 60 %", "More than 99 %"], answer: 3, why: "99.8 %. The first component is proline, and nothing else: its numbers are so much larger that its variance swamps the other twelve. After standardising, the first component carries 36 % and is a real mixture. The lab lets you switch between the two." });

SVL.formula("u17-pc", {
  title: "A principal component is a weighted sum",
  tex: T`\p{z}{z_1} \;=\; \p{w}{w_{1}}\,\p{x}{x_1} + \p{w}{w_{2}}\,\p{x}{x_2} + \dots + \p{w}{w_{p}}\,\p{x}{x_p} \qquad \text{with} \qquad \p{n}{w_1^2 + w_2^2 + \dots + w_p^2 = 1}`,
  say: "the first principal component equals weight one times variable one, plus weight two times variable two, and so on for all p variables, where the squared weights add up to one.",
  parts: [
    ["z", "z_1", "the score on the first component", "One new number for each case."],
    ["x", "x_1, \\dots, x_p", "the original variables", "Usually standardised, so that each has mean 0 and standard deviation 1."],
    ["w", "w_1, \\dots, w_p", "the weights (loadings)", "Chosen so that the scores vary as much as possible. A large weight, positive or negative, means the variable matters for this component."],
    ["n", "w_1^2 + \\dots + w_p^2 = 1", "a fixed total length", "Without this rule, the variance could be raised at will by simply making all weights larger."]
  ],
  example: T`<p>Two standardised test results with a correlation of 0.8. The first component is \(z_1 = 0.707\,x_1 + 0.707\,x_2\): both tests count equally (\(0.707^2 + 0.707^2 = 1\)).</p>
<p>A pupil who is 1.0 standard deviations above average in the first test and 0.6 in the second has the score \(0.707 \times 1.0 + 0.707 \times 0.6 = 1.13\).</p>`,
  why: T`<p>The second component, \(z_2 = 0.707\,x_1 - 0.707\,x_2\), is the difference between the tests: what is left once overall ability is taken out.</p>`
});
SVL.formula("u17-var", {
  title: "Explained variance",
  tex: T`\p{share}{\text{share of component } k} \;=\; \frac{\p{lk}{\lambda_k}}{\p{tot}{\lambda_1 + \lambda_2 + \dots + \lambda_p}}`,
  say: "the share of the variation carried by component k equals the variance of that component divided by the sum of the variances of all components.",
  parts: [
    ["share", T`\text{share of component } k`, "explained variance", "Between 0 and 1. The shares of all components add up to 1."],
    ["lk", T`\lambda_k`, "the variance of component k", "How widely the scores on this component are spread. λ is the Greek letter lambda; these numbers are also called eigenvalues."],
    ["tot", T`\lambda_1 + \dots + \lambda_p`, "the total variance", "Equal to the sum of the variances of the original variables. For p standardised variables it is simply p."]
  ],
  example: T`<p>Two standardised tests with correlation 0.8: the variances of the two components are 1.8 and 0.2. The first carries \(1.8 / 2 = 90\,\%\), the second 10 %.</p>
<p>The wine data, 13 standardised variables: the first component has variance 4.7, so it carries \(4.7 / 13 = 36\,\%\).</p>`
});
SVL.formula("u17-dist", {
  title: "Distance between two cases",
  tex: T`\p{d}{d(a, b)} \;=\; \sqrt{\,\p{s}{(a_1 - b_1)^2} + \p{s}{(a_2 - b_2)^2} + \dots + \p{s}{(a_p - b_p)^2}\,}`,
  say: "the distance between cases a and b equals the square root of the sum of the squared differences between them on each variable.",
  parts: [
    ["d", "d(a, b)", "the distance", "The straight-line distance, as measured with a ruler in a scatter plot. Zero for identical cases."],
    ["s", "(a_j - b_j)^2", "the squared difference on one variable", "How far apart the two cases are on variable j. With standardised variables, each variable has the same say."]
  ],
  example: T`<p>Customer A visits 4 times a month and spends €30 per visit; customer B 7 times and €26. On the raw numbers the distance is \(\sqrt{3^2 + 4^2} = 5\), with euros and visits simply added together.</p>
<p>Standardised (one standard deviation is 2 visits, or €8): the differences are 1.5 and 0.5, and the distance is \(\sqrt{1.5^2 + 0.5^2} = 1.58\). Now the visits make the larger contribution.</p>`
});
SVL.formula("u17-wss", {
  title: "What k-means makes small",
  tex: T`\p{W}{W} \;=\; \p{sk}{\sum_{k=1}^{K}} \; \p{si}{\sum_{i \,\in\, C_k}} \; \p{d}{d(x_i,\, c_k)^2}`,
  say: "W equals the sum, over all clusters and over all cases within each cluster, of the squared distance between the case and the centre of its cluster.",
  parts: [
    ["W", "W", "within-cluster sum of squares", "One number for the whole solution. The smaller, the tighter the clusters."],
    ["sk", T`\sum_{k=1}^{K}`, "add over the K clusters", "K is the number of clusters you asked for."],
    ["si", T`\sum_{i \in C_k}`, "add over the cases in cluster k", "The symbol ∈ reads “in”: all cases i that belong to cluster \\(C_k\\)."],
    ["d", "d(x_i, c_k)^2", "squared distance to the centre", "From case \\(x_i\\) to \\(c_k\\), the centre (average) of its cluster."]
  ],
  example: T`<p>One variable, one cluster with the values 2, 4 and 6. The centre is 4; the squared distances are 4, 0 and 4, so this cluster contributes 8.</p>`,
  why: T`<p>W always falls when clusters are added, down to 0 when every case is its own cluster. It therefore cannot choose k by itself; one looks for the point where adding a cluster stops paying off.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u17-rotate", {
  title: "Turn the axis until it catches the most",
  lead: T`120 pupils and their results in two tests, both standardised (exercise 17.1). The orange axis can be turned. Each pupil is dropped onto it at a right angle: that position is the pupil's single new score.`,
  controls: [R("r", "How closely the two tests agree (correlation)", 0, 0.95, 0.05, 0.8, { sim: true, fmt: v => fmt(v, 2) }), R("ang", "Direction of the axis", 0, 179, 1, 0, { unit: "°" }), B("best", "Find the best direction", { primary: true }), B("again", "Other pupils", { again: true })],
  plots: [{ id: "sc", height: 330, title: "The two test results" }, { id: "cur", height: 330, title: "Share of the variation caught, for every direction" }],
  cols: 2,
  stats: [["sh", "Variation along the axis"], ["rest", "Lost (at right angles to it)"], ["best", "Best direction"], ["w", "Weights of test 1 and test 2"]],
  sim(L) { const r = L.rng, c = L.s.r; const raw = S.range(120, () => { const a = r.norm(), b = r.norm(); return [a, c * a + Math.sqrt(1 - c * c) * b]; }); L.data = zcols(raw); },
  cov(L) { const x = L.data.map(p => p[0]), y = L.data.map(p => p[1]); return [S.variance(x), S.cov(x, y), S.variance(y)]; },
  actions: { best(L) { const [a, b, c] = L.def.cov(L); let t = 0.5 * Math.atan2(2 * b, a - c) * 180 / Math.PI; if (t < 0) t += 180; L.ctl.ang.set(Math.round(t) % 180); } },
  draw(L) {
    const d = L.data, th = L.s.ang * Math.PI / 180, ux = Math.cos(th), uy = Math.sin(th), P = L.P.sc, Q = L.P.cur, [a, b, c] = L.def.cov(L), tot = a + c, share = t => (a * Math.cos(t) ** 2 + 2 * b * Math.sin(t) * Math.cos(t) + c * Math.sin(t) ** 2) / tot;
    P.begin([-3.4, 3.4], [-3.4, 3.4], { equal: "fit", xlabel: "test 1 (standard deviations from the average)", ylabel: "test 2", xgrid: true });
    const pr = d.map(p => p[0] * ux + p[1] * uy); d.forEach((p, i) => P.seg(p[0], p[1], pr[i] * ux, pr[i] * uy, { color: "mute", width: 1 }));
    P.line([-4.5 * ux, 4.5 * ux], [-4.5 * uy, 4.5 * uy], { color: "orange", width: 2.6 }).dots(d.map(p => p[0]), d.map(p => p[1]), { color: "blue", r: 3, alpha: 0.7, ring: false }).dots(pr.map(v => v * ux), pr.map(v => v * uy), { color: "orange", r: 2.4, ring: false });
    P.legend([{ label: "a pupil", color: "blue", kind: "dot" }, { label: "the new axis and the pupils' positions on it", color: "orange" }]);
    let tb = 0.5 * Math.atan2(2 * b, a - c); if (tb < 0) tb += Math.PI; const xs = S.linspace(0, 180, 181);
    Q.begin([0, 180], [0, 1.02], { xlabel: "direction of the axis, in degrees", ylabel: "share of the variation", yfmt: v => pct(v, 0), xticks: [0, 45, 90, 135, 180] });
    Q.line(xs, xs.map(v => share(v * Math.PI / 180)), { color: "blue", width: 2.4 }).vline(tb * 180 / Math.PI, { color: "ink2", label: "best", left: tb > 2.4 }).dots([L.s.ang], [share(th)], { color: "orange", r: 6.5 });
    Q.click(h => { L.ctl.ang.set(Math.round(S.clamp(h.x, 0, 179))); L.redraw(); });
    L.set("sh", pct(share(th), 0)); L.set("rest", pct(1 - share(th), 0)); L.set("best", fmt(tb * 180 / Math.PI, 0) + "°, catching " + pct(share(tb), 0)); L.set("w", fmt(ux, 2) + " and " + fmt(uy, 2));
    const near = Math.abs(L.s.ang - tb * 180 / Math.PI) < 3;
    L.say(`The new score is ${fmt(ux, 2)} × test 1 ${uy >= 0 ? "+" : "−"} ${fmt(Math.abs(uy), 2)} × test 2. Along this axis the pupils differ by ${pct(share(th), 0)} of all the variation in the two tests; the rest, ${pct(1 - share(th), 0)}, is lost in the grey lines. ` + (near ? `This is the best possible direction: the first principal component. One number per pupil now carries ${pct(share(tb), 0)} of what two numbers said.` : L.s.ang === 0 ? "At 0° the axis is simply test 1: the second test is ignored." : L.s.ang === 90 ? "At 90° the axis is simply test 2." : `The best direction is at ${fmt(tb * 180 / Math.PI, 0)}°.`));
  },
  read: T`<p>Left: every pupil is a blue dot. The grey lines drop each pupil at a right angle onto the orange axis; the small orange dots are the positions there. Right: how much of the total variation an axis in each direction would catch; the large dot is the current direction. Click in the right-hand chart to set the direction.</p>`,
  tryit: ["Turn the axis from 0° to 179°. Where are the grey lines shortest, and where is the curve highest?", "Press “Find the best direction”. What are the two weights?", "Set the correlation to 0. Is there still a best direction worth having?"],
  shows: T`<p>The first principal component is the direction along which the data vary most, which is also the direction from which the points are, taken together, least far away. The stronger the variables are correlated, the more a single component captures.</p>`
});

SVL.lab("u17-wine", {
  title: "Thirteen measurements, two components", simulated: "real",
  lead: T`178 Italian wines from three grape varieties, each with 13 chemical measurements (exercise 17.2). The analysis is not told which wine belongs to which variety.`,
  controls: [C("std", "Standardise the 13 measurements first", true), O("pc", "Show the weights of", [[0, "component 1"], [1, "component 2"]], 0, { seg: true })],
  plots: [{ id: "sc", height: 300, title: "The wines on the first two components" }, { id: "scree", height: 300, title: "Share of the variation per component" }, { id: "load", height: 330, title: "Weights of the 13 measurements", span: true }],
  cols: 2,
  stats: [["p1", "Component 1 carries"], ["p2", "Components 1 and 2 together"], ["n80", "Components needed for 80 %"], ["top", "Largest weight in the chosen component"]],
  init(L) { L.fit = { true: S.pca(SVL.data.wine.X, true), false: S.pca(SVL.data.wine.X, false) }; },
  draw(L) {
    const w = SVL.data.wine, f = L.fit[L.s.std], k = L.s.pc, P = L.P.sc, Q = L.P.scree, G = L.P.load, sx = f.scores.map(r => r[0]), sy = f.scores.map(r => r[1]);
    P.begin([S.min(sx) * 1.08, S.max(sx) * 1.08], [S.min(sy) * 1.12, S.max(sy) * 1.12], { xlabel: "component 1", ylabel: "component 2", xgrid: true });
    [0, 1, 2].forEach(c => P.dots(sx.filter((_, i) => w.cultivar[i] === c), sy.filter((_, i) => w.cultivar[i] === c), { color: CC[c], shape: SH[c], r: 3.8, alpha: 0.8 }));
    P.legend([0, 1, 2].map(c => ({ label: "grape variety " + (c + 1), color: CC[c], kind: SH[c] === "circle" ? "dot" : SH[c] })));
    P.hover(h => { let bi = -1, bd = 1e9; sx.forEach((v, i) => { const dd = Math.hypot(P.X(v) - P.X(h.x), P.Y(sy[i]) - P.Y(h.y)); if (dd < bd) { bd = dd; bi = i; } }); return bd > 18 ? null : { x: sx[bi], title: "wine " + (bi + 1) + ", variety " + (w.cultivar[bi] + 1), rows: [["component 1", fmt(sx[bi], 2)], ["component 2", fmt(sy[bi], 2)]], pts: [[sx[bi], sy[bi]]] }; });
    let cum = 0; const cs = f.ratio.map(v => (cum += v)), ix = S.range(13, i => i + 1);
    Q.begin([0.3, 13.7], [0, 1.04], { xlabel: "component", ylabel: "share of the variation", yfmt: v => pct(v, 0), xticks: [1, 3, 5, 7, 9, 11, 13] });
    Q.hline(0.8, { color: "mute", label: "80 %" }).bars(ix, f.ratio, { w: 1, color: ix.map(i => (i - 1 === k ? "orange" : "blue")) }).line(ix, cs, { color: "ink2", width: 1.8 }).dots(ix, cs, { color: "ink2", r: 3 });
    Q.legend([{ label: "each component", color: "blue", kind: "rect" }, { label: "the one whose weights are shown", color: "orange", kind: "rect" }, { label: "running total", color: "ink2" }]);
    Q.hover(h => { const i = Math.round(S.clamp(h.x, 1, 13)); return { x: i, title: "component " + i, rows: [["carries", pct(f.ratio[i - 1], 1), "blue"], ["running total", pct(cs[i - 1], 1)]] }; });
    const ld = f.loadings.map(r => r[k]), order = S.range(13).sort((a, b) => ld[b] - ld[a]), ml = 150;
    G.begin([-1.05, 1.05], [-0.7, 12.7], { yaxis: false, grid: false, xgrid: true, xlabel: "weight in component " + (k + 1), ml });
    G.vline(0, { color: "axis", dash: false });
    order.forEach((j, row) => { const y = 12 - row; G.rect(Math.min(0, ld[j]), y - 0.32, Math.max(0, ld[j]), y + 0.32, { color: ld[j] >= 0 ? "blue" : "orange", alpha: 0.85 }); G.textPx(8, G.Y(y), w.features[j], { base: "middle", color: "ink", size: 12 }); G.text(ld[j], y, fmt(ld[j], 2), { dx: ld[j] >= 0 ? 6 : -6, align: ld[j] >= 0 ? "left" : "right", dy: 4, size: 11.5 }); });
    G.legend([{ label: "positive weight", color: "blue", kind: "rect" }, { label: "negative weight", color: "orange", kind: "rect" }]);
    const top = order[Math.abs(ld[order[0]]) >= Math.abs(ld[order[12]]) ? 0 : 12];
    L.set("p1", pct(f.ratio[0], 1)); L.set("p2", pct(cs[1], 1)); L.set("n80", String(cs.findIndex(v => v >= 0.8) + 1)); L.set("top", w.features[top] + " (" + fmt(ld[top], 2) + ")");
    L.say(L.s.std ? `With all 13 measurements on the same footing, the first component carries ${pct(f.ratio[0], 0)} of the variation and the second ${pct(f.ratio[1], 0)}. In the picture of just these two, the three grape varieties fall into three fairly separate clouds, although the analysis never saw the varieties. ` + (k === 0 ? "Component 1 contrasts wines rich in flavanoids and phenols (positive weights) with wines high in nonflavanoid phenols and malic acid (negative weights)." : "Component 2 is mostly colour intensity, alcohol and proline: the strength of the wine.") : `On the raw numbers, the first component carries ${pct(f.ratio[0], 1)} and consists of proline alone: its values run into the thousands while the others stay below 200. The analysis has rediscovered the unit of measurement, and the three varieties overlap in the picture. Tick the box to standardise.`);
  },
  read: T`<p>Top left: each wine placed by its scores on the first two components; colour and shape show the grape variety. Top right: the share of the variation carried by each component, and the running total. Bottom: the weights with which the 13 measurements enter the chosen component.</p>`,
  tryit: ["With standardisation on: how well do two components separate the three varieties?", "Read the weights of component 1, then of component 2. Can you give each a name?", "Switch standardisation off. What happens to the scree plot, the weights and the separation?"],
  shows: T`<p>A handful of components can hold most of what many correlated variables say, and their weights tell you what they mean. Without standardisation the method follows the units of measurement and not the structure.</p>`
});

SVL.lab("u17-kmeans", {
  title: "k-means, one step at a time",
  lead: T`300 customers of a retailer: how often they shop and how much they spend per visit (exercise 17.3). Diamonds are the centres. Each step either assigns every customer to the nearest centre or moves the centres.`,
  controls: [O("shape", "The customers form", [["three", "three clear groups"], ["uneven", "groups of very different size"], ["long", "two stretched groups"], ["none", "no groups at all"]], "three", { sim: true }), R("k", "Number of clusters k", 1, 6, 1, 3), B("step", "One step", { primary: true }), B("run", "Run to the end"), B("restart", "New starting points")],
  plots: [{ id: "sc", height: 340, title: "Customers and cluster centres" }, { id: "el", height: 340, title: "Tightness for each number of clusters" }],
  cols: 2,
  stats: [["it", "Steps taken"], ["w", "Within-cluster sum of squares"], ["sz", "Cluster sizes"], ["st", "Status"]],
  sim(L) {
    const r = L.rng, sh = L.s.shape, pts = [], add = (n, mx, my, sx, sy, rho = 0) => { for (let i = 0; i < n; i++) { const a = r.norm(), b = r.norm(); pts.push([mx + sx * a, my + sy * (rho * a + Math.sqrt(1 - rho * rho) * b)]); } };
    if (sh === "three") { add(100, 3, 22, 0.8, 4); add(100, 8, 30, 1, 4.5); add(100, 5, 55, 0.9, 5); }
    else if (sh === "uneven") { add(250, 5, 32, 1.5, 7); add(25, 11, 60, 0.5, 3); add(25, 11.5, 14, 0.5, 2.5); }
    else if (sh === "long") { add(150, 6, 28, 2.2, 3, 0.2); add(150, 6, 46, 2.2, 3, 0.2); }
    else add(300, 6, 35, 1.8, 9);
    L.raw = pts.map(p => [Math.max(0.3, p[0]), Math.max(4, p[1])]); L.Z = zcols(L.raw); L.mu = [S.mean(L.raw.map(p => p[0])), S.mean(L.raw.map(p => p[1]))]; L.sdv = [S.sd(L.raw.map(p => p[0])), S.sd(L.raw.map(p => p[1]))];
    const er = S.rng(5); L.elbow = S.range(7, i => Math.min(...S.range(4, () => S.kmeans(L.Z, i + 1, er).inertia)));
    L.def.start(L);
  },
  start(L) { L.stop(); L.cent = S.range(L.s.k, () => L.Z[L.rng.int(L.Z.length)].slice()); L.lab = null; L.phase = 0; L.steps = 0; L.done = false; },
  one(L) {
    if (L.done) return false;
    if (L.phase === 0) { const nl = L.Z.map(x => { let b = 0, bd = Infinity; L.cent.forEach((c, j) => { const dd = S.dist2(x, c); if (dd < bd) { bd = dd; b = j; } }); return b; }); if (L.lab && nl.every((v, i) => v === L.lab[i])) { L.done = true; return false; } L.lab = nl; L.phase = 1; }
    else { L.cent = L.cent.map((c, j) => { const pts = L.Z.filter((_, i) => L.lab[i] === j); return pts.length ? [S.mean(pts.map(p => p[0])), S.mean(pts.map(p => p[1]))] : c; }); L.phase = 0; }
    L.steps++; return true;
  },
  on: { k(L) { L.def.start(L); } },
  actions: { step(L) { L.stop(); L.def.one(L); }, restart(L) { L.def.start(L); }, run(L) { L.loop(() => L.def.one(L), 260, 200); } },
  draw(L) {
    const P = L.P.sc, Q = L.P.el, raw = L.raw, k = L.s.k, back = c => [L.mu[0] + c[0] * L.sdv[0], L.mu[1] + c[1] * L.sdv[1]], cr = L.cent.map(back);
    P.begin([0, Math.max(...raw.map(p => p[0])) * 1.05], [0, Math.max(...raw.map(p => p[1])) * 1.05], { xlabel: "visits per month", ylabel: "average spending per visit, in €", xgrid: true });
    if (!L.lab) P.dots(raw.map(p => p[0]), raw.map(p => p[1]), { color: "mute", r: 3, alpha: 0.8, ring: false });
    else for (let j = 0; j < k; j++) { const pts = raw.filter((_, i) => L.lab[i] === j); P.dots(pts.map(p => p[0]), pts.map(p => p[1]), { color: CC[j], shape: SH[j], r: 3, alpha: 0.65, ring: false }); }
    P.dots(cr.map(c => c[0]), cr.map(c => c[1]), { color: "ink", shape: "diamond", r: 8.5, ringw: 2.5 });
    P.legend([{ label: "centre of a cluster", color: "ink", kind: "diamond" }, { label: L.lab ? "customers, by the cluster they are assigned to" : "customers, not yet assigned", color: L.lab ? "blue" : "mute", kind: "dot" }]);
    const W = L.lab ? S.sum(L.Z.map((x, i) => S.dist2(x, L.cent[L.lab[i]]))) : NaN, ks = S.range(7, i => i + 1);
    Q.begin([0.5, 7.5], [0, L.elbow[0] * 1.08], { xlabel: "number of clusters k", ylabel: "within-cluster sum of squares", xticks: ks });
    Q.line(ks, L.elbow, { color: "blue", width: 2.2 }).dots(ks, L.elbow, { color: ks.map(v => (v === k ? "orange" : "blue")), r: ks.map(v => (v === k ? 7 : 4.5)) });
    Q.legend([{ label: "best of several runs for each k", color: "blue", kind: "dot" }, { label: "the k chosen", color: "orange", kind: "dot" }]);
    const sizes = L.lab ? S.range(k, j => L.lab.filter(v => v === j).length) : [];
    L.set("it", String(L.steps)); L.set("w", L.lab ? fmt(W, 1) + (L.done ? " (best found for this k: " + fmt(L.elbow[k - 1], 1) + ")" : "") : "–"); L.set("sz", L.lab ? sizes.join(", ") : "–"); L.set("st", L.done ? "finished: nothing changes any more" : L.steps === 0 ? "centres placed at random" : L.phase === 1 ? "customers assigned; next: move the centres" : "centres moved; next: assign again");
    const worse = L.done && W > L.elbow[k - 1] * 1.03;
    L.say(L.steps === 0 ? "The centres start at randomly chosen customers. Press “One step”: every customer is assigned to the nearest centre." : !L.done ? (L.phase === 1 ? "Every customer now belongs to the nearest centre. Next step: each centre moves to the middle of its customers." : "The centres have moved to the middle of their customers. Some customers are now nearer to another centre: next step, they are assigned again.") : (worse ? `Finished after ${L.steps} steps, but in a poor solution: the sum of squares is ${fmt(W, 1)}, while other starting points reach ${fmt(L.elbow[k - 1], 1)}. k-means can get stuck; this is why it is always run from several starting points. ` : `Finished after ${L.steps} steps. `) + ({ three: k === 3 ? "With k = 3 the algorithm recovers the three groups. The curve on the right bends sharply at 3: more clusters gain little." : `There are three groups in these data, but you asked for ${k}, and got ${k}. ` + (k < 3 ? "Two groups were merged." : "One or more groups were cut apart."), uneven: "One large group and two small ones. k-means prefers clusters of similar size and readily cuts the large group in two while it merges or neglects the small ones. Try several starting points.", long: "Two long, parallel groups. k-means measures plain distance to a centre and so favours round clusters: with k = 2 it may cut across both groups instead of separating them.", none: `There are no groups in these data. The algorithm still returns ${k === 1 ? "one cluster, as asked" : k + " tidy clusters"}. The curve on the right has no bend: no k is better than any other.` }[L.s.shape]));
  },
  read: T`<p>Left: customers, coloured and shaped by the cluster they currently belong to; diamonds are the centres. Right: how tight the clusters can be made for each k. The curve always falls; a sharp bend suggests a natural number of groups.</p>`,
  tryit: ["Three clear groups, k = 3: step through until nothing changes. How many steps does it take?", "Press “New starting points” several times and run to the end each time. Is the result always the same?", "“No groups at all”, k = 4: look at the result, then at the curve on the right.", "“Two stretched groups”, k = 2: does k-means find them?"],
  shows: T`<p>k-means alternates two simple moves until it settles. It finds compact, round, similar-sized groups well when they exist. It also reports clusters when they do not, and it can settle on a poor solution, so compare several starts and several values of k.</p>`
});

SVL.lab("u17-hclust", {
  title: "A tree of similar stores",
  lead: T`26 stores of a retail chain, described by the share of their sales made at weekends and by the average spending per customer (exercise 17.4). The tree on the left records which stores are joined, and at what distance.`,
  controls: [O("link", "Distance between two groups", [["ward", "increase in spread (Ward)"], ["average", "average over all pairs"], ["complete", "the two farthest members"], ["single", "the two nearest members"]], "ward"), R("k", "Number of clusters: where the tree is cut", 1, 6, 1, 3), B("again", "Other stores", { again: true })],
  plots: [{ id: "tree", height: 340, title: "Dendrogram" }, { id: "sc", height: 340, title: "The stores" }],
  cols: 2,
  stats: [["sz", "Cluster sizes"], ["cut", "Height of the cut"], ["gap", "Distance to the next join above"]],
  sim(L) { const r = L.rng, pts = [], add = (n, mx, my, sx, sy) => { for (let i = 0; i < n; i++) pts.push([mx + r.norm(0, sx), my + r.norm(0, sy)]); }; add(9, 24, 21, 2.5, 2.2); add(8, 41, 34, 3, 2.6); add(7, 33, 52, 3, 3); add(2, 33, 28, 1.5, 1.5); L.raw = pts; L.Z = zcols(pts); },
  draw(L) {
    const n = L.raw.length, mg = S.hclust(L.Z, L.s.link), k = L.s.k, lab = S.cutree(mg, n, k), P = L.P.tree, Q = L.P.sc;
    const kids = id => (id < n ? null : mg[id - n]), order = []; (function walk(id) { const m = kids(id); if (!m) { order.push(id); return; } walk(m.a); walk(m.b); })(2 * n - 2);
    const pos = {}; order.forEach((id, i) => { pos[id] = [i, 0]; }); mg.forEach((m, i) => { pos[n + i] = [(pos[m.a][0] + pos[m.b][0]) / 2, m.height]; });
    const top = mg[n - 2].height, cut = k === 1 ? top * 1.06 : (mg[n - k].height + mg[n - k - 1].height) / 2;
    P.begin([-0.8, n - 0.2], [-top * 0.07, top * 1.12], { xaxis: false, grid: true, ylabel: "distance at which groups are joined", ml: 34 });
    mg.forEach((m, i) => { const A = pos[m.a], Bp = pos[m.b], below = m.height < cut, col = below ? "ink2" : "mute"; P.seg(A[0], A[1], A[0], m.height, { color: col, width: 1.6 }).seg(Bp[0], Bp[1], Bp[0], m.height, { color: col, width: 1.6 }).seg(A[0], m.height, Bp[0], m.height, { color: col, width: 1.6 }); });
    P.hline(cut, { color: "orange", label: "cut" });
    for (let j = 0; j < k; j++) { const ids = order.map((id, i) => [id, i]).filter(v => lab[v[0]] === j); P.dots(ids.map(v => v[1]), ids.map(() => -top * 0.035), { color: CC[j], shape: SH[j], r: 4.2 }); }
    P.legend([{ label: "joins below the cut form the clusters", color: "ink2" }, { label: "joins above the cut are undone", color: "mute" }]);
    Q.begin([Math.min(...L.raw.map(p => p[0])) - 3, Math.max(...L.raw.map(p => p[0])) + 3], [Math.min(...L.raw.map(p => p[1])) - 4, Math.max(...L.raw.map(p => p[1])) + 4], { xlabel: "share of sales at weekends, in %", ylabel: "average spending per customer, in €", xgrid: true });
    for (let j = 0; j < k; j++) { const pts = L.raw.filter((_, i) => lab[i] === j); Q.dots(pts.map(p => p[0]), pts.map(p => p[1]), { color: CC[j], shape: SH[j], r: 5.5 }); }
    Q.legend(S.range(k, j => ({ label: "cluster " + (j + 1), color: CC[j], kind: SH[j] === "circle" ? "dot" : SH[j] })));
    Q.hover(h => { let bi = -1, bd = 1e9; L.raw.forEach((p, i) => { const dd = Math.hypot(Q.X(p[0]) - Q.X(h.x), Q.Y(p[1]) - Q.Y(h.y)); if (dd < bd) { bd = dd; bi = i; } }); return bd > 20 ? null : { x: L.raw[bi][0], title: "store " + (bi + 1) + ", cluster " + (lab[bi] + 1), rows: [["weekend share", fmt(L.raw[bi][0], 0) + " %"], ["average spending", "€ " + fmt(L.raw[bi][1], 0)]], pts: [L.raw[bi]] }; });
    const sizes = S.range(k, j => lab.filter(v => v === j).length), gap = k === 1 ? 0 : mg[n - k].height - mg[n - k - 1].height, single = sizes.filter(v => v === 1).length;
    L.set("sz", sizes.join(", ")); L.set("cut", fmt(cut, 2)); L.set("gap", k === 1 ? "–" : fmt(gap, 2));
    L.say((k === 1 ? "Cut above the last join: all stores form one cluster." : `Cutting the tree at height ${fmt(cut, 2)} leaves ${k} clusters of ${sizes.join(", ")} stores. `) + (k > 1 ? (gap > 0.35 * top ? "The tree has a long stretch without joins at this height: these clusters are clearly separate. " : "The next join follows soon above the cut: this number of clusters is not clearly marked out by the data. ") : "") + ({ ward: "Ward's rule joins the two groups whose union stays most compact. It tends to give clusters of similar size.", average: "The average rule joins the groups whose members are closest on average.", complete: "This rule looks at the two farthest members of two groups, and so avoids long, straggling clusters.", single: "This rule joins groups as soon as any two members are close. Clusters grow by chains, one store at a time" + (single ? `, and ${single === 1 ? "one store is" : single + " stores are"} left as a cluster of one.` : ".") }[L.s.link]));
  },
  read: T`<p>Left: every store is a leaf at the bottom; two branches join at the distance between the groups. The orange line is the cut: every branch it crosses becomes a cluster. Markers below the tree show each store's cluster. Right: the same stores and clusters in a scatter plot.</p>`,
  tryit: ["Move the cut from 1 to 6 clusters. At which number does the tree show the longest stretch without joins?", "Find the two stores that lie between two groups in the scatter plot. Which cluster do they join under each of the four rules?", "Compare “the two nearest members” with Ward's rule at 3 clusters."],
  shows: T`<p>A dendrogram shows all cluster solutions at once, from every store alone to all together, and long gaps between joins point to natural groupings. The rule for measuring distance between groups is a choice, and different rules can give different trees.</p>`
});
})();
