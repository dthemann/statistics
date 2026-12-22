/* Reference page: how to read formulas */
(function () {
"use strict";
const S = SVLStats, { R, C, B, O, fmt, pct } = SVL, T = String.raw;

SVL.page("notation", {
  title: "How to read formulas", eyebrow: "Start here if formulas put you off",
  lead: "A formula is a sentence written in shorthand. With about a dozen symbols you can read nearly every formula in this course aloud. This page explains them once; every unit then takes its own formulas apart in the same way.",
  html: T`
<h2>A formula is a sentence</h2>
<aside class="plain"><p>“Add up all the values and divide by how many there are.” That is a perfectly good definition of the average. A formula says the same thing with symbols, because symbols are shorter and leave no room for misunderstanding. Reading a formula means turning it back into the sentence.</p></aside>
<p>Here is that sentence as a formula. Point at a coloured part, or at a line of the explanation, to see what belongs to what.</p>
<div data-formula="not-mean"></div>
<p>The big Σ is the only symbol here that is not everyday arithmetic. It is an instruction: “add up”. The lab shows what it does, one step at a time.</p>
<div data-lab="not-sigma"></div>

<h2>Latin letters for what you measured, Greek letters for the truth</h2>
<aside class="plain"><p>Statistics constantly talks about two things at once: the handful of cases you actually measured (the <b>sample</b>), and the much larger group you want to learn about (the <b>population</b>). To keep them apart, each quantity gets two names. What you computed from your data gets an ordinary Latin letter. The true value in the whole population, which you can never see directly, gets a Greek letter.</p></aside>
<div class="table-wrap"><table class="table">
<thead><tr><th>Quantity</th><th>In your sample (known)</th><th>In the population (unknown)</th><th>Say</th></tr></thead>
<tbody>
<tr><td>Average</td><td>\(\bar{x}\)</td><td>\(\mu\)</td><td>“x bar” and “mu”</td></tr>
<tr><td>Standard deviation (typical spread)</td><td>\(s\)</td><td>\(\sigma\)</td><td>“s” and “sigma”</td></tr>
<tr><td>Share of yes answers</td><td>\(\hat{p}\)</td><td>\(p\) or \(\pi\)</td><td>“p hat” and “p”</td></tr>
<tr><td>Correlation</td><td>\(r\)</td><td>\(\rho\)</td><td>“r” and “rho”</td></tr>
<tr><td>Slope of a regression line</td><td>\(b\) or \(\hat{\beta}\)</td><td>\(\beta\)</td><td>“b”, “beta hat” and “beta”</td></tr>
</tbody></table></div>
<p>A number that describes a population, such as \(\mu\), is called a [[parameter]]. A number computed from a sample, such as \(\bar{x}\), is called a [[statistic]]. Almost all of statistics is about using the second to say something careful about the first.</p>

<h2>Decorations on letters</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>You see</th><th>It means</th><th>Example</th></tr></thead>
<tbody>
<tr><td>A bar on top: \(\bar{x}\)</td><td>“the average of”</td><td>\(\bar{x}\): the average of the x values. \(\bar{d}\): the average of the differences.</td></tr>
<tr><td>A hat on top: \(\hat{p}\)</td><td>“estimated from the data”</td><td>\(\hat{p} = 0.31\): our best guess for the true share \(p\) is 31 %.</td></tr>
<tr><td>A small letter below ([[subscript]]): \(x_i\)</td><td>“which one”</td><td>\(x_3\) is the third value. \(x_i\) is “any one of them”, used when a rule applies to each. \(\bar{x}_1\) and \(\bar{x}_2\) are the averages of group 1 and group 2.</td></tr>
<tr><td>A small 0 below: \(\mu_0\), \(H_0\)</td><td>“the reference” or “the starting assumption”</td><td>\(\mu_0 = 500\): the value a claim is tested against.</td></tr>
<tr><td>A small number above: \(x^2\)</td><td>“multiplied by itself”</td><td>\(3^2 = 9\). \(\sigma^2\) is the variance, the standard deviation squared.</td></tr>
<tr><td>Vertical bars: \(|x|\)</td><td>“the size of, ignoring the sign”</td><td>\(|-3| = 3\). Used when only the distance matters, not the direction.</td></tr>
</tbody></table></div>

<h2>Operations that look harder than they are</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Symbol</th><th>Say</th><th>What it does</th></tr></thead>
<tbody>
<tr><td>\(\sum\)</td><td>“sum of”</td><td>Add up everything that follows.</td></tr>
<tr><td>\(\sqrt{x}\)</td><td>“square root of x”</td><td>The number that, multiplied by itself, gives x. \(\sqrt{25} = 5\). It undoes squaring, and it is why averages get more precise only slowly: to halve the error you need four times the data.</td></tr>
<tr><td>\(\ln x\), \(\log x\)</td><td>“logarithm of x”</td><td>Turns multiplying into adding (see the lab below). Used whenever effects act as percentages rather than fixed amounts.</td></tr>
<tr><td>\(e^{x}\), \(\exp(x)\)</td><td>“e to the x”</td><td>The opposite of \(\ln\). The number \(e \approx 2.718\) is the natural base for growth and decay.</td></tr>
<tr><td>\(\approx\)</td><td>“is approximately”</td><td>Close enough for the purpose.</td></tr>
<tr><td>\(\propto\)</td><td>“is proportional to”</td><td>Doubles when the other side doubles; the exact scaling factor is left out.</td></tr>
<tr><td>\(\pm\)</td><td>“plus or minus”</td><td>A range around a value: \(50 \pm 3\) means from 47 to 53.</td></tr>
<tr><td>\(\le\), \(\ge\)</td><td>“at most”, “at least”</td><td>\(p \le 0.05\): p is 0.05 or smaller.</td></tr>
</tbody></table></div>
<div data-lab="not-log"></div>

<h2>The language of chance</h2>
<aside class="plain"><p>A probability is a number between 0 (never) and 1 (always). It is easiest to think of it as a share: “in what fraction of many, many repetitions would this happen?” A probability of 0.2 means 20 out of 100.</p></aside>
<div class="table-wrap"><table class="table">
<thead><tr><th>You see</th><th>Say</th><th>It means</th></tr></thead>
<tbody>
<tr><td>\(P(A)\)</td><td>“the probability of A”</td><td>How often A happens in the long run, as a share.</td></tr>
<tr><td>\(P(A \mid B)\)</td><td>“the probability of A given B”</td><td>Look only at the cases where B is true. Among those, what share also has A? The vertical bar always reads “given”.</td></tr>
<tr><td>\(P(A \cap B)\)</td><td>“A and B”</td><td>Both happen.</td></tr>
<tr><td>\(P(A \cup B)\)</td><td>“A or B”</td><td>At least one of the two happens.</td></tr>
<tr><td>\(\mathbb{E}[X]\)</td><td>“the expected value of X”</td><td>The long-run average of a quantity that varies by chance.</td></tr>
<tr><td>\(\operatorname{Var}(X)\)</td><td>“the variance of X”</td><td>The long-run average squared distance from the expected value: a measure of how much X jumps around.</td></tr>
<tr><td>\(X \sim \ldots\)</td><td>“X is distributed as …”</td><td>Names the pattern that the values of X follow.</td></tr>
</tbody></table></div>
<p>A capital letter such as \(X\) stands for a quantity before it has been measured, when it is still uncertain: “the weight of the next bottle”. Statisticians call this a [[random variable]]. A small \(x\) is a value that has actually been observed: “498.2 ml”.</p>
<div data-formula="not-normal"></div>

<h2>Practice: read one full formula</h2>
<p>The formula for the sample variance looks dense, but it is only five everyday steps in a row. Read it from the inside out: start at the innermost bracket and work outwards.</p>
<div data-formula="not-var"></div>

<h2>The Greek letters used in this course</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Letter</th><th>Name</th><th>Usually stands for</th></tr></thead>
<tbody>
<tr><td>\(\alpha\)</td><td>alpha</td><td>The false-alarm rate you accept in a test (week 6); also the smoothing weight of a forecast (week 13)</td></tr>
<tr><td>\(\beta\)</td><td>beta</td><td>A regression coefficient (weeks 9 to 11); also the miss rate of a test (week 6)</td></tr>
<tr><td>\(\delta\), \(\Delta\)</td><td>delta</td><td>A difference or a change</td></tr>
<tr><td>\(\varepsilon\)</td><td>epsilon</td><td>The random error or noise in a model</td></tr>
<tr><td>\(\theta\)</td><td>theta</td><td>A generic unknown quantity; also the average length of one wait (week 3)</td></tr>
<tr><td>\(\lambda\)</td><td>lambda</td><td>A rate: events per unit of time (week 3); also the strength of a penalty (week 10), the weight of a group (week 16) and the variance of a component (week 17)</td></tr>
<tr><td>\(\mu\)</td><td>mu</td><td>A true average</td></tr>
<tr><td>\(\pi\)</td><td>pi</td><td>The number 3.14159…, or a true proportion</td></tr>
<tr><td>\(\rho\)</td><td>rho</td><td>A true correlation</td></tr>
<tr><td>\(\sigma\)</td><td>sigma</td><td>A true standard deviation; \(\sigma^2\) is the variance</td></tr>
<tr><td>\(\Sigma\)</td><td>capital sigma</td><td>“Add up”</td></tr>
<tr><td>\(\tau\)</td><td>tau</td><td>The spread between groups or studies (weeks 16 and 19); also a time horizon (week 14)</td></tr>
<tr><td>\(\chi^2\)</td><td>chi-square (“kai square”)</td><td>A test statistic for counts (week 7)</td></tr>
</tbody></table></div>
<aside class="key"><p>When a formula looks impenetrable, do three things. Find the equals sign: left of it is what is being defined, right of it is the recipe. Name every letter. Then read the recipe from the inside out. Every formula card in this course does exactly this for you.</p></aside>
`,
  terms: [
    ["parameter", "A number that describes a whole population, such as its true average. It is usually unknown and written with a Greek letter."],
    ["statistic", "A number computed from a sample, such as the sample average. It is known, but it varies from sample to sample."],
    ["subscript", T`A small letter or number written below a symbol to say which one is meant: \(x_3\) is the third value, \(\bar{x}_1\) the average of group 1.`],
    ["random variable", "A quantity whose value depends on chance, such as the result of the next measurement. Written with a capital letter until it has been observed."],
    ["logarithm", T`The opposite of raising to a power. \(\ln x\) answers “to which power must e be raised to give x?”. Logarithms turn multiplication into addition, which is why they tame data that grow by percentages.`]
  ]
});

SVL.formula("not-mean", {
  title: "The average, written as a formula",
  tex: T`\p{xbar}{\bar{x}} \;\p{eq}{=}\; \p{frac}{\frac{1}{n}} \; \p{sum}{\sum_{i=1}^{n}} \p{xi}{x_i}`,
  say: "x bar equals one over n times the sum, for i from 1 to n, of x i. In everyday words: add up all the values and divide by how many there are.",
  parts: [
    ["xbar", T`\bar{x}`, "the average", "The thing being defined. The bar on top means “average of the x values”."],
    ["eq", "=", "equals", "Everything to the right is the recipe for what stands on the left."],
    ["frac", T`\frac{1}{n}`, "divide by n", "n is the number of values. Multiplying by “one over n” is the same as dividing by n."],
    ["sum", T`\sum_{i=1}^{n}`, "add up, from the first to the last", "Σ means “add up”. The line below says where to start (i = 1, the first value), the letter on top where to stop (n, the last one). The letter i is just a counter that runs 1, 2, 3, …"],
    ["xi", "x_i", "the i-th value", "One of your measurements. When the counter i is 1 this is the first value, when i is 2 the second, and so on."]
  ],
  example: T`<p>Five delivery times in days: 4, 7, 5, 9, 5. So \(n = 5\).</p><p>The sum: \(4 + 7 + 5 + 9 + 5 = 30\). Divide by 5: \(\bar{x} = 30 / 5 = 6\) days.</p>`
});
SVL.formula("not-normal", {
  title: "“X follows a normal distribution”",
  tex: T`\p{X}{X} \;\p{sim}{\sim}\; \p{N}{\mathcal{N}}\big(\p{mu}{\mu},\, \p{s2}{\sigma^2}\big)`,
  say: "X is distributed as a normal distribution with mean mu and variance sigma squared.",
  parts: [
    ["X", "X", "the uncertain quantity", "For example the fill volume of the next bottle. A capital letter, because its value is not known yet."],
    ["sim", T`\sim`, "“is distributed as”", "The wavy line does not mean “roughly equal” here. It says: the values of X follow the pattern named on the right."],
    ["N", T`\mathcal{N}`, "the normal distribution", "The bell curve: most values near the middle, fewer and fewer further out, the same on both sides."],
    ["mu", T`\mu`, "the mean", "Where the centre of the bell sits."],
    ["s2", T`\sigma^2`, "the variance", "How wide the bell is. By tradition the variance is written here, so the standard deviation is its square root σ."]
  ],
  example: T`<p>\(X \sim \mathcal{N}(500,\, 4^2)\) for a filling machine: bottles contain 500 ml on average, with a standard deviation of 4 ml. About two thirds of all bottles then lie between 496 and 504 ml (one standard deviation either side), and about 95 % between 492 and 508 ml (two standard deviations).</p>`
});
SVL.formula("not-var", {
  title: "The sample variance, read from the inside out",
  tex: T`\p{s2}{s^2} \;=\; \p{div}{\frac{1}{n-1}} \; \p{sum}{\sum_{i=1}^{n}} \p{sq}{\big(}\p{dev}{x_i - \bar{x}}\p{sq}{\big)^{2}}`,
  say: "s squared equals one over n minus one, times the sum of the squared distances of each value from the average.",
  parts: [
    ["dev", T`x_i - \bar{x}`, "step 1: distance from the average", "For each value, how far is it above (positive) or below (negative) the average? This is called a deviation."],
    ["sq", T`(\;\cdot\;)^2`, "step 2: square it", "Multiply each distance by itself. This removes the minus signs, so distances below the average do not cancel those above, and it makes large distances count more."],
    ["sum", T`\sum_{i=1}^{n}`, "step 3: add them all up", "One squared distance per value, from the first to the n-th."],
    ["div", T`\frac{1}{n-1}`, "step 4: divide by n minus 1", "Roughly “take the average of the squared distances”. Dividing by n − 1 instead of n corrects a small bias: the distances are measured from the sample's own average, which sits a little closer to the values than the true average would (week 5 shows this)."],
    ["s2", "s^2", "the result: the variance", "The typical squared distance from the average. Its unit is squared (days², ml²), which is awkward. So as a last step, take the square root to get the standard deviation s, in the original unit."]
  ],
  example: T`<p>Values: 2, 4, 4, 5, 10. Their average is \(\bar{x} = 25/5 = 5\).</p>
<p>Step 1, distances from 5: −3, −1, −1, 0, 5. Step 2, squared: 9, 1, 1, 0, 25. Step 3, their sum: 36. Step 4, divide by \(n - 1 = 4\): \(s^2 = 9\).</p>
<p>Last step: \(s = \sqrt{9} = 3\). A typical value lies about 3 away from the average.</p>`
});

SVL.lab("not-sigma", {
  title: "What Σ does, one step at a time", simulated: false,
  lead: T`Five delivery times in days. Slide the upper limit of the sum from 0 to 5 and watch the total grow.`,
  controls: [R("k", "Add up the first … values", 0, 5, 1, 3), B("new", "Other numbers")],
  plots: [{ id: "main", height: 250, label: "Bar chart of five values; the bars included in the sum are highlighted" }],
  stats: [["sum", "Sum so far"], ["mean", "Average of all five"]],
  init(L) { L.x = [4, 7, 5, 9, 5]; },
  actions: { new(L) { L.x = S.range(5, () => 2 + L.rng.int(9)); } },
  draw(L) {
    const x = L.x, k = L.s.k, P = L.P.main, tot = S.sum(x.slice(0, k)), mean = S.mean(x);
    P.begin([0.4, 5.6], [0, 12], { xticks: [1, 2, 3, 4, 5], xnames: ["x₁", "x₂", "x₃", "x₄", "x₅"], ylabel: "days", xlabel: "the counter i runs along this axis" });
    P.bars([1, 2, 3, 4, 5], x, { w: 1, maxw: 46, color: x.map((_, i) => (i < k ? "blue" : "mute")) });
    x.forEach((v, i) => P.text(i + 1, v, String(v), { align: "center", dy: -7, color: "ink", weight: i < k ? 600 : 400 }));
    if (k === 5) P.hline(mean, { label: "average x̄ = " + fmt(mean, 1), color: "ink" });
    P.legend([{ label: "included in the sum", color: "blue", kind: "rect" }, { label: "not yet added", color: "mute", kind: "rect" }]);
    L.set("sum", k ? fmt(tot, 0) : "0"); L.set("mean", fmt(mean, 1) + " days");
    const terms = x.slice(0, k).join(" + ");
    L.say(k === 0 ? T`Nothing has been added yet: the sum is 0.` : T`\(\displaystyle\sum_{i=1}^{${k}} x_i = ${terms}${k > 1 ? " = " + tot : ""}\)` + (k === 5 ? T`. All five values are in. Divide by \(n = 5\): \(\bar{x} = ${tot}/5 = ${fmt(mean, 1)}\). The dashed line is this average: cut the tall bars down to it and the pieces exactly fill up the short ones.` : `. The number on top of the Σ is ${k}, so the adding stops after the ${["first", "second", "third", "fourth"][k - 1]} value.`));
  },
  read: T`<p>One bar per value. The counter \(i\) walks along the bottom from 1 to 5. Blue bars are already in the sum.</p>`,
  tryit: ["Slide from 0 to 5 and say each sum aloud: “the sum for i from 1 to 3 of x i”.", "Press “Other numbers” and predict the average before you slide to 5."],
  shows: T`<p>Σ is a loop: start the counter at the bottom value, add the term, raise the counter by one, stop after the top value. Nothing more.</p>`
});

SVL.lab("not-log", {
  title: "Logarithms turn multiplying into adding", simulated: false,
  lead: T`The same two numbers on two rulers: an ordinary one and a logarithmic one. The second number is always the first one multiplied by a factor you choose.`,
  controls: [R("lx", "First number", 0, 2, 0.02, 0.7, { fmt: v => fmt(Math.pow(10, v), Math.pow(10, v) < 10 ? 1 : 0) }), O("f", "Multiply it by", [[2, "× 2"], [5, "× 5"], [10, "× 10"]], 2, { seg: true })],
  plots: [{ id: "lin", height: 110, title: "Ordinary ruler: equal steps add the same amount" }, { id: "log", height: 110, title: "Logarithmic ruler: equal steps multiply by the same factor" }],
  stats: [["a", "ln of the first number"], ["b", "ln of the second number"], ["d", "Difference of the two logs"]],
  draw(L) {
    const a = Math.pow(10, L.s.lx), f = L.s.f, b = a * f;
    for (const [P, lg] of [[L.P.lin, false], [L.P.log, true]]) {
      P.begin(lg ? [1, 1000] : [0, 1000], [0, 1], { yaxis: false, grid: false, xlog: lg, xgrid: true, xticks: lg ? [1, 10, 100, 1000] : null });
      P.seg(a, 0.5, b, 0.5, { color: "orange", width: 4 }).dots([a, b], [0.5, 0.5], { color: ["blue", "orange"], r: 7, shape: ["circle", "square"] });
      P.text(a, 0.5, fmt(a, a < 10 ? 1 : 0), { dy: -14, align: "center", color: "ink" }).text(b, 0.5, fmt(b, b < 10 ? 1 : 0), { dy: -14, align: "center", color: "ink" });
    }
    L.set("a", fmt(Math.log(a), 3)); L.set("b", fmt(Math.log(b), 3)); L.set("d", fmt(Math.log(b) - Math.log(a), 3) + " = ln " + f);
    L.say(T`On the ordinary ruler the gap between the two numbers is ${fmt(b - a, b - a < 10 ? 1 : 0)} and changes whenever you move the first number. On the logarithmic ruler the gap is always the same length, because \(\ln(${f} \cdot x) = \ln ${f} + \ln x\): multiplying by ${f} always adds ${fmt(Math.log(f), 3)}.`);
  },
  read: T`<p>Blue dot: the first number. Orange square: the first number times the factor. The orange line is the gap between them.</p>`,
  tryit: ["Move the first number from 2 to 200 with “× 2”. Watch the orange gap on both rulers.", "Compare “× 2” and “× 10” on the logarithmic ruler. How many “× 2” steps make roughly one “× 10” step?"],
  shows: T`<p>Incomes, prices, sales and many biological measurements change by percentages, not by fixed amounts. On a logarithmic scale such changes become equal steps, which is why later units so often take the log before fitting a straight line.</p>`
});
})();
