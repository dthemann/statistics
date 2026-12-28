/* Unit 2 — Probability foundations (notebook 02_probability_foundations.ipynb) */
(function () {
"use strict";
const S = SVLStats, { R, C, B, O, fmt, pct } = SVL, T = String.raw;

SVL.unit({
  n: 2, part: 1, title: "Probability", short: "Probability", nb: "02_probability_foundations",
  ask: "How do you reason soundly about things that may or may not happen?",
  time: [55, 180, 300],
  goals: [
    "say what a probability means and use the three basic rules: “not”, “or”, “and”",
    "work out a conditional probability and explain why P(A given B) is not P(B given A)",
    "use Bayes' theorem with natural frequencies, and never forget the base rate",
    "compute an expected value and explain why averages of many cases are so stable",
    "answer a hard probability question by simulation"
  ],
  html: T`
<h2>The idea: probability is a share</h2>
<aside class="plain"><p>A probability is a number between 0 and 1 that says how often something happens. The easiest way to think about it: imagine the same situation repeated a great many times and ask what share of those repetitions shows the outcome. “The probability of rain is 0.3” means: on 30 of 100 days like this one, it rains.</p></aside>
<p>Because a probability is a share, you can almost always replace it by a picture of areas or a count of cases. This unit does that throughout. It is also why this page writes probabilities both ways: 0.3 and 30 % mean the same thing.</p>
<p>Every p-value, confidence interval and forecast later in the course is “just” a probability statement. So the handful of rules in this unit are used on every later page.</p>

<h2>Three rules that do most of the work</h2>
<div class="table-wrap"><table class="table">
<thead><tr><th>Rule</th><th>In symbols</th><th>In plain words</th><th>Example</th></tr></thead>
<tbody>
<tr><td><b>Not</b> (complement)</td><td>\(P(\text{not } A) = 1 - P(A)\)</td><td>Something either happens or it does not; the two shares add up to 1.</td><td>A power supply survives the year with probability 0.95, so it fails with probability 0.05.</td></tr>
<tr><td><b>Or</b> (addition)</td><td>\(P(A \cup B) = P(A) + P(B) - P(A \cap B)\)</td><td>Add the two shares, then subtract the overlap, which you counted twice.</td><td>30 % of customers bought product A, 20 % product B, 5 % both. Then 30 + 20 − 5 = 45 % bought at least one.</td></tr>
<tr><td><b>And</b> (multiplication)</td><td>\(P(A \cap B) = P(A) \cdot P(B \mid A)\)</td><td>The share of cases with A, times the share of <i>those</i> that also have B.</td><td>Two independent power supplies both fail with probability 0.05 × 0.05 = 0.0025. So at least one works with probability 0.9975.</td></tr>
</tbody></table></div>
<p>The last example uses a shortcut that deserves its own name. Two events are [[independent]] if knowing that one happened tells you nothing about the other. Only then may you simply multiply their probabilities. Independence is a strong assumption: two power supplies fed from the same faulty socket are not independent.</p>

<h2>“Given that”: shrinking the universe</h2>
<aside class="plain"><p>A [[conditional probability]] answers a question of the form “among those who …, what share …?”. Among the e-mails that contain the word “free”, what share is spam? You throw away every case that does not meet the condition and look only at what is left. The universe shrinks; the share is taken within the smaller universe.</p></aside>
<div data-lab="u02-mosaic"></div>
<div data-formula="u02-cond"></div>
<aside class="trap"><p>\(P(A \mid B)\) and \(P(B \mid A)\) are different numbers. “Most spam mails do not contain the word free” (70 %) and “most mails containing free are spam” (91 %) are both true at the same time. Confusing the two directions in court is known as the prosecutor's fallacy: “if he were innocent, this evidence would be very unlikely” does not mean “given this evidence, he is very unlikely to be innocent”.</p></aside>

<h2>Reasoning backwards: Bayes' theorem and the base rate</h2>
<aside class="plain"><p>Often you know how a test behaves when the condition is present (“the alarm catches 98 % of frauds”) but what you need is the opposite direction: “the alarm went off; how likely is this really fraud?” To turn the question round you need one more ingredient that is easy to forget: how common the condition is in the first place. That is the [[base rate]].</p></aside>
<div data-predict="u02-p1"></div>
<div data-lab="u02-bayes"></div>
<div data-formula="u02-bayes"></div>
<aside class="key"><p>Do not juggle percentages in your head. Take a concrete crowd, say 2,000 cases, and count: how many have the condition, how many of those are flagged, how many of the others are flagged by mistake. This is called thinking in [[natural frequencies]], and it makes Bayes' theorem almost impossible to get wrong.</p></aside>

<h2>Expected value: the long-run average</h2>
<aside class="plain"><p>A retailer sells an extended warranty for €89. Most laptops never need a repair, a few need a small one, very few are a total loss. For a single contract the retailer cannot know what will happen. But over thousands of contracts the average cost per contract settles down to a predictable number. That number is the [[expected value]].</p></aside>
<div data-formula="u02-ev"></div>
<div data-lab="u02-warranty"></div>
<div data-formula="u02-sqrtn"></div>
<p>This square-root law is the reason insurance works, the reason diversified portfolios are safer, and the reason a sample average is more trustworthy than a single measurement. You will meet it again in week 4 under the name [[standard error]].</p>

<h2>When the maths gets hard: simulate</h2>
<aside class="plain"><p>Some probability questions are awkward to solve with formulas but easy to act out. Let the computer play the situation thousands of times and count how often the outcome occurs. The share is an estimate of the probability. This is called [[Monte Carlo simulation]], after the casino.</p></aside>
<div data-lab="u02-birthday"></div>
<div data-lab="u02-monty"></div>
`,
  work: T`<p><b>Finding patients with a rare disease.</b> An algorithm scans records to find undiagnosed patients with a disease that affects 1 in 200 of the screened population (a base rate of 0.5 %). It detects 90 % of true cases and wrongly flags 2 % of people without the disease.</p>
<ul>
<li>Take 10,000 people. 50 have the disease, and 45 of them are flagged. Of the 9,950 without it, 199 are flagged by mistake.</li>
<li>So 244 people are flagged, and only 45 of them, about 18 %, actually have the disease. Bayes' theorem gives the same number: \(0.9 \times 0.005 / (0.9 \times 0.005 + 0.02 \times 0.995) = 0.18\).</li>
<li>A “90 % accurate” algorithm is therefore wrong for four out of five flagged patients. That does not make it useless: it has raised the share from 0.5 % to 18 %, a good basis for a confirmatory test. But the follow-up workload, and the message to physicians, must be planned with the 18 % in mind.</li>
</ul>
<p>Try these numbers in the icon lab above. Then see what halving the false-alarm rate does, compared with raising the detection rate to 99 %.</p>`,
  quiz: [
    { q: "A test for a disease detects 99 % of the sick and wrongly flags 1 % of the healthy. One person in 1,000 has the disease. Someone tests positive. How likely is it that they are sick?", options: ["About 99 %", "About 50 %", "About 9 %", "About 1 %"], answer: 2, why: "Of 100,000 people, 100 are sick and 99 of them test positive. Of the 99,900 healthy people, 999 test positive by mistake. So 99 of 1,098 positives are truly sick: about 9 %. The low base rate swamps the good test." },
    { q: "You flip a fair coin and get heads five times in a row. What is the probability of heads on the sixth flip?", options: ["Less than 50 %, tails is due.", "Exactly 50 %.", "More than 50 %, the coin is on a streak.", "It cannot be known."], answer: 1, why: "The flips are independent: the coin has no memory. Five heads in a row do not change what the next flip does. Believing that tails is “due” is called the gambler's fallacy." },
    { q: T`Which statement describes \(P(\text{spam} \mid \text{contains “free”})\)?`, options: ["Among all mails, the share that is spam and contains “free”.", "Among spam mails, the share that contains “free”.", "Among mails containing “free”, the share that is spam.", "The share of mails that are spam."], answer: 2, why: "Read the bar as “given” or “among”. What stands to its right defines the group you look at; what stands to its left is the property whose share you want." },
    { q: "A game costs €10 to play. With probability 0.1 you win €50, otherwise nothing. What is the expected profit per game?", options: ["+€40", "+€5", "−€5", "−€10"], answer: 2, why: "Expected winnings: 0.1 × 50 + 0.9 × 0 = €5. Minus the €10 stake gives −€5 per game on average. A single game ends at +€40 or −€10; the −€5 only shows up as the average over many games." },
    { q: "An insurer has 100 similar contracts; the average result per contract varies from year to year with a standard deviation of €9. It grows to 10,000 contracts. What happens to that standard deviation?", options: ["It stays €9.", "It falls to about €0.90.", "It falls to about €0.09.", "It rises to €90."], answer: 1, why: "The standard deviation of an average shrinks with the square root of the number of cases. A hundred times more contracts means a ten times smaller standard deviation." }
  ],
  traps: [
    "Confusing P(A given B) with P(B given A): the prosecutor's fallacy.",
    "Ignoring the base rate when judging a positive test or an alarm.",
    "Multiplying probabilities of events that are not independent.",
    "The gambler's fallacy: believing that chance has a memory and “evens things out”.",
    "Reading an expected value as the outcome to expect in a single case."
  ],
  terms: [
    ["probability", "A number between 0 and 1 that says how often something happens in the long run, as a share of all cases. 0 means never, 1 means always."],
    ["independent", "Two events are independent if knowing that one occurred does not change the probability of the other. Only then is the probability of both simply the product of the two."],
    ["conditional probability", T`The probability of A among only those cases where B is true, written \(P(A \mid B)\) and read “the probability of A given B”.`],
    ["base rate", "How common something is in the group you are looking at, before any test or evidence is considered. Also called prevalence or prior probability."],
    ["Bayes' theorem", "The rule for turning a conditional probability round: from “how likely is this evidence if the hypothesis is true” to “how likely is the hypothesis given this evidence”. It needs the base rate."],
    ["natural frequencies", "Thinking in counts of a concrete crowd (“of 1,000 people, 2 have it”) instead of percentages. It makes conditional probabilities far easier to get right."],
    ["sensitivity", "The share of true cases that a test or alarm detects. Its counterpart, specificity, is the share of non-cases that are correctly left alone."],
    ["expected value", T`The long-run average of an uncertain quantity: every possible value weighted by its probability and added up. Written \(\mathbb{E}[X]\).`],
    ["Monte Carlo simulation", "Estimating a probability or an average by letting a computer act out the random situation many times and counting the results."]
  ],
  nbnote: "Sections 1 to 9 cover the same ground with Venn diagrams, icon arrays, the birthday and Monty Hall puzzles and a Monte Carlo estimate of π.",
  exercises: [
    ["2.1", "Bayes' theorem", "Build a tiny spam filter", "E-mail security"],
    ["2.2", "Probability rules", "How reliable is the server rack?", "Reliability engineering"],
    ["2.3", "Base rates", "Why does the fraud team drown in false alarms?", "Banking"],
    ["2.4", "Expectation and variance", "Pricing an extended warranty", "Retail / insurance"],
    ["2.5", "Monte Carlo", "Will the project meet its deadline?", "Project risk management"]
  ]
});

SVL.predict("u02-p1", { q: "A bank's fraud model catches 98 % of fraudulent card payments and raises a false alarm on only 1 % of honest ones. Two payments in 1,000 are fraudulent. The alarm goes off. How likely is it that this payment is really fraud?", options: ["About 98 %", "About 80 %", "About 50 %", "About 16 %"], answer: 3, why: "Of 100,000 payments, 200 are fraud and 196 of them trigger the alarm. But 1 % of the 99,800 honest payments, 998, trigger it too. So only 196 of 1,194 alarms are real: 16 %. The lab below shows this as a picture." });

SVL.formula("u02-cond", {
  title: "Conditional probability",
  tex: T`\p{pab}{P(A \mid B)} \;=\; \frac{\p{both}{P(A \cap B)}}{\p{pb}{P(B)}}`,
  say: "the probability of A given B equals the probability of A and B together, divided by the probability of B.",
  parts: [
    ["pab", T`P(A \mid B)`, "probability of A given B", "Among the cases where B is true, the share that also has A."],
    ["both", T`P(A \cap B)`, "probability of A and B", "The share of <i>all</i> cases in which both are true. The symbol ∩ reads “and”."],
    ["pb", "P(B)", "probability of B", "The share of all cases in which B is true. Dividing by it is the “shrinking of the universe”: B becomes the new 100 %."]
  ],
  example: T`<p>40 % of mails are spam. 30 % of spam mails contain the word “free”, but only 2 % of the other mails do.</p>
<p>Spam <i>and</i> “free”: \(0.40 \times 0.30 = 0.12\). Not spam and “free”: \(0.60 \times 0.02 = 0.012\). So \(P(\text{free}) = 0.12 + 0.012 = 0.132\).</p>
<p>\(P(\text{spam} \mid \text{free}) = 0.12 / 0.132 = 0.91\). Nine out of ten mails with “free” in them are spam.</p>`
});
SVL.formula("u02-bayes", {
  title: "Bayes' theorem",
  tex: T`\p{post}{P(H \mid E)} \;=\; \frac{\p{like}{P(E \mid H)} \cdot \p{prior}{P(H)}}{\p{ev}{P(E)}}`,
  say: "the probability of the hypothesis given the evidence equals the probability of the evidence given the hypothesis, times the base rate of the hypothesis, divided by the overall probability of the evidence.",
  parts: [
    ["post", T`P(H \mid E)`, "what you want to know", "How likely the hypothesis H (“this payment is fraud”) is, now that you have seen the evidence E (“the alarm went off”)."],
    ["like", T`P(E \mid H)`, "how the evidence behaves if H is true", "The detection rate: the share of real frauds that set off the alarm. This is usually the number a vendor quotes."],
    ["prior", "P(H)", "the base rate", "How common H is before any evidence. For rare things this small number drags the whole result down."],
    ["ev", "P(E)", "how often the evidence occurs at all", T`All alarms, true and false together: \(P(E \mid H)\,P(H) + P(E \mid \text{not } H)\,P(\text{not } H)\).`]
  ],
  example: T`<p>Fraud alarm (exercise 2.3): base rate \(P(H) = 0.002\), detection rate \(P(E \mid H) = 0.98\), false-alarm rate \(P(E \mid \text{not } H) = 0.01\).</p>
<p>All alarms: \(0.98 \times 0.002 + 0.01 \times 0.998 = 0.00196 + 0.00998 = 0.01194\).</p>
<p>\(P(\text{fraud} \mid \text{alarm}) = 0.00196 / 0.01194 = 0.164\). Only one alarm in six is a real fraud. Of a million payments a day, that means about 12,000 alarms, of which 10,000 are false.</p>`,
  why: T`<p>The formula is the “and” rule written twice. The share of cases with both H and E can be reached two ways: \(P(H)\,P(E \mid H)\) or \(P(E)\,P(H \mid E)\). Set them equal and divide by \(P(E)\).</p>`
});
SVL.formula("u02-ev", {
  title: "The expected value",
  tex: T`\p{e}{\mathbb{E}[X]} \;=\; \p{sum}{\sum_{\text{all } x}} \; \p{x}{x} \cdot \p{px}{P(X = x)}`,
  say: "the expected value of X equals the sum, over all possible values, of each value times its probability.",
  parts: [
    ["e", T`\mathbb{E}[X]`, "the expected value of X", "The long-run average of the uncertain quantity X. It need not be a value that can actually occur."],
    ["sum", T`\sum_{\text{all } x}`, "add up over every possible outcome", "One term per possible value."],
    ["x", "x", "one possible value", "For the warranty: a repair cost of €0, €120, €350 or €600."],
    ["px", "P(X = x)", "how likely that value is", "The weight of that outcome. Likely outcomes count a lot, rare ones a little."]
  ],
  example: T`<p>Warranty costs (exercise 2.4): €0 with probability 0.88, €120 with 0.08, €350 with 0.03, €600 with 0.01.</p>
<p>\(\mathbb{E}[\text{cost}] = 0 \times 0.88 + 120 \times 0.08 + 350 \times 0.03 + 600 \times 0.01 = 0 + 9.60 + 10.50 + 6.00 = 26.10\) euros.</p>
<p>At a price of €89 the expected profit is \(89 - 26.10 = 62.90\) euros per contract. No single contract ever earns exactly €62.90.</p>`
});
SVL.formula("u02-sqrtn", {
  title: "The square-root law for averages",
  tex: T`\p{sda}{\mathrm{SD}(\bar{X})} \;=\; \frac{\p{s}{\sigma}}{\p{root}{\sqrt{\p{n}{n}}}}`,
  say: "the standard deviation of an average of n independent cases equals the standard deviation of a single case, divided by the square root of n.",
  parts: [
    ["sda", T`\mathrm{SD}(\bar{X})`, "how much the average wobbles", "If you repeated the whole business with a fresh set of n contracts, how far would the average result per contract typically be from its expected value?"],
    ["s", T`\sigma`, "how much a single case wobbles", "The standard deviation of one contract's result."],
    ["n", "n", "the number of independent cases", "Contracts, customers, measurements."],
    ["root", T`\sqrt{\;\cdot\;}`, "square root", "The catch. Risk per case falls with the root of n, not with n: a hundred times more contracts make the average only ten times steadier."]
  ],
  example: T`<p>One warranty contract has an expected profit of €62.90 and a standard deviation of €88: wildly uncertain. The average over 100 contracts has a standard deviation of \(88/\sqrt{100} = 8.80\) euros; over 10,000 contracts, \(88/\sqrt{10{,}000} = 0.88\) euros.</p>`,
  why: T`<p>When independent results are added, their variances add. The sum of n cases therefore has variance \(n\sigma^2\) and standard deviation \(\sqrt{n}\,\sigma\). Dividing the sum by n to get the average gives \(\sqrt{n}\,\sigma / n = \sigma/\sqrt{n}\).</p>`
});

/* ------------------------------------------------------------------ labs */
SVL.lab("u02-mosaic", {
  title: "Conditional probability as areas", simulated: false,
  lead: T`The square stands for all e-mails. It is split left to right into spam and not spam, and each part is split again by whether the mail contains the word “free” (the numbers of exercise 2.1).`,
  controls: [R("pa", "Share of mails that are spam", 0.02, 0.98, 0.01, 0.4, { fmt: v => pct(v, 0) }), R("pba", "Of the spam mails, share containing “free”", 0, 1, 0.01, 0.3, { fmt: v => pct(v, 0) }), R("pbn", "Of the other mails, share containing “free”", 0, 1, 0.01, 0.02, { fmt: v => pct(v, 0) })],
  plots: [{ id: "main", height: 300, label: "Unit square divided into spam and not spam, each divided by whether the mail contains the word free" }],
  stats: [["pb", "Mails containing “free”"], ["pab", "Spam among mails containing “free”"], ["pba", "“Free” among spam mails"], ["ind", "Independent?"]],
  draw(L) {
    const { pa, pba, pbn } = L.s, P = L.P.main, j1 = pa * pba, j2 = (1 - pa) * pbn, pb = j1 + j2, post = pb > 0 ? j1 / pb : NaN;
    P.begin([0, 1], [0, 1], { grid: false, xticks: [0, pa, 1], xfmt: v => pct(v, 0), yfmt: v => pct(v, 0), xlabel: "← spam | not spam →", ylabel: "share within each column" });
    P.rect(0, 0, pa, pba, { color: "blue", alpha: 0.85 }).rect(0, pba, pa, 1, { color: "blue", alpha: 0.16 }).rect(pa, 0, 1, pbn, { color: "orange", alpha: 0.85 }).rect(pa, pbn, 1, 1, { color: "orange", alpha: 0.16 });
    P.seg(pa, 0, pa, 1, { color: "surface", width: 3 });
    const lab = (x, y, s) => P.text(x, y, s, { align: "center", color: "ink", size: 12 });
    if (pa > 0.14 && pba > 0.09) lab(pa / 2, pba / 2, "spam + “free” " + pct(j1)); if (pa > 0.14 && pba < 0.88) lab(pa / 2, (1 + pba) / 2, "spam, no “free”");
    if (pa < 0.84 && pbn > 0.09) lab((1 + pa) / 2, pbn / 2, "not spam + “free” " + pct(j2)); if (pa < 0.84 && pbn < 0.88) lab((1 + pa) / 2, (1 + pbn) / 2, "not spam, no “free”");
    P.legend([{ label: "contains “free” and is spam", color: "blue", kind: "rect" }, { label: "contains “free” but is not spam", color: "orange", kind: "rect" }, { label: "pale areas: no “free”", color: "mute", kind: "rect" }]);
    L.set("pb", pct(pb)); L.set("pab", pb > 0 ? pct(post) : "–"); L.set("pba", pct(pba)); L.set("ind", Math.abs(pba - pbn) < 0.005 ? "yes" : "no");
    L.say(pb === 0 ? "No mail contains “free”, so there is nothing to condition on." : Math.abs(pba - pbn) < 0.005 ? "Both columns are split at the same height: “free” is equally common in spam and in other mail. The word tells you nothing; spam and “free” are independent, and the share of spam among “free” mails equals the overall share of spam." : `Look only at the two dark areas: these are all mails containing “free” (${pct(pb)} of all mail). The blue one is ${pct(post, 0)} of that. So <b>given “free”, the mail is spam with probability ${pct(post, 0)}</b>, although “free” appears in only ${pct(pba, 0)} of spam mails.`);
  },
  read: T`<p>The width of the blue column is the share of spam. Within each column, the dark part at the bottom is the share containing “free”. An area is the share of all mails that fall into that combination.</p>`,
  tryit: ["Default setting: only 30 % of spam contains “free”, yet 91 % of “free” mails are spam. Find both numbers in the picture.", "Set both lower sliders to the same value. What happens to the last readout, and why?", "Make spam rare (5 %). How does the share of spam among “free” mails change?"],
  shows: T`<p>Conditioning means: keep only the dark areas, and ask what part of them is blue. The answer depends on three things, including how wide the blue column was to begin with.</p>`
});

SVL.lab("u02-bayes", {
  title: "Why the alarm is usually wrong", simulated: false,
  lead: T`2,000 card payments, one square each. Set how common fraud is and how good the alarm is; the picture counts what happens.`,
  controls: [R("lp", "Share of payments that are fraud (base rate)", -3, -0.3, 0.02, -2.7, { fmt: v => pct(Math.pow(10, v), Math.pow(10, v) < 0.02 ? 2 : 0) }), R("sens", "Frauds the alarm catches", 0.5, 1, 0.01, 0.98, { fmt: v => pct(v, 0) }), R("lf", "Honest payments flagged by mistake", -3, -0.5, 0.02, -2, { fmt: v => pct(Math.pow(10, v), Math.pow(10, v) < 0.02 ? 2 : 0) })],
  plots: [],
  stats: [["al", "Alarms among 2,000 payments"], ["tp", "of which real fraud"], ["ppv", "Probability of fraud, given an alarm"], ["miss", "Frauds missed"]],
  init(L) {
    L.extra.append(SVL.el("div", { class: "plot-legend", html: '<span class="lg"><i class="lg-rect" style="--c:var(--s1)"></i><span>fraud, alarm raised</span></span><span class="lg"><i class="lg-rect" style="--c:var(--s1);opacity:.35"></i><span>fraud, missed</span></span><span class="lg"><i class="lg-rect" style="--c:var(--s2)"></i><span>honest, alarm raised by mistake</span></span><span class="lg"><i class="lg-rect" style="--c:var(--mute);opacity:.5"></i><span>honest, no alarm</span></span>' }));
    L.icons = SVL.icons(L.extra, { label: "2000 payments as squares, coloured by fraud status and alarm" });
  },
  draw(L) {
    const prev = Math.pow(10, L.s.lp), sens = L.s.sens, fa = Math.pow(10, L.s.lf), N = 2000, nf = Math.round(N * prev), tp = Math.round(nf * sens), fp = Math.round((N - nf) * fa), ppv = prev * sens / (prev * sens + (1 - prev) * fa);
    L.icons.draw([{ n: tp, color: "blue" }, { n: nf - tp, color: "blue", alpha: 0.35 }, { n: fp, color: "orange" }, { n: N - nf - fp, color: "mute", alpha: 0.4 }], L.extra.clientWidth < 520 ? 50 : 80);
    L.set("al", String(tp + fp)); L.set("tp", String(tp)); L.set("ppv", pct(ppv)); L.set("miss", String(nf - tp));
    L.say(`Of 2,000 payments about <b>${nf}</b> ${nf === 1 ? "is" : "are"} fraudulent, and the alarm catches ${tp} of them. Of the ${fmt(N - nf, 0)} honest payments it wrongly flags about <b>${fp}</b>. So the fraud team receives ${tp + fp} alarms, of which ${tp} ${tp === 1 ? "is" : "are"} real. Exactly calculated, an alarm means fraud with probability <b>${pct(ppv)}</b>.`);
  },
  read: T`<p>Every square is one payment. Strongly coloured squares set off the alarm: blue ones rightly, orange ones wrongly. The probability you want is the blue share among all strongly coloured squares.</p>`,
  tryit: ["Default: fraud in 0.2 % of payments. Count the blue and the orange squares.", "Halve the false-alarm rate. Then instead raise the detection rate to 100 %. Which helps the fraud team more?", "Raise the base rate to 20 %. The same alarm is suddenly trustworthy. What changed?"],
  shows: T`<p>When the condition is rare, even a small false-alarm rate applied to the huge honest majority produces more alarms than the excellent detection rate applied to the tiny fraudulent minority. The base rate is part of the answer.</p>`
});

SVL.lab("u02-warranty", {
  title: "One contract is a gamble, ten thousand are a business",
  lead: T`The extended warranty of exercise 2.4. The left chart shows the possible results of a single contract. The right chart shows the average result per contract for a whole portfolio, simulated 3,000 times.`,
  controls: [R("price", "Price of the warranty", 20, 150, 1, 89, { unit: "€", sim: true }), R("ln", "Number of contracts sold", 0, 4.3, 0.1, 2, { fmt: v => fmt(Math.round(Math.pow(10, v)), 0), sim: true }), B("again", "Simulate again", { again: true })],
  plots: [{ id: "one", height: 250, title: "A single contract: profit and its probability" }, { id: "avg", height: 250, title: "Average profit per contract across the portfolio" }],
  cols: 2,
  stats: [["ev", "Expected profit per contract"], ["sd1", "Standard deviation, one contract"], ["sdn", "Standard deviation of the portfolio average"], ["loss", "Chance the portfolio loses money"]],
  init(L) { L.cost = [0, 120, 350, 600]; L.pr = [0.88, 0.08, 0.03, 0.01]; },
  sim(L) {
    const n = Math.round(Math.pow(10, L.s.ln)), r = L.rng, { cost, pr } = L, out = [];
    for (let i = 0; i < 3000; i++) { let left = n, pl = 1, tot = 0; for (let k = 0; k < 3; k++) { const c = r.binom(left, pr[k] / pl); tot += c * cost[k]; left -= c; pl -= pr[k]; } tot += left * cost[3]; out.push(L.s.price - tot / n); }
    L.data = out;
  },
  draw(L) {
    const { cost, pr } = L, price = L.s.price, n = Math.round(Math.pow(10, L.s.ln)), ec = S.sum(cost.map((c, i) => c * pr[i])), sd = Math.sqrt(S.sum(cost.map((c, i) => c * c * pr[i])) - ec * ec), ev = price - ec, d = L.data;
    const A = L.P.one, prof = cost.map(c => price - c);
    A.begin([price - 660, price + 60], [0, 1.22], { yfmt: v => pct(v, 0), yticks: [0, 0.2, 0.4, 0.6, 0.8, 1], xlabel: "profit on one contract in euros" });
    A.bars(prof, pr, { w: 46, maxw: 24, color: prof.map(v => (v >= 0 ? "blue" : "orange")) }).vline(0, { dash: false, color: "ink2" }).vline(ev, { label: "expected value " + fmt(ev, 1), left: true });
    prof.forEach((v, i) => A.text(v, pr[i], pct(pr[i], 0), { align: "center", dy: -6, color: "ink", size: 11.5 }));
    A.legend([{ label: "contract makes a profit", color: "blue", kind: "rect" }, { label: "contract makes a loss", color: "orange", kind: "rect" }]);
    const Q = L.P.avg, w = Math.max(4 * sd / Math.sqrt(n), 3), lo = Math.min(ev - w, S.min(d) - 1), hi = ev + w, h = S.hist(d, lo, hi, 40);
    Q.begin([lo, hi], [0, Math.max(...h.counts) * 1.15], { xlabel: "average profit per contract in euros", ylabel: "simulated portfolios" });
    if (lo < 0) Q.rect(lo, 0, Math.min(0, hi), Math.max(...h.counts) * 1.15, { color: "orange", alpha: 0.14 });
    Q.hist(h, { color: "blue" }).vline(ev, { label: "expected value" }); if (lo < 0 && hi > 0) Q.vline(0, { dash: false, color: "ink2", label: "break-even", dy: 20 });
    const loss = d.filter(v => v < 0).length / d.length;
    L.set("ev", fmt(ev, 2) + " €"); L.set("sd1", fmt(sd, 2) + " €"); L.set("sdn", fmt(sd / Math.sqrt(n), 2) + " €"); L.set("loss", pct(loss));
    L.say(T`With ${fmt(n, 0)} contract${n > 1 ? "s" : ""} the average profit per contract typically lands within about ${fmt(2 * sd / Math.sqrt(n), 2)} € of the expected ${fmt(ev, 2)} € (that is two standard deviations, \(2 \times ${fmt(sd, 0)} / \sqrt{${fmt(n, 0)}}\)). ` + (ev <= 0 ? "At this price the expected profit is not positive: more contracts only make the loss more certain." : loss > 0 ? `In ${loss < 0.001 ? "fewer than 0.1 %" : pct(loss)} of the simulated portfolios the retailer still lost money overall.` : "In none of the 3,000 simulated portfolios did the retailer lose money overall."));
  },
  read: T`<p>Left: four bars, one per possible outcome of a single contract; their height is the probability. Right: each simulated portfolio contributes one value, its average profit per contract; the bars count how often each value occurred.</p>`,
  tryit: ["Slide the number of contracts from 1 to 10,000. The expected value does not move. What does?", "Find the smallest portfolio for which a loss occurs in fewer than 1 % of simulations.", "Lower the price to €26. What does a large portfolio guarantee now?"],
  shows: T`<p>The expected value is invisible in a single case and almost certain in ten thousand. Uncertainty about the average shrinks with the square root of the number of independent cases. This only holds if the cases really are independent: one faulty production batch would break all laptops at once.</p>`
});

SVL.lab("u02-birthday", {
  title: "The birthday problem, solved by simulation",
  lead: T`How large must a group be before two people probably share a birthday? Most people guess far too high. The curve is the exact answer; the dot is what a simulation with random birthdays finds.`,
  controls: [R("k", "People in the group", 2, 80, 1, 23), B("sim", "Simulate 200 groups", { primary: true }), B("clear", "Clear the simulation")],
  plots: [{ id: "curve", height: 230, title: "Probability that at least two share a birthday" }, { id: "run", height: 200, title: "The simulated share settles down as groups are added" }],
  stats: [["ex", "Exact probability"], ["si", "Simulated share"], ["n", "Groups simulated"], ["err", "Typical simulation error (±)"]],
  init(L) { L.hits = []; },
  on: { k(L) { L.hits = []; } },
  actions: { clear(L) { L.hits = []; }, sim(L) { const k = L.s.k, r = L.rng; for (let g = 0; g < 200; g++) { const seen = new Uint8Array(365); let hit = 0; for (let i = 0; i < k; i++) { const d = r.int(365); if (seen[d]) { hit = 1; break; } seen[d] = 1; } L.hits.push(hit); } } },
  draw(L) {
    const k = L.s.k, exact = m => { let q = 1; for (let i = 0; i < m; i++) q *= (365 - i) / 365; return 1 - q; }, ks = S.range(79, i => i + 2), P = L.P.curve, n = L.hits.length, share = n ? S.mean(L.hits) : NaN, pe = exact(k), se = n ? Math.sqrt(pe * (1 - pe) / n) : NaN;
    P.begin([2, 80], [0, 1], { yfmt: v => pct(v, 0), xlabel: "people in the group" });
    P.hline(0.5, { color: "ink2", label: "50 %" }).line(ks, ks.map(exact), { color: "blue" }).dots([k], [pe], { color: "blue", r: 5 });
    if (n) P.vbar(k, Math.max(0, share - 2 * se), Math.min(1, share + 2 * se), { color: "orange", mid: share, shape: "square", r: 5 });
    P.legend([{ label: "exact answer", color: "blue" }, { label: "simulated share with its uncertainty", color: "orange", kind: "square" }]);
    P.hover(q => { const m = Math.round(S.clamp(q.x, 2, 80)); return { x: m, pts: [[m, exact(m), "blue"]], title: m + " people", rows: [["probability of a shared birthday", pct(exact(m)), "blue"]] }; });
    const Q = L.P.run, cs = S.cumsum(L.hits).map((c, i) => c / (i + 1)), xs = S.range(Math.max(n, 2), i => i + 1), top = Math.max(n, 400);
    Q.begin([1, top], [Math.max(0, pe - 0.3), Math.min(1, pe + 0.3)], { yfmt: v => pct(v, 0), xlabel: "number of simulated groups" });
    const gx = S.linspace(1, top, 120); Q.band(gx, gx.map(g => pe - 2 * Math.sqrt(pe * (1 - pe) / g)), gx.map(g => pe + 2 * Math.sqrt(pe * (1 - pe) / g)), { color: "blue", alpha: 0.12 }).hline(pe, { color: "blue", dash: false, label: "exact" });
    if (n) Q.line(xs.slice(0, n), cs, { color: "orange" });
    Q.legend([{ label: "simulated share so far", color: "orange" }, { label: "where it should be 95 % of the time", color: "blue", kind: "area" }]);
    L.set("ex", pct(pe)); L.set("si", n ? pct(share) : "–"); L.set("n", fmt(n, 0)); L.set("err", n ? pct(2 * se) : "–");
    L.say(n === 0 ? `With ${k} people the exact probability is ${pct(pe)}. Press “Simulate 200 groups” to check it by brute force.` : `${fmt(n, 0)} random groups of ${k}: in ${pct(share)} of them at least two people share a birthday. The exact value is ${pct(pe)}. To make the simulation twice as precise you need four times as many groups.`);
  },
  read: T`<p>Top: the blue curve gives the exact probability for every group size. Bottom: the orange line is the running share from the simulation; the funnel shows how close to the truth it should be after that many groups.</p>`,
  tryit: ["Before simulating: at which group size does the curve cross 50 %?", "Simulate 200 groups, then 2,000. How much narrower is the funnel at 2,000 than at 200?", "With 60 people, how sure can you be that two share a birthday?"],
  shows: T`<p>With 23 people there are 253 different pairs, which is why a match is already more likely than not. And a simulation can answer such a question without any formula; its error shrinks like one over the square root of the number of runs.</p>`
});

SVL.lab("u02-monty", {
  title: "The Monty Hall game",
  lead: T`Three doors. Behind one is a car, behind the other two are goats. You pick a door. The host, who knows where the car is, opens one of the other two doors and shows a goat. He offers you a switch to the remaining closed door. Should you?`,
  controls: [O("strat", "Your strategy", [["stay", "Stay"], ["switch", "Switch"]], "switch", { seg: true }), B("one", "Play once", { primary: true }), B("many", "Play 1,000 games"), B("reset", "Start over")],
  plots: [{ id: "doors", height: 120, title: "The last game" }, { id: "main", height: 200, title: "Share of games won" }],
  stats: [["st", "Stay: won"], ["sw", "Switch: won"]],
  init(L) { L.w = { stay: 0, switch: 0 }; L.g = { stay: 0, switch: 0 }; L.last = null; },
  play(L) { const r = L.rng, car = r.int(3), pick = r.int(3), opts = [0, 1, 2].filter(d => d !== pick && d !== car), open = r.choice(opts), fin = L.s.strat === "stay" ? pick : [0, 1, 2].find(d => d !== pick && d !== open); L.g[L.s.strat]++; if (fin === car) L.w[L.s.strat]++; L.last = { car, pick, open, fin, strat: L.s.strat }; },
  actions: { one(L) { L.def.play(L); }, many(L) { for (let i = 0; i < 1000; i++) L.def.play(L); }, reset(L) { L.def.init(L); } },
  draw(L) {
    const D = L.P.doors, g = L.last; D.begin([0, 3], [0, 1], { yaxis: false, xaxis: false, grid: false });
    for (let d = 0; d < 3; d++) {
      const car = g && g.car === d, open = g && g.open === d, fin = g && g.fin === d, pick = g && g.pick === d;
      D.rect(d + 0.12, 0.08, d + 0.88, 0.92, { color: !g ? "mute" : car ? "aqua" : "mute", alpha: !g ? 0.3 : car ? 0.55 : 0.25, stroke: fin ? "blue" : null });
      D.text(d + 0.5, 0.62, "Door " + (d + 1), { align: "center", color: "ink", weight: 600 });
      if (g) D.text(d + 0.5, 0.38, (car ? "car" : "goat") + (open ? ", opened by the host" : ""), { align: "center", size: 11.5 }).text(d + 0.5, 0.2, (pick ? "your first pick" : "") + (fin && !pick ? "you switched here" : fin ? ", kept" : ""), { align: "center", size: 11.5, color: "ink" });
    }
    const P = L.P.main, sh = k => (L.g[k] ? L.w[k] / L.g[k] : 0);
    P.begin([-0.6, 1.6], [0, 1], { xticks: [0, 1], xnames: ["stay", "switch"], yfmt: v => pct(v, 0) });
    P.hline(1 / 3, { color: "ink2", label: "1/3" }).hline(2 / 3, { color: "ink2", label: "2/3" }).bars([0, 1], [sh("stay"), sh("switch")], { w: 1, maxw: 24, color: ["blue", "orange"] });
    L.set("st", L.g.stay ? L.w.stay + " of " + L.g.stay + " (" + pct(sh("stay"), 0) + ")" : "no games yet"); L.set("sw", L.g.switch ? L.w.switch + " of " + L.g.switch + " (" + pct(sh("switch"), 0) + ")" : "no games yet");
    L.say(!g ? "Choose a strategy and play. Then try the other one." : `Last game: the car was behind door ${g.car + 1}. You picked door ${g.pick + 1}; the host opened door ${g.open + 1}. You ${g.strat === "stay" ? "stayed" : "switched to door " + (g.fin + 1)} and <b>${g.fin === g.car ? "won the car" : "got a goat"}</b>.` + (L.g.stay + L.g.switch > 300 ? " Your first pick is right one time in three. In the other two cases the host has no choice: he must open the only other goat door, so the remaining door hides the car. Switching wins exactly when the first pick was wrong." : ""));
  },
  read: T`<p>Top: the three doors of the most recent game, with the car shown in green and your final door outlined. Bottom: the share of games won with each strategy so far.</p>`,
  tryit: ["Play ten single games with “Stay” and ten with “Switch” and watch the door picture.", "Play 1,000 games with each strategy. Which fraction does each bar approach?", "Explain to someone why the host's knowledge matters. What if he opened a door at random and happened to show a goat?"],
  shows: T`<p>Intuition says “two doors left, so fifty-fifty”. A thousand simulated games say two thirds for switching. When a probability puzzle is confusing, acting it out many times settles it.</p>`
});
})();
