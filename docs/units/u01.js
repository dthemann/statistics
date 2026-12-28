/* Unit 1 — Descriptive statistics (notebook 01_descriptive_statistics.ipynb) */
(function () {
"use strict";
const S = SVLStats, { R, C, B, O, fmt, pct } = SVL, T = String.raw;

SVL.unit({
  n: 1, part: 1, title: "Describing data", short: "Describing data", nb: "01_descriptive_statistics",
  ask: "What is typical, how much do things vary, and what is unusual?",
  time: [55, 180, 300],
  goals: [
    "choose between mean and median, and say why they can tell different stories",
    "describe how spread out data are with the standard deviation, quartiles and the interquartile range",
    "read a histogram, a box plot and an ECDF, and know how each can mislead",
    "flag outliers with a rule that outliers themselves cannot fool",
    "explain why you must always plot your data before trusting a summary"
  ],
  html: T`
<h2>The idea: squeeze many numbers into a few</h2>
<aside class="plain"><p>Nobody can look at 400 salaries or 2,000 temperature readings and “see” them. So we boil them down to a handful of numbers: one for the middle, one for the spread, perhaps a picture. Every such summary throws information away. The skill is to know which summary stays honest for which kind of data.</p></aside>
<p>Three questions organise the whole unit: <b>Where is the middle? How wide is the spread? What does the shape look like?</b></p>

<h2>Where is the middle? Mean and median</h2>
<p>The two most common answers are the [[mean]] and the [[median]]. The mean is what most people call the average: add everything up, divide by the count. The median is the value of the person in the middle when everyone lines up from lowest to highest.</p>
<aside class="plain"><p>Picture the values as equal weights on a seesaw. The <b>mean</b> is the point where the seesaw balances, so one weight placed very far out moves it a lot. The <b>median</b> only counts heads: half the weights are on its left, half on its right. Moving the outermost weight even further changes nothing.</p></aside>
<div data-predict="u01-p1"></div>
<div data-lab="u01-balance"></div>
<div data-formula="not-mean"></div>
<aside class="key"><p>For lopsided data (incomes, prices, waiting times, order sizes) report the median, or both. A mean that is far above the median is itself a message: a few very large values are pulling it up. Statisticians call such data [[skewed]].</p></aside>

<h2>How wide is the spread?</h2>
<aside class="plain"><p>Two couriers both deliver “in 36 hours on average”. One always arrives between 30 and 42 hours. The other is often very fast and sometimes takes four days. Same middle, completely different experience. A measure of the middle without a measure of spread is half a description.</p></aside>
<p>The standard measure of spread is the [[standard deviation]]. In words: the typical distance of a value from the mean. The lab builds it up as a picture, the formula card below as a calculation.</p>
<div data-lab="u01-squares"></div>
<div data-formula="u01-sd"></div>
<p>The standard deviation has the same weakness as the mean: because distances are squared, one extreme value dominates it. The robust alternative uses [[quartile|quartiles]]: cut the sorted data into four equally large parts. The distance between the first and the third cut, the [[interquartile range]], is the width of the middle half of the data.</p>
<div data-formula="u01-iqr"></div>
<div data-lab="u01-couriers"></div>
<aside class="trap"><p>Averages and standard deviations describe the bulk. Promises, risks and service levels live in the tails: “what share takes longer than 48 hours?” is a question about a [[percentile]], and two data sets with the same mean and similar spread can answer it very differently.</p></aside>

<h2>What does the shape look like?</h2>
<p>Three pictures show the shape of one variable. Each has a weakness.</p>
<ul>
<li>A [[histogram]] cuts the number line into bins and draws a bar for the count in each. Its look depends on the bin width you choose.</li>
<li>A [[box plot]] shows only five numbers: the median, the two quartiles and the ends of the whiskers. It is compact, but it cannot show two humps.</li>
<li>An [[ECDF]] climbs one step per data point and shows, for every value, the share of data at or below it. Nothing to tune, nothing hidden, but it takes practice to read.</li>
</ul>
<div data-lab="u01-shapes"></div>

<h2>What is unusual? Outliers</h2>
<aside class="plain"><p>An [[outlier]] is a value far away from the rest. It can be an error (a sensor glitch) or the most interesting thing in the data (a fridge door left open). A rule can flag it; only a person can decide what it means. So: flag automatically, delete only with a reason.</p></aside>
<p>The common rule “more than three standard deviations from the mean” has a flaw. The outliers you are hunting inflate both the mean and the standard deviation, and so hide themselves and each other. This is called masking. A rule built on the median and on the [[MAD]] does not have that weakness.</p>
<div data-formula="u01-z"></div>
<div data-lab="u01-outliers"></div>

<h2>Always look at the picture</h2>
<p>In 1973 the statistician Francis Anscombe published four small data sets to make a single point. Their summary numbers are practically identical. Their pictures are not.</p>
<div data-lab="u01-anscombe"></div>
`,
  work: T`<p><b>Sales per account are never “average”.</b> In a typical country a few hundred hospitals and several thousand pharmacies buy a product. A handful of large hospital accounts move as much volume as hundreds of small ones.</p>
<ul>
<li>The mean sales per account is dominated by the giants and describes neither them nor the small accounts. Report the median and the quartiles, and show the share of volume held by the top 10 % of accounts.</li>
<li>When territories are compared, a single large tender or a wholesaler stock-up shows up as an outlier. Flag it with a median-based rule and look at it; do not let it silently inflate one territory's “average growth”.</li>
<li>Before a dashboard shows any KPI, look at the distribution behind it once. A histogram on a logarithmic axis usually tells you more about account sizes than any single number.</li>
</ul>`,
  quiz: [
    { q: "In a company of 50 people the owner's salary is raised from €300,000 to €3,000,000. Nothing else changes. What happens?", options: ["Mean and median both rise sharply.", "The mean rises sharply, the median stays exactly the same.", "The median rises, the mean stays the same.", "Neither changes."], answer: 1, why: "The mean uses every value at its full size, so €2.7 million more in the total raises it by €54,000. The median is the middle person in the line; the owner was already at the far end and still is." },
    { q: "Two machines fill bags with the same mean weight. Machine A has a standard deviation of 2 g, machine B of 8 g. What does that tell you?", options: ["B's bags are heavier.", "B's bags vary much more around the same mean; more of them will be clearly under- or overweight.", "A is broken.", "Nothing; only the mean matters."], answer: 1, why: "The standard deviation is the typical distance from the mean. A larger one means the individual bags scatter more widely, although they are centred on the same value." },
    { q: "A box plot shows a single, perfectly symmetric box. Can the data still have two separate humps?", options: ["No, a symmetric box means a bell shape.", "Yes. A box plot shows only five summary numbers and cannot reveal humps.", "Only if there are outliers.", "Only for small samples."], answer: 1, why: "Two equal humps placed symmetrically give the same median and quartiles as one broad hump. Use a histogram or an ECDF to see the shape." },
    { q: "Why can the rule “flag values more than 3 standard deviations from the mean” miss obvious outliers?", options: ["Because 3 is too small.", "Because extreme values inflate the mean and the standard deviation, which widens the band that is supposed to catch them.", "Because it only works for more than 1,000 values.", "Because outliers do not exist."], answer: 1, why: "This is masking. The median and the MAD barely react to a few extreme values, so a rule based on them keeps its band where the bulk of the data is." },
    { q: "Four data sets have the same means, standard deviations and correlation. What can you conclude?", options: ["They are the same data.", "They show the same relationship.", "Very little; they can look completely different when plotted.", "They were measured in the same way."], answer: 2, why: "Anscombe's quartet is exactly this case: a clean line, a curve, a line with one outlier, and a vertical stack with one far point. Summaries are a lossy compression; the plot is the check." }
  ],
  traps: [
    "Reporting a mean for strongly skewed data (salaries, prices, order sizes) without the median.",
    "Giving a measure of the middle without any measure of spread.",
    "Judging a histogram at a single bin width.",
    "Hunting outliers with mean ± 3 standard deviations: they mask themselves.",
    "Deleting outliers automatically, without asking what caused them.",
    "Trusting summary numbers without plotting the data."
  ],
  terms: [
    ["mean", "The ordinary average: the sum of all values divided by their number. It is the balance point of the data and reacts strongly to extreme values."],
    ["median", "The middle value when the data are sorted: half the values are below it, half above. Extreme values hardly affect it."],
    ["skewed", "Lopsided: a long tail on one side. In right-skewed data (incomes, waiting times) a few very large values pull the mean above the median."],
    ["standard deviation", "The typical distance of a value from the mean. Computed by squaring the distances, averaging them and taking the square root. Written s for a sample and σ for a population."],
    ["variance", "The standard deviation squared: the average squared distance from the mean. Convenient in formulas, but its unit is squared."],
    ["quartile", "One of the three cut points that split the sorted data into four equally large parts. The second quartile is the median."],
    ["interquartile range", "The distance between the first and the third quartile: the width of the middle half of the data. A measure of spread that ignores extreme values. Short: IQR."],
    ["percentile", "The value below which a given percentage of the data lie. The 95th percentile is exceeded by only 5 % of the values. Quartiles are the 25th, 50th and 75th percentiles."],
    ["histogram", "A bar chart of one numeric variable: the number line is cut into bins, and each bar shows how many values fall into its bin."],
    ["box plot", "A compact picture of five numbers: a box from the first to the third quartile with a line at the median, and whiskers out to the most extreme values that are not flagged as outliers."],
    ["ECDF", "Empirical cumulative distribution function: a staircase that shows, for every value, the share of the data at or below it."],
    ["outlier", "A value that lies far from the bulk of the data. It may be an error or a real, important event."],
    ["MAD", "Median absolute deviation: the median distance of the values from the median. A measure of spread that a few extreme values cannot distort. Multiplied by 1.4826 it is comparable to a standard deviation."],
    ["z-score", "A value expressed as its distance from the mean in standard deviations. A z-score of 2 means “two standard deviations above the mean”."],
    ["proportion", "A share of a total, written as a number between 0 and 1 or as a percentage: 12 of 40 is the proportion 0.30, or 30 %."]
  ],
  nbnote: "Sections 1 to 9 cover measurement scales, centre, spread, quantiles, shape, outliers and Anscombe's quartet, with a worked example on real tumour measurements.",
  exercises: [
    ["1.1", "Centre", "What salary should the job ad quote?", "HR analytics"],
    ["1.2", "Spread", "Which courier can promise “delivered within 48 h”?", "Logistics"],
    ["1.3", "Outliers", "Cleaning a cold-chain temperature log", "IoT / quality assurance"],
    ["1.4", "Full EDA", "Profiling wines from three growers (real data)", "Food chemistry"]
  ]
});

SVL.predict("u01-p1", { q: "Twelve employees earn between €38,000 and €70,000. A managing director with €600,000 joins. Which summary moves more?", options: ["The median, because the director is now the highest earner.", "The mean, because the new salary adds a large amount to the total.", "Both move by about the same amount.", "Neither moves; one person out of thirteen is too few."], answer: 1, why: "The mean jumps by about €42,000, because the extra €600,000 is shared out over 13 people. The median only moves from between the 6th and 7th person to the 7th person: from €50,500 to €52,000." });

SVL.formula("u01-sd", {
  title: "The standard deviation",
  tex: T`\p{s}{s} \;=\; \p{root}{\sqrt{\;\p{div}{\frac{1}{n-1}} \; \p{sum}{\sum_{i=1}^{n}} \p{sq}{\big(}\p{dev}{x_i - \bar{x}}\p{sq}{\big)^{2}}\;}}`,
  say: "s equals the square root of: the sum of the squared distances from the mean, divided by n minus 1.",
  parts: [
    ["dev", T`x_i - \bar{x}`, "distance of one value from the mean", "Positive for values above the mean, negative for values below."],
    ["sq", T`(\;\cdot\;)^2`, "squared", "Makes every distance positive and lets far-away values count more. In the lab, each squared distance is drawn as an actual square."],
    ["sum", T`\sum_{i=1}^{n}`, "added up over all values", "The total area of all the squares."],
    ["div", T`\frac{1}{n-1}`, "divided by n − 1", "Turns the total into a typical square. Almost an average; n − 1 instead of n corrects a small bias (week 5)."],
    ["root", T`\sqrt{\;\cdot\;}`, "square root", "The side length of that typical square. It brings the unit back from “squared euros” to euros."],
    ["s", "s", "the standard deviation", "The typical distance of a value from the mean, in the same unit as the data."]
  ],
  example: T`<p>Five values: 2, 4, 4, 5, 10. Mean: 5. Distances: −3, −1, −1, 0, 5. Squares: 9, 1, 1, 0, 25, which add up to 36.</p><p>Divide by \(n - 1 = 4\): variance \(s^2 = 9\). Square root: \(s = 3\). These are the starting values of the lab above.</p>`,
  why: T`<p>Why not simply average the plain distances? Because they always sum to zero: the mean is the balance point. Squaring is the classic fix. Its price is that outliers weigh heavily.</p>`
});
SVL.formula("u01-iqr", {
  title: "The interquartile range",
  tex: T`\p{iqr}{\mathrm{IQR}} \;=\; \p{q3}{Q_3} - \p{q1}{Q_1}`,
  say: "the interquartile range equals the third quartile minus the first quartile.",
  parts: [
    ["iqr", T`\mathrm{IQR}`, "interquartile range", "The width of the middle half of the data."],
    ["q3", "Q_3", "third quartile", "The value with three quarters of the data below it and one quarter above. Also called the 75th percentile."],
    ["q1", "Q_1", "first quartile", "The value with one quarter of the data below it. Also called the 25th percentile."]
  ],
  example: T`<p>Eleven delivery times in hours, sorted: 28, 30, 31, 33, 34, <b>36</b>, 37, 39, 40, 44, 71. The median is the 6th value, 36. The first quartile is 32, the third 39.5, so \(\mathrm{IQR} = 39.5 - 32 = 7.5\) hours.</p><p>Replace the 71 by 710 and the IQR stays 7.5. The standard deviation would jump from 11.8 to 203.</p>`
});
SVL.formula("u01-z", {
  title: "How unusual is one value? The z-score and its robust cousin",
  tex: T`\p{z}{z} \;=\; \frac{\p{x}{x} - \p{m}{\bar{x}}}{\p{s}{s}} \qquad\qquad \p{zr}{z_{\text{robust}}} \;=\; \frac{\p{x}{x} - \p{med}{\text{median}}}{\p{mad}{1.4826 \cdot \mathrm{MAD}}}`,
  say: "z equals the value minus the mean, divided by the standard deviation. The robust version uses the median and the MAD instead.",
  parts: [
    ["z", "z", "the z-score", "How many standard deviations the value lies above (positive) or below (negative) the mean. Beyond ±3 is usually called an outlier."],
    ["x", "x", "the value being judged", "One single measurement."],
    ["m", T`\bar{x}`, "the mean", "The centre used by the classic rule. Extreme values drag it towards themselves."],
    ["s", "s", "the standard deviation", "The yardstick of the classic rule. Extreme values inflate it."],
    ["zr", T`z_{\text{robust}}`, "the robust z-score", "The same idea with a centre and a yardstick that outliers cannot move. A common cut-off is ±3.5."],
    ["med", T`\text{median}`, "the median", "The robust centre."],
    ["mad", T`1.4826 \cdot \mathrm{MAD}`, "the rescaled MAD", "MAD is the median distance from the median. The factor 1.4826 makes it comparable to a standard deviation when the data are bell-shaped."]
  ],
  example: T`<p>Fridge readings centred on 5.0 °C with a standard deviation of 0.4 °C. A reading of 9.5 °C has \(z = (9.5 - 5.0)/0.4 = 11\): far outside.</p><p>Now 25 sensor glitches of 85 °C or more creep into 2,000 readings. The mean rises to about 6 °C and the standard deviation to about 11 °C. The same 9.5 °C now has \(z \approx 0.3\) and looks perfectly normal. The median and MAD have hardly moved, so the robust score still says 11.</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u01-balance", {
  title: "Mean and median on a seesaw", simulated: false,
  lead: T`Twelve salaries in thousand euros. <b>Drag any dot</b> and watch the two summaries. Then let a managing director join.`,
  controls: [B("boss", "A managing director joins (€600k)", { primary: true }), B("reset", "Start over")],
  plots: [{ id: "main", height: 210, label: "Twelve salaries as dots on a number line with mean and median marked" }],
  stats: [["mean", "Mean"], ["med", "Median"], ["trim", "Mean without the top and bottom 10 %"], ["sd", "Standard deviation"], ["iqr", "Interquartile range"]],
  init(L) { L.x0 = [38, 41, 43, 45, 47, 49, 52, 54, 57, 61, 65, 70]; L.x = L.x0.slice(); },
  actions: { boss(L) { if (L.x.length < 14) L.x.push(600); }, reset(L) { L.x = L.x0.slice(); } },
  draw(L) {
    const x = L.x, P = L.P.main, hi = Math.max(110, S.max(x) * 1.08), mean = S.mean(x), med = S.median(x);
    P.begin([20, hi], [0, 1], { yaxis: false, grid: false, xlabel: "annual salary in thousand euros" });
    P.seg(20, 0.42, hi, 0.42, { color: "axis", width: 3 });
    const tri = (v, col) => { const c = P.ctx, px = P.X(v), py = P.Y(0.42) + 3; c.beginPath(); c.moveTo(px, py); c.lineTo(px - 11, py + 20); c.lineTo(px + 11, py + 20); c.closePath(); c.fillStyle = SVL.color(col); c.fill(); };
    tri(mean, "blue"); P.seg(med, 0.3, med, 0.9, { color: "orange", width: 2.5 });
    P.dots(x, x.map(() => 0.52), { color: "ink2", r: 7 });
    P.text(mean, 0.42, "mean " + fmt(mean, 1), { dy: 40, align: "center", color: "ink", size: 12 }).text(med, 0.9, "median " + fmt(med, 1), { dy: -6, align: "center", color: "ink", size: 12 });
    P.legend([{ label: "mean: where the seesaw balances", color: "blue", kind: "triangle" }, { label: "median: half the people on each side", color: "orange" }]);
    P.drag({ hit: p => { let b = null, bd = 16; x.forEach((v, i) => { const d = Math.hypot(P.X(v) - p.px, P.Y(0.52) - p.py); if (d < bd) { bd = d; b = i; } }); return b; }, move: (i, p) => { x[i] = Math.round(S.clamp(p.x, 20, hi)); L.redraw(); } });
    L.set("mean", fmt(mean, 1)); L.set("med", fmt(med, 1)); L.set("trim", fmt(S.trimmedMean(x, 0.1), 1)); L.set("sd", fmt(S.sd(x), 1)); L.set("iqr", fmt(S.iqr(x), 1));
    const gap = mean - med;
    L.say(Math.abs(gap) < 3 ? "Mean and median almost agree: the salaries are spread fairly evenly around the middle. Either number describes a typical employee." : `The mean is ${fmt(Math.abs(gap), 1)} thousand euros ${gap > 0 ? "above" : "below"} the median. ` + (gap > 0 ? `${x.filter(v => v > mean).length} of ${x.length} people earn more than the “average” salary. ` + (x.filter(v => v > mean).length <= 0.2 * x.length ? "A job ad quoting the mean would describe almost nobody." : "The mean is already higher than what the person in the middle earns.") : "A few low values are pulling the mean down."));
  },
  read: T`<p>Each grey dot is one person. The blue triangle is the mean: the point where the line would balance if every dot weighed the same. The orange line is the median: equally many dots on each side.</p>`,
  tryit: ["Drag the highest dot far to the right. Which marker follows it?", "Add the managing director. How many of the 13 people now earn more than the mean?", "Compare the two measures of spread in the readouts before and after: which one explodes?"],
  shows: T`<p>The mean follows every single value, the median only their order. For data with a few very large values, the median describes the typical case and the mean describes the total.</p>`
});

SVL.lab("u01-squares", {
  title: "The standard deviation as a picture", simulated: false,
  lead: T`Five values. Each one's distance from the mean is drawn as a square. <b>Drag the dots</b> to see what the standard deviation actually measures.`,
  controls: [B("reset", "Start over")],
  plots: [{ id: "main", height: 300, label: "Values on a number line with a square on each distance from the mean, and the typical square" }],
  stats: [["mean", "Mean"], ["ss", "Total area of the squares"], ["var", "Typical square (variance)"], ["sd", "Its side (standard deviation)"]],
  init(L) { L.x0 = [2, 4, 4, 5, 10]; L.x = L.x0.slice(); },
  actions: { reset(L) { L.x = L.x0.slice(); } },
  draw(L) {
    const x = L.x, P = L.P.main, m = S.mean(x), ss = S.sum(x.map(v => (v - m) ** 2)), v2 = ss / (x.length - 1), s = Math.sqrt(v2);
    P.begin([0, 14], [0, 1], { yaxis: false, grid: false, equal: true, xlabel: "value" });
    x.forEach(v => { if (Math.abs(v - m) > 1e-9) P.rect(Math.min(v, m), 0, Math.max(v, m), Math.abs(v - m), { color: "blue", alpha: 0.13, stroke: "blue" }); });
    P.rect(m, 0, m + s, s, { alpha: 0, stroke: "orange" }).rect(m, 0, m + s, s, { color: "orange", alpha: 0.18 });
    P.vline(m, { label: "mean " + fmt(m, 2), color: "ink" }).dots(x, x.map(() => 0), { color: "blue", r: 7 });
    if (s > 0.6) P.text(m + s / 2, s / 2, "s = " + fmt(s, 2), { align: "center", color: "ink", weight: 600 });
    P.legend([{ label: "one square per value: side = distance from the mean", color: "blue", kind: "area" }, { label: "the typical square: its side is the standard deviation", color: "orange", kind: "area" }]);
    P.drag({ hit: p => { let b = null, bd = 18; x.forEach((v, i) => { const d = Math.hypot(P.X(v) - p.px, P.Y(0) - p.py); if (d < bd) { bd = d; b = i; } }); return b; }, move: (i, p) => { x[i] = Math.round(S.clamp(p.x, 0, 14) * 2) / 2; L.redraw(); } });
    L.set("mean", fmt(m, 2)); L.set("ss", fmt(ss, 2)); L.set("var", fmt(v2, 2)); L.set("sd", fmt(s, 2));
    L.say(T`The blue squares have a total area of ${fmt(ss, 2)}. Shared out over \(n - 1 = ${x.length - 1}\), that gives a typical square of area ${fmt(v2, 2)}. Its side, ${fmt(s, 2)}, is the standard deviation.`);
  },
  read: T`<p>Dots on the bottom line are the values. A blue square stretches from each dot to the mean; its area is the squared distance. The orange square is the “typical” blue square.</p>`,
  tryit: ["Pull all five dots close together. The squares shrink to nothing.", "Move the dot at 10 out to 14. One square now dwarfs the others. What does the orange square do?", "Can you place the dots so that the standard deviation is exactly 0?"],
  shows: T`<p>Because distances are squared, a value twice as far from the mean counts four times as much. That makes the standard deviation very sensitive to extreme values.</p>`
});

SVL.lab("u01-couriers", {
  title: "Same average, different promise",
  lead: T`Two couriers, 800 parcels each, both with an average delivery time of 36 hours (exercise 1.2). The shop wants to promise delivery within a fixed time. Which courier can keep it?`,
  controls: [R("t", "Promised delivery time", 30, 90, 1, 48, { unit: "h" }), B("again", "Another 800 parcels each", { again: true })],
  plots: [{ id: "a", height: 170, title: "SwiftShip" }, { id: "b", height: 170, title: "ParcelPal" }],
  stats: [["la", "SwiftShip late"], ["lb", "ParcelPal late"], ["sa", "Standard deviations"], ["pa", "95 % of parcels arrive within"]],
  sim(L) { const r = L.rng; L.data = { a: S.range(800, () => r.norm(36, 4)), b: S.range(800, () => 18 + r.gamma(2, 9)) }; },
  draw(L) {
    const { a, b } = L.data, t = L.s.t, late = d => d.filter(v => v > t).length / d.length;
    [[L.P.a, a, "blue"], [L.P.b, b, "orange"]].forEach(([P, d, col]) => {
      const h = S.hist(d, 10, 110, 50);
      P.begin([10, 110], [0, 170], { xlabel: "delivery time in hours", ylabel: "parcels" });
      P.rect(t, 0, 110, 170, { color: "mute", alpha: 0.25 }).hist(h, { color: col }).vline(t, { label: "promise: " + t + " h" }).vline(S.mean(d), { color: "ink2", dash: [2, 3], label: "mean " + fmt(S.mean(d), 1), dy: 20 });
      P.hover(q => { const i = Math.floor((q.x - 10) / 2); if (i < 0 || i > 49) return null; return { title: fmt(h.edges[i], 0) + " to " + fmt(h.edges[i + 1], 0) + " h", rows: [["parcels", String(h.counts[i]), col]] }; });
    });
    L.set("la", pct(late(a))); L.set("lb", pct(late(b))); L.set("sa", fmt(S.sd(a), 1) + " h and " + fmt(S.sd(b), 1) + " h"); L.set("pa", fmt(S.quantile(a, 0.95), 0) + " h and " + fmt(S.quantile(b, 0.95), 0) + " h");
    L.say(`With a promise of ${t} hours, SwiftShip breaks it for <b>${pct(late(a))}</b> of parcels and ParcelPal for <b>${pct(late(b))}</b>. ` + (late(b) > 0.05 && late(a) <= 0.05 ? "Only SwiftShip stays within the 5 % the shop is willing to accept, although both have the same average." : late(a) > 0.05 ? "Neither courier can keep this promise for 95 % of parcels." : "Both keep this promise for at least 95 % of parcels."));
  },
  read: T`<p>Each bar counts the parcels that took that long. Parcels in the grey zone arrive later than promised.</p>`,
  tryit: ["Set the promise to 48 hours, as in the exercise. Which courier stays under 5 % late parcels?", "Find the shortest promise that each courier can keep for 95 % of parcels. Compare with the last readout.", "ParcelPal is often faster than SwiftShip. For which kind of customer would that matter more than reliability?"],
  shows: T`<p>The mean says nothing about how often something goes wrong. For promises and risks, look at the share beyond a threshold, or at a high percentile.</p>`
});

SVL.lab("u01-shapes", {
  title: "One data set, three pictures",
  lead: T`300 values, shown as a histogram, a box plot and an ECDF. Change the shape of the data and the settings of the histogram.`,
  controls: [O("shape", "Shape of the data", [["sym", "bell-shaped"], ["skew", "long tail to the right"], ["two", "two groups mixed"], ["out", "bell with a few outliers"]], "two"), R("bins", "Number of bins", 4, 60, 1, 8), R("bw", "Smoothness of the curve", 0.2, 3, 0.1, 1), B("again", "New sample", { again: true })],
  plots: [{ id: "hist", height: 200, title: "Histogram with smoothed curve" }, { id: "box", height: 90, title: "Box plot" }, { id: "ecdf", height: 200, title: "ECDF: share of values at or below x" }],
  stats: [["mean", "Mean"], ["med", "Median"], ["skew", "Skewness"]],
  on: { shape(L) { L.def.sim(L); } },
  sim(L) {
    const r = L.rng, sh = L.s.shape;
    L.data = S.range(300, i => (sh === "sym" ? r.norm(50, 10) : sh === "skew" ? 25 + r.gamma(2, 10) : sh === "two" ? (i % 2 ? r.norm(38, 5) : r.norm(64, 5)) : (i < 8 ? r.unif(95, 118) : r.norm(50, 9))));
  },
  draw(L) {
    const d = L.data, { bins, bw } = L.s, lo = 10, hi = 125, H = L.P.hist, h = S.hist(d, lo, hi, bins), grid = S.linspace(lo, hi, 200), k = S.kde(d, grid, S.silverman(d) * bw), sc = d.length * h.width;
    H.begin([lo, hi], [0, Math.max(...h.counts, ...k.map(v => v * sc)) * 1.1], { ylabel: "values per bin" });
    H.hist(h, { color: "blue", alpha: 0.55 }).line(grid, k.map(v => v * sc), { color: "orange" });
    H.legend([{ label: "histogram", color: "blue", kind: "rect" }, { label: "smoothed curve (kernel density estimate)", color: "orange" }]);
    const Bx = L.P.box; Bx.begin([lo, hi], [0, 1], { yaxis: false, grid: false }); Bx.boxh(0.5, d, { color: "blue", hh: 0.26 });
    const E = L.P.ecdf, s = S.sorted(d); E.begin([lo, hi], [0, 1], { yfmt: v => pct(v, 0), xlabel: "value" });
    E.step(s, s.map((_, i) => (i + 1) / s.length), { color: "blue" }).hline(0.5, { color: "ink2", label: "50 %: read off the median" });
    E.hover(q => { const sh = s.filter(v => v <= q.x).length / s.length; return { x: q.x, pts: [[q.x, sh, "blue"]], title: "value " + fmt(q.x, 1), rows: [["share at or below", pct(sh), "blue"]] }; });
    L.set("mean", fmt(S.mean(d), 1)); L.set("med", fmt(S.median(d), 1)); L.set("skew", fmt(S.skew(d), 2));
    L.say(L.s.shape === "two" ? (bins < 12 ? `With only ${bins} bins the histogram hides the two groups, and the box plot never shows them. The ECDF does: it has a flat stretch in the middle, where almost no values lie.` : "With enough bins the two groups are obvious in the histogram. The box plot still shows one unremarkable box.") : L.s.shape === "skew" ? "The long right tail pulls the mean above the median. In the ECDF the curve climbs steeply at first and then flattens." : L.s.shape === "out" ? "The box plot marks the far values as separate dots. In the histogram they are easy to overlook as a few very low bars." : "For bell-shaped data all three pictures agree, and mean and median are almost equal.");
  },
  read: T`<p>Top: bar height is the number of values in each bin. Middle: the box spans the middle half of the data, the dark line is the median, hollow dots are flagged as outliers. Bottom: at any value on the horizontal axis, the height of the staircase is the share of data at or below that value.</p>`,
  tryit: ["Choose “two groups mixed” and slide the number of bins from 4 to 40. When do the two groups appear?", "Make the curve very rough, then very smooth. Both extremes mislead. Why?", "For each shape, find the median by going across at 50 % in the ECDF and then down."],
  shows: T`<p>Histograms and smoothed curves have a tuning knob, and the wrong setting can hide or invent structure. Box plots hide humps altogether. The ECDF has no knob and hides nothing.</p>`
});

SVL.lab("u01-outliers", {
  title: "Outliers that hide themselves",
  lead: T`A vaccine fridge logs its temperature every five minutes (exercise 1.3). The log contains sensor glitches (readings like 85 °C or −40 °C) and one <b>real</b> event: a door left open, with the temperature climbing to about 9.5 °C. Two rules try to flag what is unusual.`,
  controls: [R("g", "Number of sensor glitches", 0, 120, 1, 25, { sim: true }), B("again", "New log", { again: true })],
  plots: [{ id: "full", height: 190, title: "The whole log" }, { id: "zoom", height: 230, title: "Zoomed in on the plausible range" }],
  stats: [["ms", "Mean ± 3 standard deviations"], ["mm", "Median ± 3.5 scaled MAD"], ["gc", "Glitches caught: classic / robust"], ["ex", "Door-open readings caught: classic / robust"]],
  sim(L) {
    const r = L.rng, n = 720, t = S.range(n, i => 5 + 0.6 * Math.sin(i * 2 * Math.PI / 288) + r.norm(0, 0.35)), kind = new Array(n).fill(0);
    for (let i = 0; i < 30; i++) { t[430 + i] += 4.5 * i / 29; if (i >= 12) kind[430 + i] = 2; }
    r.sample(S.range(n).filter(i => i < 420 || i > 470), L.s.g).forEach(i => { t[i] = r.choice([85, -40, 127]); kind[i] = 1; });
    L.data = { t, kind };
  },
  draw(L) {
    const { t, kind } = L.data, n = t.length, idx = S.range(n), m = S.mean(t), sd = S.sd(t), med = S.median(t), mad = S.mad(t);
    const c = [m - 3 * sd, m + 3 * sd], rb = [med - 3.5 * mad, med + 3.5 * mad], fc = v => v < c[0] || v > c[1], fr = v => v < rb[0] || v > rb[1];
    const F = L.P.full; F.begin([0, n], [-60, 140], { ylabel: "°C", xlabel: "reading number (one every 5 minutes)" });
    F.rect(0, c[0], n, c[1], { color: "blue", alpha: 0.13 }).rect(0, rb[0], n, rb[1], { color: "orange", alpha: 0.5 }).dots(idx, t, { color: "ink2", r: 1.8, ring: false });
    F.legend([{ label: "classic band: mean ± 3 standard deviations", color: "blue", kind: "area" }, { label: "robust band: median ± 3.5 scaled MAD", color: "orange", kind: "area" }]);
    const Z = L.P.zoom; Z.begin([0, n], [2, 12], { ylabel: "°C", xlabel: "reading number" });
    Z.hline(S.clamp(c[1], 2, 12), { color: "blue", dash: [6, 3], label: c[1] > 12 ? "classic limit is far above this chart (" + fmt(c[1], 0) + " °C)" : "classic upper limit" }).hline(rb[1], { color: "orange", dash: [6, 3], label: "robust upper limit" });
    Z.dots(idx, t, { color: idx.map(i => (kind[i] === 2 ? "orange" : "ink2")), r: idx.map(i => (kind[i] === 2 ? 3.5 : 2)), ring: false });
    Z.text(445, 10.4, "door left open", { align: "center", color: "ink", size: 11.5 });
    const gl = idx.filter(i => kind[i] === 1), ex = idx.filter(i => kind[i] === 2);
    L.set("ms", fmt(c[0], 1) + " to " + fmt(c[1], 1) + " °C"); L.set("mm", fmt(rb[0], 1) + " to " + fmt(rb[1], 1) + " °C");
    L.set("gc", gl.filter(i => fc(t[i])).length + " / " + gl.filter(i => fr(t[i])).length + " of " + gl.length); L.set("ex", ex.filter(i => fc(t[i])).length + " / " + ex.filter(i => fr(t[i])).length + " of " + ex.length);
    const missC = gl.filter(i => !fc(t[i])).length;
    L.say(gl.length === 0 ? "Without glitches both rules work: the classic band is narrow enough to catch the open door." : `The ${gl.length} glitches have pushed the standard deviation to ${fmt(sd, 1)} °C, so the classic band now spans ${fmt(c[0], 0)} to ${fmt(c[1], 0)} °C. It misses the open door completely` + (missC ? ` and even lets ${missC} of the glitches through` : "") + `. The robust band has not moved: median ${fmt(med, 2)} °C, limits ${fmt(rb[0], 1)} to ${fmt(rb[1], 1)} °C.`);
  },
  read: T`<p>Each dot is one reading. In the top chart the shaded bands are the ranges each rule considers normal; anything outside is flagged. The bottom chart zooms in to where the real fridge temperatures are; the orange dots are the door-open event.</p>`,
  tryit: ["Set the glitches to 0. Both rules catch the open door.", "Raise the glitches step by step. At what number does the classic rule lose the open door? At what number does it start missing glitches of 85 °C?", "Does the robust band ever move noticeably?"],
  shows: T`<p>Outliers inflate the very numbers the classic rule relies on. A rule based on the median and the MAD stays where the bulk of the data is. And the two kinds of “outlier” here need opposite treatment: glitches are deleted, the open door is reported.</p>`
});

SVL.lab("u01-anscombe", {
  title: "Anscombe's quartet", simulated: "constructed data",
  lead: T`Four data sets of eleven points each. The table lists their summary statistics. Look at the table first, then at the pictures.`,
  controls: [C("line", "Show the best-fitting straight line", true)],
  plots: [{ id: "p0", height: 200, title: "Set I" }, { id: "p1", height: 200, title: "Set II" }, { id: "p2", height: 200, title: "Set III" }, { id: "p3", height: 200, title: "Set IV" }],
  cols: 2,
  draw(L) {
    const A = SVL.data.anscombe, rows = [];
    for (let k = 0; k < 4; k++) {
      const x = A.x[k], y = A.y[k], P = L.P["p" + k], f = S.linreg(x, y);
      P.begin([2, 21], [2, 14], { xlabel: "x", ylabel: "y" });
      if (L.s.line) P.line([2, 21], [f.predict(2), f.predict(21)], { color: "orange" });
      P.dots(x, y, { color: "blue", r: 5 });
      P.hover(q => { let b = 0, bd = 1e9; x.forEach((v, i) => { const d = Math.hypot(P.X(v) - q.px, P.Y(y[i]) - q.py); if (d < bd) { bd = d; b = i; } }); return bd < 30 ? { pts: [[x[b], y[b], "blue"]], title: "point " + (b + 1), rows: [["x", fmt(x[b], 0)], ["y", fmt(y[b], 2)]] } : null; });
      rows.push([["I", "II", "III", "IV"][k], fmt(S.mean(x), 2), fmt(S.mean(y), 2), fmt(S.sd(x), 2), fmt(S.sd(y), 2), fmt(f.r, 3), "y = " + fmt(f.b0, 2) + " + " + fmt(f.b1, 3) + " x"]);
    }
    if (!L.extra.firstChild) { const el = SVL.el; L.extra.append(el("div", { class: "scroll-x" }, el("table", { class: "mini-table" }, [el("thead", null, el("tr", null, ["Set", "Mean of x", "Mean of y", "SD of x", "SD of y", "Correlation", "Best line"].map(h => el("th", { text: h })))), el("tbody", null, rows.map(r => el("tr", null, r.map(c => el("td", { text: c })))))]))); }
    L.say("By the numbers the four sets are indistinguishable. Set I is a noisy straight line, the case the summaries are made for. Set II is a perfect curve. Set III is a perfect line with one faulty point. In set IV there is no relationship at all, only one point far to the right that creates the whole pattern.");
  },
  read: T`<p>Each panel is a scatter plot: one dot per data pair, x along the bottom, y up the side. The orange line is the straight line that fits the dots best (week 9).</p>`,
  tryit: ["Hide the line and describe each panel in one sentence.", "In set III, which single point would you check first? In set IV?"],
  shows: T`<p>Identical summaries, four different stories. A summary statistic answers the question it was built for and is blind to everything else. The plot is how you find out whether that question was the right one.</p>`
});
})();
