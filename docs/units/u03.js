/* Unit 3 — Probability distributions (notebook 03_probability_distributions.ipynb)
   Thirteen portraits: each distribution gets a scene, a lab that acts the scene out, its settings, its formula taken apart,
   everyday examples and the situation in which it is the wrong choice. */
(function () {
"use strict";
const S = SVLStats, D = S.d, { R, C, B, O, fmt, pct, el } = SVL, T = String.raw;
const pc = v => pct(v, Math.abs(v * 100 - Math.round(v * 100)) > 1e-6 ? 1 : 0);      // axis labels in per cent: a decimal only where one is needed

SVL.unit({
  n: 3, part: 1, title: "Distributions", short: "Distributions", nb: "03_probability_distributions",
  ask: "Which pattern does chance follow in this kind of situation?",
  time: [165, 105, 190],
  plan: "The long one: the session takes about 2 h 45 min, in two or three sittings. In the notebook, sections 1 to 6 are revision and exercises 3.1, 3.2 and 3.5 are the core.",
  goals: [
    "explain what a distribution is and read its picture: bars, areas and the cumulative curve",
    "tell the story behind each of thirteen distributions and name an everyday example of each",
    "pick a plausible distribution for a new situation by asking what kind of number it is and how it comes about",
    "turn a question such as “how often above 50?” into an area under a curve, with z-scores and the 68–95–99.7 rule",
    "say where each distribution breaks down: clusters, memory, long tails, small samples",
    "judge with a Q–Q plot whether data follow a bell curve"
  ],
  html: T`
<h2 data-toc="The idea">The idea: a distribution is a recipe for chance</h2>
<aside class="plain"><p>Ask one caller how long they waited on hold and the answer could be anything. Ask ten thousand and a stable pattern appears: many short waits, few long ones. That pattern is a [[distribution]]. It says which values are possible and how often each occurs. It is the bridge from “anything can happen” to “but this is how often”.</p></aside>
<div data-lab="u03-emerge"></div>
<p>There are two kinds. For <b>counts</b> (0, 1, 2, …) each possible value has its own probability, drawn as a bar. For <b>measurements</b> (any value on a scale) a single exact value has probability zero; probability belongs to <i>ranges</i>, and it is drawn as the <b>area</b> under a curve called the [[density]].</p>
<aside class="key"><p>Four questions, four functions. <b>How likely is exactly this value?</b> Height of the bar (for counts). <b>How likely is this value or less?</b> The area to the left, called the [[cumulative probability]]. <b>How likely is more than this?</b> The area to the right. <b>Which value is exceeded only 5 % of the time?</b> The reverse lookup, called a [[quantile]].</p></aside>
<h3>Thirteen characters, each with its own story</h3>
<p>A surprisingly small cast of named distributions covers most real situations, because each one follows from a simple story about how the numbers come about: one yes-or-no try, counting successes, waiting for something, adding up many small pushes. Learn the story and you will recognise the distribution in the wild. This page introduces thirteen of them, one at a time. Every portrait is built the same way:</p>
<ol>
<li><b>The story.</b> One scene you can picture.</li>
<li><b>The lab.</b> The scene acted out, so that you can watch the pattern form.</li>
<li><b>The fact sheet.</b> The one or two settings that pin the distribution down (statisticians call them [[parameter|parameters]]), its average and its spread.</li>
<li><b>The formula,</b> taken apart piece by piece.</li>
<li><b>Where you meet it,</b> in everyday life and at work.</li>
<li><b>Where it breaks:</b> the situation in which this distribution is the wrong choice.</li>
</ol>
<aside class="key"><p><b>How to use this page.</b> This is by far the longest session of the course: allow about 2 hours 45 minutes for everything on it, and do not attempt it in one sitting. A good way to split it:</p>
<ul>
<li><b>First pass, about 75 minutes.</b> In each portrait read the story, play with the lab and glance at the fact sheet. Skip the formula cards.</li>
<li><b>Second pass, later in the week, about 90 minutes.</b> The formula cards, the family tree, the recognition game, the Q–Q plot and the self-check.</li>
</ul>
<p>If the week is tight, the three portraits of the last group (t, chi-square, F) can wait: weeks 5 to 7 introduce them again. You do not need to memorise a single formula. Aim to be able to retell each story.</p></aside>

<h2 class="grp" data-toc="Counting">Counting things: four distributions for whole numbers</h2>
<p>The first four distributions answer questions that begin with “how many”. Their outcomes are whole numbers, so their pictures are bars. All four are built from the same atom: a single try that either works or does not.</p>

<h2 data-toc="Bernoulli"><span class="kicker">Portrait 1 of 13 · counting</span>Bernoulli: one try, yes or no</h2>
<aside class="story"><p>The referee points to the spot. One striker, one kick, and only two endings: the net bulges or it does not. She converts 80 % of her penalties, so before the ball is struck the future looks like this: a goal with probability 0.8, no goal with probability 0.2. Nothing else can happen. That is the whole distribution, and it is the smallest one there is: a single yes-or-no try, called a [[Bernoulli trial]].</p></aside>
<p>Statisticians write the outcome as a number: 1 for “yes” (goal) and 0 for “no”. That small trick turns counting into adding. The number of goals in a series of kicks is simply the sum of the ones and zeros, and the share of goals is their average.</p>
<div data-lab="u03-penalty"></div>
<dl class="facts">
<div><dt>Setting</dt><dd>one number: the chance of a yes, \(p\)</dd></div>
<div><dt>Possible values</dt><dd>0 (no) or 1 (yes)</dd></div>
<div><dt>Average</dt><dd>\(p\)</dd></div>
<div><dt>Spread (standard deviation)</dt><dd>\(\sqrt{p\,(1-p)}\)</dd></div>
</dl>
<div data-formula="u03-bern"></div>
<aside class="work"><ul>
<li>One patient receives a therapy: she responds or she does not.</li>
<li>One visitor on a web page: buys or leaves. One part from the production line: defective or fine.</li>
<li>One email: opened or ignored. One coin: heads or tails, with \(p = 0.5\).</li>
<li>One sales call: the physician has time today or has not.</li>
</ul></aside>
<aside class="trap"><p>A single Bernoulli try tells you almost nothing about the chance behind it. A striker who has scored once is not a “100 % striker”. The lab shows how many kicks it takes before the share of goals settles anywhere near the truth.</p></aside>

<h2 data-toc="Binomial"><span class="kicker">Portrait 2 of 13 · counting</span>Binomial: how many out of n?</h2>
<aside class="story"><p>An airline has sold 180 tickets for a plane with 174 seats. It can afford to, because on this route each passenger turns up with a probability of 95 %; the others oversleep, sit in a traffic jam or change their plans. How many of the 180 will stand at the gate? Nobody knows. But the count follows a fixed pattern: 171 on average, within three of that on three flights out of four, and with a chance of about 11 % more than 174, in which case somebody is left behind.</p>
<p>That pattern is the [[binomial distribution]]: the number of “yes” outcomes in a <b>fixed number</b> of [[independent]] tries that all have the <b>same chance</b>. It is 180 Bernoulli tries added up.</p></aside>
<div data-lab="u03-overbook"></div>
<dl class="facts">
<div><dt>Settings</dt><dd>the number of tries \(n\) and the chance of a yes \(p\)</dd></div>
<div><dt>Possible values</dt><dd>0, 1, 2, … up to \(n\)</dd></div>
<div><dt>Average</dt><dd>\(n \cdot p\)</dd></div>
<div><dt>Spread (standard deviation)</dt><dd>\(\sqrt{n \cdot p \cdot (1-p)}\)</dd></div>
</dl>
<div data-formula="u03-binmean"></div>
<div data-formula="u03-binom"></div>
<aside class="work"><ul>
<li>Defective parts in a sample of 80. Exercise 3.1 builds an acceptance plan from this.</li>
<li>Patients who respond among the 40 in one arm of a study.</li>
<li>“Yes” answers among 1,000 people in a survey.</li>
<li>Physicians who open an invitation among the 300 who received it.</li>
<li>Heads in 10 coin flips; sixes in 5 rolls of a die.</li>
</ul></aside>
<aside class="trap"><p>The binomial needs <b>independent</b> tries with the <b>same</b> chance. A family of five books together and misses the flight together; a snowstorm delays everybody at once. Then the real count swings far more widely than the binomial says, and an airline that trusted the formula is in for a surprise. Always ask: could the tries succeed or fail in groups?</p></aside>
<aside class="more"><p>Drawing <i>without putting back</i> also breaks the rule, because every draw changes the chances of the next. In a lottery that draws 6 numbers out of 45, the count of your correct numbers follows a close relative, the hypergeometric distribution. It puts the chance of six correct numbers at 1 in 8,145,060. When the pool is much larger than the sample (80 parts from a lot of 10,000), the difference from the binomial is negligible.</p></aside>

<h2 data-toc="Geometric"><span class="kicker">Portrait 3 of 13 · counting</span>Geometric: how many tries until it works?</h2>
<aside class="story"><p>In many board games you may not move until you roll a six. Everyone knows the feeling: the others are halfway round the board and you are still rolling. How long can that go on? The chance of a six is 1 in 6 on every roll, no matter how often you have failed before. The number of rolls until the first six follows the [[geometric distribution]].</p>
<p>Its shape surprises people. The single most likely outcome is success on the very first roll (17 %), and every later roll is a little less likely to be “the one” than the roll before it. On average it takes 6 rolls, but half of all players are done within 4, and about one player in nine is still waiting after 12.</p></aside>
<div data-lab="u03-six"></div>
<dl class="facts">
<div><dt>Setting</dt><dd>the chance of success on each try, \(p\)</dd></div>
<div><dt>Possible values</dt><dd>1, 2, 3, … with no upper limit</dd></div>
<div><dt>Average</dt><dd>\(1/p\) tries</dd></div>
<div><dt>Spread (standard deviation)</dt><dd>\(\sqrt{1-p}\,/\,p\), almost as large as the average</dd></div>
</dl>
<div data-formula="u03-geom"></div>
<aside class="work"><ul>
<li>Calls until the hotline is not engaged; applications until the first job offer.</li>
<li>Patients screened until the first one carries a rare marker. If 5 % of patients carry it, that takes 20 patients on average, but with a chance of 10 % more than 45.</li>
<li>Visits by a sales representative until a new product is prescribed for the first time.</li>
<li>Parts inspected until the first defect turns up.</li>
</ul></aside>
<aside class="trap"><p><b>The gambler's fallacy.</b> After ten rolls without a six, the six is not “due”. The die has no memory: the chance on the eleventh roll is still 1 in 6, and the expected further wait is still 6 rolls. The geometric distribution only fits if the chance really stays the same. If you learn from every attempt (a driving test) or the pool shrinks (drawing cards from a deck), it does not.</p></aside>

<h2 data-toc="Poisson"><span class="kicker">Portrait 4 of 13 · counting</span>Poisson: how many events in a stretch of time or space?</h2>
<aside class="story"><p>In the late 1800s the Prussian army kept a grim statistic: soldiers killed by the kick of a horse. Ten army corps were followed for twenty years. In most corps and most years nobody died; now and then one man, rarely two; and in one corps, in one year, four. Was that corps careless? The statistician Ladislaus von Bortkiewicz showed in 1898 that nothing needed explaining. A soldier's chance of being killed by a horse on any given day was tiny, but there were many soldiers and many days. Rare, independent accidents at a steady average rate produce exactly this pattern.</p>
<p>The pattern is the [[Poisson distribution]]. There is no fixed number of tries any more, only an average number of events per interval, written \(\lambda\) (the Greek letter lambda). That one number sets the whole distribution.</p></aside>
<div data-lab="u03-horse"></div>
<dl class="facts">
<div><dt>Setting</dt><dd>the average number of events per interval, \(\lambda\)</dd></div>
<div><dt>Possible values</dt><dd>0, 1, 2, … with no upper limit</dd></div>
<div><dt>Average</dt><dd>\(\lambda\)</dd></div>
<div><dt>Spread (standard deviation)</dt><dd>\(\sqrt{\lambda}\); the variance equals the average</dd></div>
</dl>
<div data-formula="u03-pois"></div>
<p>The same story produces a second distribution for free. If the <i>number</i> of events per minute is Poisson, the <i>waiting time</i> between two events follows the [[exponential distribution]], which has its own portrait further down. The next lab shows both sides at once, for calls arriving at a hotline.</p>
<div data-lab="u03-process"></div>
<aside class="work"><ul>
<li>Calls per hour at a hotline (exercise 3.2 staffs a call centre with it); customers entering a shop per minute.</li>
<li>Goals in a football match. With about 2.7 goals per match on average, 7 % of matches end goalless and 14 % see five goals or more.</li>
<li>Typing errors per page, flaws per square metre of fabric, raisins per slice of cake: the “interval” can also be a piece of space.</li>
<li>New patients per quarter at a treatment centre; reports of a rare side effect per month.</li>
<li>Flying bombs that fell on each quarter of a square kilometre of south London in 1944. The counts matched the Poisson pattern closely: the clusters that people saw on the map were what pure chance looks like.</li>
</ul></aside>
<aside class="trap"><p>The fingerprint of the Poisson distribution is that the variance equals the average. Real counts often vary much more, because events come in clusters: one infected patient leads to several more, one news story triggers a wave of orders. This is called [[overdispersion]], and the notebook of week 11 shows what to do about it. The steady rate matters too: calls at 3 a.m. and calls at noon do not share one \(\lambda\).</p></aside>

<h2 class="grp" data-toc="Measuring">Measuring things: six distributions for quantities on a scale</h2>
<p>Time, length, weight, money and shares can take any value in a range. Their pictures are curves, and probabilities are areas under the curve. The first of the six is the plainest curve there is: a flat line.</p>

<h2 data-toc="Uniform"><span class="kicker">Portrait 5 of 13 · measuring</span>Uniform: every value equally likely</h2>
<aside class="story"><p>A tram runs exactly every 10 minutes. You never look at the timetable; you simply walk to the stop. Your wait can be anything between 0 and 10 minutes, and no wait in that range is more likely than any other: you are as likely to have just missed a tram as to see one pulling in. A quantity that is equally likely to fall anywhere between two limits follows the [[uniform distribution]]. Its picture is a rectangle.</p>
<p>The rectangle makes the rule “probability is area” easy to see. How likely is a wait of more than 7 minutes? The part of the rectangle from 7 to 10 is 3 wide out of 10: 30 %.</p></aside>
<div data-lab="u03-tram"></div>
<dl class="facts">
<div><dt>Settings</dt><dd>the lower limit \(a\) and the upper limit \(b\)</dd></div>
<div><dt>Possible values</dt><dd>anything between \(a\) and \(b\)</dd></div>
<div><dt>Average</dt><dd>the midpoint, \((a+b)/2\)</dd></div>
<div><dt>Spread (standard deviation)</dt><dd>\((b-a)/\sqrt{12}\), about 29 % of the width</dd></div>
</dl>
<div data-formula="u03-unif"></div>
<aside class="work"><ul>
<li>Rounding. A scale that shows whole grams is off by anything between −0.5 and +0.5 g, evenly spread.</li>
<li>The position of the second hand when you glance at a clock; the direction in which a spun bottle comes to rest.</li>
<li>A computer's random-number generator. Every simulation in this course starts from uniform random numbers between 0 and 1 and reshapes them.</li>
<li>The whole-number cousin: a fair die, on which each of the six faces has probability 1/6.</li>
<li>The day of the month on which a randomly chosen patient started a therapy, if nothing favours a particular day.</li>
</ul></aside>
<aside class="trap"><p>“I know nothing about it, so every value is equally likely” sounds modest but is a strong claim. And the story needs the tram to be punctual. If trams come at irregular intervals, you are more likely to arrive during a long gap than during a short one, simply because long gaps cover more of the day. Your average wait is then longer than half the average interval; with completely random arrivals it is the full interval. The exponential portrait shows why.</p></aside>

<h2 data-toc="Normal"><span class="kicker">Portrait 6 of 13 · measuring</span>Normal: many small pushes added up</h2>
<aside class="story"><p>Drop a ball into a board studded with rows of pegs. At every peg it bounces left or right, by pure chance. The path of one ball is unpredictable. Drop a thousand and they pile up at the bottom in the same shape every time: a heap in the middle that thins out evenly on both sides. Francis Galton built such a board in the 1870s to show how order emerges from chance.</p>
<p>The reason is simple counting. To end far out on the right, a ball must bounce right at almost every peg, and there are few ways to do that. To end in the middle it needs about as many lefts as rights, in any order, and there are very many ways to do that. Whenever a quantity is the <b>sum of many small independent pushes</b>, its values form this bell shape: the [[normal distribution]].</p></aside>
<div data-lab="u03-galton"></div>
<p>Body height works like the board. Many genes and many influences during growth each add or take away a few millimetres. Take adult men with an average height of 178 cm and a standard deviation of 7 cm (round numbers, for illustration). The bell curve then tells you how many men to expect in any range of heights.</p>
<div data-lab="u03-bell"></div>
<aside class="key"><p><b>The 68–95–99.7 rule.</b> For bell-shaped data, about 68 % of values lie within one standard deviation of the mean, about 95 % within two, and 99.7 % within three. A value more than three standard deviations out happens about 3 times in 1,000.</p></aside>
<dl class="facts">
<div><dt>Settings</dt><dd>the mean \(\mu\) (where the centre is) and the standard deviation \(\sigma\) (how wide the bell is)</dd></div>
<div><dt>Possible values</dt><dd>any number; values far from the mean are extremely rare</dd></div>
<div><dt>Average</dt><dd>\(\mu\), which is also the median and the peak</dd></div>
<div><dt>Spread (standard deviation)</dt><dd>\(\sigma\)</dd></div>
</dl>
<p>Every normal curve has the same shape, only shifted and stretched. That is why one rule of thumb serves them all, and why any value can be translated into “standard deviations from the mean”, its [[z-score]].</p>
<div data-formula="u03-z"></div>
<div data-formula="u03-normpdf"></div>
<aside class="work"><ul>
<li>Measurement errors, fill weights, the diameter of machined shafts (exercise 3.3).</li>
<li>Body height, blood pressure and many laboratory values within a group of similar people.</li>
<li>IQ scores, which are scaled to a mean of 100 and a standard deviation of 15.</li>
<li>Averages. Week 4 shows that the average of a sample is close to normal even when the single values are not. This is the real reason the bell curve is everywhere in statistics.</li>
</ul></aside>
<aside class="trap"><p>The name “normal” oversells it. Incomes, waiting times, order sizes and anything else that cannot fall below zero but can become very large are <i>not</i> normal. The tails of the bell are extremely thin: it rates a value five standard deviations above the mean as a one-in-3.5-million event. If your data produce such values every few months, the bell curve is the wrong model.</p></aside>

<h2 data-toc="Exponential"><span class="kicker">Portrait 7 of 13 · measuring</span>Exponential: waiting for something that strikes at random</h2>
<aside class="story"><p>A restaurant buys a crate of new wine glasses. A wine glass does not wear out. It stays as good as new until the evening somebody knocks it off the table, and that can happen on its first night or after three years. On every evening the surviving glasses face the same small risk, however long they have been in service. Lifetimes that end by pure accident follow the [[exponential distribution]].</p>
<p>Suppose a glass lasts 200 days on average. Then, perhaps surprisingly, half of the crate is gone after only 139 days, while a lucky 5 % are still in use after 600. Many short lives and a few very long ones: the curve starts at its highest point and decays steadily.</p></aside>
<div data-lab="u03-glass"></div>
<dl class="facts">
<div><dt>Setting</dt><dd>the rate \(\lambda\) (events per unit of time) or, which says the same, the average wait \(1/\lambda\)</dd></div>
<div><dt>Possible values</dt><dd>any positive time</dd></div>
<div><dt>Average</dt><dd>\(1/\lambda\)</dd></div>
<div><dt>Spread (standard deviation)</dt><dd>also \(1/\lambda\): as large as the average itself</dd></div>
<div><dt>Half-way point (median)</dt><dd>0.69 times the average, the [[half-life]]</dd></div>
</dl>
<div data-formula="u03-exp"></div>
<div data-formula="u03-memory"></div>
<aside class="eg"><p><b>Atoms do not age either.</b> A carbon-14 atom has the same chance of decaying in the coming year whether it was formed yesterday or ten thousand years ago. Half of any amount is gone after 5,730 years, half of the rest after another 5,730. Ötzi, the ice mummy found in the Alps in 1991, died about 5,250 years ago; a little more than half of the carbon-14 atoms he carried at his death (53 %) are still there. Measuring what is left is how archaeologists date bone and wood.</p></aside>
<aside class="work"><ul>
<li>The time until the next call, the next customer, the next goal: the gaps in every Poisson stream.</li>
<li>The time until a failure caused by a random shock, such as a pump hit by a power surge (exercise 3.4).</li>
<li>How long a patient stays on a therapy, if the same share of the remaining patients stops every month. With 5 % stopping per month the average stay is 20 months, yet half of the patients have stopped after 14.</li>
<li>How long a customer keeps a subscription when cancellations come at a constant rate.</li>
</ul></aside>
<aside class="trap"><p>The exponential distribution has no memory, and most things do. Car tyres, bearings and people wear out: the older they are, the higher the risk in the coming month. New electronics show the opposite, a burst of early failures. Using the exponential for anything that ages makes old items look far too safe. Switch the lab to “car tyre” to see the difference. Week 14 deals with lifetimes whose risk changes with age.</p></aside>

<h2 data-toc="Gamma"><span class="kicker">Portrait 8 of 13 · measuring</span>Gamma: waiting for the k-th event</h2>
<aside class="story"><p>An angler has promised to bring home three fish for dinner. The fish bite at random, on average one every 30 minutes, so the wait for each single fish is exponential. But dinner depends on the <i>total</i>: three waits in a row. He will hardly ever be done in ten minutes, because that takes three quick bites one after another. Usually he needs about an hour and a half. And on a bad day, with a chance of 6 %, he is still sitting there after three hours.</p>
<p>The total time until the k-th random event follows the [[gamma distribution]]. With \(k = 1\) it <i>is</i> the exponential. The more waits you add up, the more the lopsided curve grows a hump and starts to resemble a bell.</p></aside>
<div data-lab="u03-fish"></div>
<dl class="facts">
<div><dt>Settings</dt><dd>the number of events to wait for, \(k\) (the “shape”), and the average wait for one event, \(\theta\) (theta, the “scale”)</dd></div>
<div><dt>Possible values</dt><dd>any positive number</dd></div>
<div><dt>Average</dt><dd>\(k \cdot \theta\)</dd></div>
<div><dt>Spread (standard deviation)</dt><dd>\(\sqrt{k} \cdot \theta\)</dd></div>
</dl>
<div data-formula="u03-gamma"></div>
<aside class="work"><ul>
<li>The time until the fifth donor with a rare blood group walks in; the time until the third breakdown uses up the last spare part.</li>
<li>The duration of a job that passes through several stages in a row, each of which takes a random time: an order through four processing steps, a patient from referral through diagnosis to the start of therapy.</li>
<li>Lopsided positive quantities in general: monthly rainfall, the size of insurance claims, the cost of a hospital stay. Here \(k\) need not be a whole number; it simply tunes the shape.</li>
</ul></aside>
<aside class="trap"><p>The neat “sum of k waits” story assumes that the stages are independent and equally long on average. If one stage is a bottleneck that takes ten times as long as the others, the total behaves like that one stage, and a gamma curve with \(k\) set to the number of stages will be too optimistic about long delays.</p></aside>

<h2 data-toc="Beta"><span class="kicker">Portrait 9 of 13 · measuring</span>Beta: an uncertain share</h2>
<aside class="story"><p>A basketball club signs a newcomer. In his first training he takes 10 free throws and makes 7. Is he a 70 % shooter? He might be a 50 % shooter on a good day, or an 85 % shooter on a bad one. The honest answer is not one number but a curve over all possible hit rates between 0 and 100 %: high where a rate fits the evidence well, low where it does not. That curve is a [[beta distribution]].</p>
<p>After 7 hits and 3 misses the curve peaks at 70 % but is very wide: anything from about 39 % to 89 % remains plausible. After 70 hits and 30 misses the peak is in the same place, but the curve has tightened to roughly 60 % to 78 %. Same share, ten times the evidence, a much sharper picture.</p></aside>
<div data-lab="u03-throws"></div>
<dl class="facts">
<div><dt>Settings</dt><dd>two numbers, \(a\) and \(b\). In the story: \(a\) = hits + 1 and \(b\) = misses + 1</dd></div>
<div><dt>Possible values</dt><dd>between 0 and 1 (0 % to 100 %)</dd></div>
<div><dt>Average</dt><dd>\(a/(a+b)\)</dd></div>
<div><dt>Spread</dt><dd>shrinks as \(a+b\) grows: more evidence, narrower curve</dd></div>
</dl>
<div data-formula="u03-beta"></div>
<aside class="work"><ul>
<li>A product with 6 five-star ratings out of 6 against one with 540 out of 600. The first has the better score, the second the better evidence: its true share of satisfied buyers is pinned down to 87–92 %, while that of the first could be anywhere from 59 % upwards.</li>
<li>The response rate of a new therapy after the first 20 patients; the share of physicians who intend to prescribe it, after a small survey.</li>
<li>The conversion rate of a new web page after its first day.</li>
<li>Shares that differ from unit to unit: the hit rates of all players in a league, the defect rates of all suppliers.</li>
</ul></aside>
<aside class="trap"><p>The beta distribution describes a <i>share</i> or a <i>probability</i>, never a count. And the “+ 1” in its settings is a starting assumption: before the first throw, every hit rate was taken to be equally likely (the flat, uniform curve). With only a handful of observations that starting point still matters. Week 12 is about choosing it well.</p></aside>

<h2 data-toc="Lognormal"><span class="kicker">Portrait 10 of 13 · measuring</span>Lognormal: many small pushes multiplied</h2>
<aside class="story"><p>Go back to the Galton board and change one rule. Every ball now carries a value of 100, and at each peg the value is not shifted but <i>multiplied</i>: up by a quarter on a bounce to the right, down by a fifth on a bounce to the left. One step each way cancels exactly (100 → 125 → 100). As many balls end below 100 as above, just as before. But after twelve pegs the losers are squeezed into the narrow space between 7 and 100, while the winners are strung out all the way to 1,455. The average ball is worth 134, more than the typical ball, because a few big winners pull the average up.</p>
<p>This is how money behaves. Pay rises, rents, prices and company sales change by <i>percentages</i>, not by fixed amounts, so every change scales with what is already there. Many small multiplications produce a lopsided pattern with a long right tail: the [[lognormal distribution]]. Take the logarithm of the values and the bell curve reappears, which is where the name comes from.</p></aside>
<div data-lab="u03-multiply"></div>
<dl class="facts">
<div><dt>Settings</dt><dd>the mean \(\mu\) and the standard deviation \(\sigma\) of the <i>logarithm</i> of the values</dd></div>
<div><dt>Possible values</dt><dd>any positive number</dd></div>
<div><dt>Typical value (median)</dt><dd>\(e^{\mu}\)</dd></div>
<div><dt>Average</dt><dd>\(e^{\mu + \sigma^2/2}\), always above the median</dd></div>
</dl>
<div data-formula="u03-lnorm"></div>
<aside class="eg"><p><b>The bar.</b> Ten people sit in a bar, each with savings of 40,000. A billionaire walks in. The <i>average</i> wealth in the room is now over 90 million, and not one of the ten is a cent richer. In long-tailed data the average describes nobody. Ask for the median.</p></aside>
<aside class="work"><ul>
<li>Incomes, wealth and house prices; the sizes of cities and companies.</li>
<li>Order sizes and annual sales per customer: most accounts are small, a few are giants. This is why week 1 recommended a logarithmic axis for them.</li>
<li>Insurance claims. Exercise 3.5 asks how big a claim can get.</li>
<li>The concentration of a substance in blood samples, the time from infection to the first symptoms, the length of hospital stays.</li>
<li>The response times of a website; the time people need to finish a task.</li>
</ul></aside>
<aside class="trap"><p>The tails of the normal curve are extremely thin. If the true pattern is lognormal and you assume a bell curve, you will call large values “practically impossible” that in fact occur every month. Models that agree in the middle can disagree wildly in the tail, and risk lives in the tail.</p></aside>

<h2 class="grp" data-toc="Statistics">Distributions of statistics: three you will meet again in weeks 5 to 7</h2>
<p>The last three distributions do not describe things you measure directly. They describe numbers you <i>calculate from a sample</i>: an average compared with a target, a sum of squared deviations, a ratio of two spreads. Each answers the same question: how much does this calculated number jump around by chance alone? They are the yardsticks behind confidence intervals and tests. Treat these three portraits as a first meeting; weeks 5, 6 and 7 put them to work.</p>

<h2 data-toc="t"><span class="kicker">Portrait 11 of 13 · statistics</span>Student's t: a small sample measured with a rubber ruler</h2>
<aside class="story"><p>Around 1900 the Guinness brewery in Dublin hired a young chemist, William Gosset, to bring science into brewing. His problem: experiments with barley and hops were expensive, so he often had only a handful of measurements. The textbooks told him to judge an average by asking how many “standard errors” it lies from the target, and to look the answer up on the bell curve. But the standard error has to be calculated from the same few measurements, and with four values it is itself a shaky guess. It is like measuring with a rubber ruler.</p>
<p>Gosset worked out what the rubber ruler does. When the few measurements happen to lie close together, the ruler comes out too short and the average looks dramatically far from the target. Extreme results are therefore much more common than the bell curve says. The correct curve is the [[t distribution]]: bell-shaped, but with thicker tails, and the thicker the smaller the sample. The brewery did not let its staff publish under their own names, so in 1908 Gosset signed his paper “Student”.</p></aside>
<div data-lab="u03-student"></div>
<dl class="facts">
<div><dt>Setting</dt><dd>the [[degrees of freedom]]: for one sample, the number of measurements minus one</dd></div>
<div><dt>Possible values</dt><dd>any number, centred on 0</dd></div>
<div><dt>Shape</dt><dd>like the standard bell curve with thicker tails; practically identical to it beyond about 30 degrees of freedom</dd></div>
</dl>
<div data-formula="u03-t"></div>
<aside class="work"><ul>
<li>Every confidence interval for an average from a small sample (week 5). With 4 measurements you must go out 3.18 standard errors for 95 % confidence, not 1.96.</li>
<li>The t-test, the most widely used test in science (week 6).</li>
<li>The uncertainty of every slope in a regression (week 9).</li>
<li>A pilot study with 8 patients; a stability test on 5 batches; a price test in 6 regions.</li>
</ul></aside>
<aside class="trap"><p>The t distribution repairs one thing only: the extra uncertainty that comes from having to estimate the spread. It assumes that the measurements themselves are roughly bell-shaped. It does not protect a small sample against outliers, a lopsided distribution or a biased selection.</p></aside>

<h2 data-toc="Chi-square"><span class="kicker">Portrait 12 of 13 · statistics</span>Chi-square: squared misses added up</h2>
<aside class="story"><p>You throw darts at the bullseye. Every dart misses a little: somewhat left or right, somewhat high or low. Each of the two misses follows a bell curve around zero. How far from the centre does a dart land? By Pythagoras, the squared distance is the squared left–right miss plus the squared up–down miss. A <b>sum of squared bell-curve misses</b> follows the [[chi-square distribution]] (written \(\chi^2\), with the Greek letter chi). The number of misses you add up is its only setting, again called degrees of freedom: two for a dartboard.</p>
<p>Squares cannot be negative, and large misses count heavily, so the distribution starts at zero and has a long right tail. For the dartboard it says: 39 % of darts land within one standard deviation of the centre, 86 % within two, and 95 % within 2.45.</p></aside>
<div data-lab="u03-darts"></div>
<dl class="facts">
<div><dt>Setting</dt><dd>the degrees of freedom \(k\): how many independent squared misses are added</dd></div>
<div><dt>Possible values</dt><dd>zero or any positive number</dd></div>
<div><dt>Average</dt><dd>\(k\)</dd></div>
<div><dt>Spread (standard deviation)</dt><dd>\(\sqrt{2k}\)</dd></div>
</dl>
<div data-formula="u03-chi2"></div>
<aside class="eg"><p><b>Scoring the horse-kick fit.</b> In the Poisson lab the predictions missed the real counts by small amounts. Square each miss, divide it by the predicted count to put all misses on one scale, and add them up: the total is 0.32. If the Poisson model is right, this total follows a chi-square distribution with 2 degrees of freedom, for which anything up to about 6 is unremarkable. A total of 0.32 says that the model fits as well as one could ever hope. Week 7 turns this into the [[chi-square test]].</p></aside>
<aside class="work"><ul>
<li>Tests of whether observed counts fit expected counts, and of whether two classifications are related (week 7).</li>
<li>The sample variance. It is built from squared deviations, so for bell-shaped data it follows a scaled chi-square distribution. This is the rubber ruler of the t portrait.</li>
<li>The distance of a GPS fix from the true position, with three squared errors: east–west, north–south and height.</li>
</ul></aside>
<aside class="trap"><p>For counts the chi-square curve is only an approximation, and it needs enough data: the usual rule asks for an expected count of at least 5 in every category. That is why the rare “3 deaths” and “4 deaths” categories of the horse-kick records were merged into one before scoring.</p></aside>

<h2 data-toc="F"><span class="kicker">Portrait 13 of 13 · statistics</span>F: one spread divided by another</h2>
<aside class="story"><p>Two bakers each claim to bake the more consistent 500-gram loaf. A judge weighs six loaves from each, works out how much the weights vary for each baker (the variance) and divides one variance by the other. A ratio of 1 means “equally consistent”. Suppose the ratio comes out as 3: is one baker really three times as erratic?</p>
<p>Not necessarily. A variance calculated from six loaves is a shaky number, and a ratio of two shaky numbers is shakier still. Even if the two bakers are <i>exactly</i> equally consistent, the ratio comes out above 2 or below ½ in almost half of all such contests, and above 5 in one contest out of twenty. The [[F distribution]] describes how a ratio of two variances behaves by chance alone. It has two settings: the degrees of freedom of the variance on top and of the variance below.</p></aside>
<div data-lab="u03-bakers"></div>
<dl class="facts">
<div><dt>Settings</dt><dd>two degrees of freedom: of the variance on top and of the one below (each is the number of values minus one)</dd></div>
<div><dt>Possible values</dt><dd>zero or any positive number; values near 1 mean “no difference”</dd></div>
<div><dt>Shape</dt><dd>lopsided with a long right tail; tightens around 1 as both samples grow</dd></div>
</dl>
<div data-formula="u03-F"></div>
<aside class="work"><ul>
<li>Analysis of variance (week 7). Do three sales regions differ in their average? Compare the variation <i>between</i> the regional averages with the variation <i>within</i> the regions. If the regions do not differ, the ratio is close to 1.</li>
<li>Comparing regression models: does the larger model explain more variation than noise alone would? The notebook of week 10 uses F-tests for this.</li>
<li>Comparing the precision of two measuring devices, two laboratories or two filling machines.</li>
</ul></aside>
<aside class="trap"><p>Small samples say very little about spread. With six loaves each, only a ratio above about 5 would be surprising. And the F distribution leans heavily on bell-shaped data: a single unusual loaf inflates a variance and can produce a large ratio all by itself.</p></aside>

<h2 data-toc="Family tree">How the thirteen are related</h2>
<p>The thirteen distributions are not thirteen separate facts. They grow out of one another: add up Bernoulli tries and you have a binomial; let the tries become endlessly many and each success very rare and you have a Poisson; measure the gaps between its events and you have an exponential. If you know the family tree, you only need to remember a few stories and the steps between them.</p>
<div data-lab="u03-map"></div>
<p>Three of these relationships are used as shortcuts so often that they deserve a closer look: when can a Poisson or a normal curve stand in for the binomial?</p>
<div data-predict="u03-p1"></div>
<div data-lab="u03-approx"></div>

<h2 data-toc="Which one?">Which one is it? Recognising distributions in the wild</h2>
<p>To choose a distribution, ask three questions. <b>What kind of number is it?</b> A count, a measurement on a scale, a share between 0 and 1, or a statistic calculated from a sample. <b>How does it come about?</b> One try, a fixed number of tries, waiting, adding, multiplying. <b>What are its limits?</b> Can it be negative? Is there a maximum?</p>
<div data-lab="u03-which"></div>
<div class="table-wrap"><table class="table">
<thead><tr><th>Distribution</th><th>The question it answers</th><th>The scene to remember</th><th>Average and spread</th></tr></thead>
<tbody>
<tr><td><b>Bernoulli</b></td><td>Does one try succeed?</td><td>One penalty kick</td><td class="num">\(p\) and \(\sqrt{p(1-p)}\)</td></tr>
<tr><td><b>Binomial</b></td><td>How many of n tries succeed?</td><td>Passengers who turn up for an overbooked flight</td><td class="num">\(np\) and \(\sqrt{np(1-p)}\)</td></tr>
<tr><td><b>Geometric</b></td><td>How many tries until the first success?</td><td>Rolling until the first six</td><td class="num">\(1/p\) and \(\sqrt{1-p}/p\)</td></tr>
<tr><td><b>Poisson</b></td><td>How many events in an interval?</td><td>Horse kicks per army corps and year</td><td>\(\lambda\) and \(\sqrt{\lambda}\)</td></tr>
<tr><td><b>Uniform</b></td><td>Where between two limits?</td><td>Waiting for a punctual tram</td><td class="num">\((a+b)/2\) and<br>\((b-a)/\sqrt{12}\)</td></tr>
<tr><td><b>Normal</b></td><td>What do many small pushes add up to?</td><td>The Galton board; body height</td><td>\(\mu\) and \(\sigma\)</td></tr>
<tr><td><b>Exponential</b></td><td>How long until a random event?</td><td>The life of a wine glass</td><td>\(1/\lambda\) and \(1/\lambda\)</td></tr>
<tr><td><b>Gamma</b></td><td>How long until the k-th event?</td><td>The angler's third fish</td><td>\(k\theta\) and \(\sqrt{k}\,\theta\)</td></tr>
<tr><td><b>Beta</b></td><td>What is the true share?</td><td>A newcomer's free throws</td><td>\(a/(a+b)\);<br>narrower with more evidence</td></tr>
<tr><td><b>Lognormal</b></td><td>What do many small pushes multiply to?</td><td>The multiplying Galton board; incomes</td><td class="num">median \(e^{\mu}\),<br>mean \(e^{\mu+\sigma^2/2}\)</td></tr>
<tr><td><b>t</b></td><td>How far is the average of a small sample from its target, in estimated standard errors?</td><td>Gosset's handful of measurements</td><td>0; thicker tails than the bell</td></tr>
<tr><td><b>Chi-square</b></td><td>How large is a sum of squared misses?</td><td>Darts around the bullseye</td><td>\(k\) and \(\sqrt{2k}\)</td></tr>
<tr><td><b>F</b></td><td>How do two estimated variances compare?</td><td>Two bakers, six loaves each</td><td>close to 1; long right tail</td></tr>
</tbody></table></div>
<p>The explorer below holds all thirteen in one place. Use it to answer any “how likely is at most …” question, and to see what each setting does.</p>
<div data-lab="u03-explorer"></div>

<h2 data-toc="Q–Q plot">Do my data follow a bell curve? The Q–Q plot</h2>
<aside class="plain"><p>A histogram is a poor tool for judging whether data are bell-shaped, especially with few values. A [[Q–Q plot]] is better. It lines up your sorted data against the values a perfect bell curve would produce. If the dots fall on a straight line, the bell curve fits. If they bend away, the way they bend tells you how your data differ.</p></aside>
<div data-lab="u03-qq"></div>
`,
  work: T`<p><b>One product, thirteen kinds of numbers.</b> Picture the data around a prescription medicine for a chronic disease. Almost every column in such a data set has a natural distribution, and knowing it tells you which summary and which model to trust.</p>
<div class="table-wrap"><table class="table">
<thead><tr><th>The number in the data</th><th>Natural model</th><th>What to watch for</th></tr></thead>
<tbody>
<tr><td>Does this patient respond to the therapy?</td><td>Bernoulli</td><td>One patient says almost nothing about the response rate.</td></tr>
<tr><td>Responders among the 40 patients of a study arm</td><td>Binomial</td><td>Patients from the same centre may not be independent.</td></tr>
<tr><td>Visits until a physician prescribes for the first time</td><td>Geometric</td><td>The chance rarely stays the same from visit to visit.</td></tr>
<tr><td>New patients per centre and quarter</td><td>Poisson</td><td>Variance well above the average: referrals come in clusters.</td></tr>
<tr><td>Day of the month on which a therapy starts</td><td>Uniform</td><td>Month-end effects, clinic days.</td></tr>
<tr><td>A laboratory value in a group of similar patients; averages of samples</td><td>Normal</td><td>Lopsided values (many laboratory values are closer to lognormal).</td></tr>
<tr><td>Time on therapy, if a constant share of patients stops each month</td><td>Exponential</td><td>Early drop-outs and long-term loyal patients break the constant rate (week 14).</td></tr>
<tr><td>Time from first symptoms to the start of therapy, through several steps</td><td>Gamma</td><td>One bottleneck step dominates the total.</td></tr>
<tr><td>The share of patients on a product, judged from a small sample</td><td>Beta</td><td>Small samples leave a wide range of plausible shares.</td></tr>
<tr><td>Sales per account, order sizes, cost per patient</td><td>Lognormal</td><td>The average is carried by a few large accounts; report the median as well.</td></tr>
<tr><td>Average uplift in six test regions, compared with zero</td><td>t</td><td>One outlying region can carry the whole result.</td></tr>
<tr><td>Does the split of patients across four lines of therapy differ between two regions?</td><td>Chi-square</td><td>Categories with very few patients.</td></tr>
<tr><td>Do three regions differ in their average sales per account?</td><td>F</td><td>Long-tailed sales: analyse their logarithms.</td></tr>
</tbody></table></div>
<p>A worked example for the Poisson row. A rare-disease product is prescribed at 60 specialised centres. If patients turned up independently at a steady rate, a centre averaging 4 new patients a quarter would show a standard deviation of 2, and a quarter with 8 patients would be nothing unusual: it happens about once in 20 quarters. Real counts usually vary more than that, and a variance well above the average is the cue to use a wider model (week 11).</p>`,
  quiz: [
    { q: "A call centre receives on average 18 calls an hour, independently of each other. Which distribution describes the number of calls in one hour?", options: ["Normal", "Binomial", "Poisson", "Exponential"], answer: 2, why: "Events arriving independently at a steady average rate, counted over a fixed interval, with no fixed number of “tries”: that is the Poisson story. The waiting time between two calls would be exponential." },
    { q: "For a measurement such as body height, what is the probability that a person is exactly 180.000… cm tall?", options: ["About 4 %", "It depends on the standard deviation.", "Zero; only ranges have a probability.", "One"], answer: 2, why: "For measurements, probability is an area under the density curve. A single point has no width and so no area. “Between 179.5 and 180.5 cm” has a probability." },
    { q: "IQ scores are roughly normal with mean 100 and standard deviation 15. About what share of people score between 70 and 130?", options: ["About 50 %", "About 68 %", "About 95 %", "About 99.7 %"], answer: 2, why: "70 and 130 lie two standard deviations below and above the mean. The 68–95–99.7 rule says about 95 % of values fall within two standard deviations." },
    { q: "A machine part fails at random with an exponential lifetime and a mean of 400 days. It has already run 300 days without failure. What is its expected remaining life?", options: ["100 days", "400 days", "700 days", "It is about to fail."], answer: 1, why: "The exponential distribution is memoryless: past survival does not use up any of the future. The expected remaining life is always the full mean. If that sounds wrong for your part, the part wears out and the exponential model does not fit." },
    { q: "In a normal Q–Q plot the dots follow the line in the middle but curve upwards away from it at the right end. What does that say?", options: ["The data are perfectly normal.", "The largest values are larger than a bell curve would produce: a long right tail.", "The sample is too small.", "The mean is too high."], answer: 1, why: "At the right end the observed values exceed what the bell curve predicts. This is the signature of right-skewed data such as incomes or waiting times." },
    { q: "A clinic screens patients one after another for a marker that 5 % of patients carry, and stops at the first carrier. Which distribution describes the number of patients screened?", options: ["Binomial", "Geometric", "Poisson", "Uniform"], answer: 1, why: "The number of tries until the first success, with the same chance on every try, is geometric. On average it takes 1/0.05 = 20 patients. A binomial would count the carriers among a fixed number of patients." },
    { q: "An airline sells 180 tickets, and each passenger turns up with probability 95 %, independently of the others. By roughly how much does the number of passengers at the gate vary from flight to flight (standard deviation)?", options: ["About 3 passengers", "About 9 passengers", "About 13 passengers", "About 171 passengers"], answer: 0, why: "The standard deviation of a binomial count is the square root of n × p × (1 − p): √(180 × 0.95 × 0.05) = √8.55 ≈ 2.9. The 171 is the average, and 9 is the average number of no-shows." },
    { q: "The annual sales per customer of a wholesaler follow a lognormal distribution. Which statement is true?", options: ["Mean and median are equal.", "The mean lies above the median, because a few very large customers pull it up.", "The mean lies below the median.", "About 68 % of customers lie within one standard deviation of the mean."], answer: 1, why: "A lognormal distribution has a long right tail. The few giants raise the mean but hardly move the median. The 68 % rule belongs to the bell curve; it holds for the logarithms of the sales, not for the sales themselves." },
    { q: "A new product has 9 positive reviews out of 10, an established one 850 out of 1,000. What describes your knowledge of each product's true share of satisfied buyers?", options: ["Two binomial distributions of equal width", "Two beta distributions centred at similar values; the new product's curve is far wider", "Two normal distributions; the new product's curve is higher", "Two Poisson distributions"], answer: 1, why: "An unknown share between 0 and 1, judged from yes/no observations, is described by a beta distribution. Ten reviews leave anything from about 59 % to 98 % plausible; a thousand reviews narrow it to about 83–87 %." },
    { q: "You compare the average of 5 measurements with a target value and divide the difference by the standard error calculated from those same 5 values. Why is the result judged on a t curve and not on the bell curve?", options: ["Because the measurements are not normal.", "Because the estimated standard error is itself uncertain, which makes extreme results more common.", "Because 5 is an odd number.", "Because averages of small samples are biased."], answer: 1, why: "The yardstick was estimated from only five values (the rubber ruler). When it happens to come out too short, the result looks extreme. The t curve with 4 degrees of freedom has thicker tails to allow for this: for 95 % you must go out 2.78 standard errors instead of 1.96." }
  ],
  traps: [
    "Assuming a bell curve for data with a long tail and then underestimating rare large values.",
    "Using the exponential distribution (no memory) for things that wear out.",
    "Treating a Poisson count as “normal” when the average count is small.",
    "Reading the height of a density curve as a probability; only areas are probabilities.",
    "Judging normality from a histogram of 20 values.",
    "Using the binomial when the tries succeed or fail together: families, clusters, outbreaks.",
    "Believing that a success is “due” after a run of failures (the gambler's fallacy).",
    "Quoting the average of a long-tailed quantity as if it were the typical value.",
    "Looking up a small-sample result on the bell curve instead of the t curve."
  ],
  terms: [
    ["distribution", "The complete description of an uncertain quantity: which values it can take and how often each occurs."],
    ["density", "The curve that describes the distribution of a measurement. Its height is not a probability; the area under it between two values is the probability of landing between them."],
    ["cumulative probability", "The probability of a value at or below a given point: the area to the left of that point. As a function of the point it is called the CDF."],
    ["quantile", "The value below which a given share of the distribution lies. The 0.95 quantile is exceeded only 5 % of the time. Percentiles and quartiles are quantiles."],
    ["Bernoulli trial", "A single try with exactly two possible outcomes, written as 1 (yes, success) and 0 (no, failure). Its only setting is the chance of a yes."],
    ["binomial distribution", "The distribution of the number of successes in a fixed number of independent tries that all have the same success probability."],
    ["geometric distribution", "The distribution of the number of tries needed until the first success, when every try has the same chance. It has no memory."],
    ["Poisson distribution", "The distribution of the number of events in a fixed interval when events occur independently at a steady average rate. Its mean and its variance are both equal to that rate."],
    ["overdispersion", "Counts that vary more than a Poisson distribution allows: their variance is clearly larger than their average. Usually a sign that events come in clusters or that the rate differs between units."],
    ["uniform distribution", "The distribution of a quantity that is equally likely to fall anywhere between a lower and an upper limit. Its density is a rectangle."],
    ["normal distribution", "The symmetric bell curve that arises when many small independent influences add up. Fixed by its mean (centre) and standard deviation (width)."],
    ["exponential distribution", "The distribution of the waiting time until the next event when events strike at random at a steady rate. It has no memory."],
    ["memoryless", "A waiting time is memoryless if the time already waited does not change the chances for the time still to come. Only the exponential distribution (continuous time) and the geometric distribution (separate tries) have this property."],
    ["half-life", "The time after which half of the items have failed, decayed or left: the median of a waiting time. For an exponential waiting time it is 0.69 times the average."],
    ["gamma distribution", "The distribution of the total waiting time until the k-th random event: a sum of k exponential waits. More generally a flexible family of lopsided curves for positive quantities."],
    ["beta distribution", "A family of curves on the range from 0 to 1 that describes what is known about a share or a probability. After a hits and b misses, starting from no knowledge, it has the settings a + 1 and b + 1."],
    ["lognormal distribution", "The distribution of a quantity whose logarithm is normal. It arises when many small percentage effects multiply; it is lopsided with a long right tail."],
    ["chi-square distribution", "The distribution of a sum of squared independent z-scores. Its only setting, the degrees of freedom, is the number of squares added, and also its average."],
    ["F distribution", "The distribution of the ratio of two independent variance estimates when the true variances are equal. It has two settings: the degrees of freedom of the variance on top and of the one below."],
    ["Q–Q plot", "A plot of the sorted data against the values an assumed distribution would produce. Dots on a straight line mean the distribution fits."]
  ],
  nbnote: "The notebook follows the same cast with real code: section 2 covers the counting distributions, section 3 the Poisson process, section 4 the measuring distributions, section 5 the t, χ² and F distributions, and sections 7 and 8 show how to check and fit a distribution (Q–Q plots, maximum likelihood). Because this page has already told the stories, sections 1 to 6 are revision this week: run the cells and move on. Three exercises are the core: 3.1, 3.2 and 3.5. Exercises 3.3 and 3.4 are optional extras, because the formula cards above have already worked through their main numbers.",
  exercises: [
    ["3.1", "Binomial", "Design an acceptance-sampling plan", "Incoming goods inspection"],
    ["3.2", "Poisson", "Staffing a call centre", "Operations"],
    ["3.3", "Normal", "How many shafts are out of tolerance?", "Manufacturing / Six Sigma"],
    ["3.4", "Exponential", "Pump failures in a chemical plant", "Reliability"],
    ["3.5", "Fitting and tail risk", "How big can a claim get?", "Insurance / risk management"]
  ]
});

SVL.predict("u03-p1", { q: "You flip a coin 100 times and count heads. The count follows a binomial distribution. Which smooth curve will its bars resemble most closely?", options: ["A curve that falls steadily from left to right", "A flat line: all counts equally likely", "A bell curve centred on 50", "A curve with two humps, at 0 and at 100"], answer: 2, why: "The number of heads is a sum of 100 small independent contributions (0 or 1 each), and sums of many small independent effects are approximately normal. The next lab shows how good the match is, and when it breaks down." });

/* ------------------------------------------------------------------ formulas */
SVL.formula("u03-bern", {
  title: "How uncertain is a yes-or-no outcome?",
  tex: T`\p{s}{\sigma} \;=\; \sqrt{\,\p{p}{p}\;\p{q}{(1-p)}\,}`,
  say: "the standard deviation of a yes-or-no outcome equals the square root of p times one minus p.",
  parts: [
    ["s", T`\sigma`, "the standard deviation (sigma)", "The typical distance of the outcome, 0 or 1, from its average p. It measures how unpredictable the single try is."],
    ["p", "p", "the chance of a yes", "A number between 0 and 1. It is also the average of the outcome: an 80 % striker scores 0.8 goals per kick on average."],
    ["q", "(1-p)", "the chance of a no", "Whatever is left to make 100 %."]
  ],
  example: T`<p>The 80 % striker: \(\sqrt{0.8 \times 0.2} = \sqrt{0.16} = 0.40\). A coin: \(\sqrt{0.5 \times 0.5} = 0.50\), the largest value possible. A near-certainty with \(p = 0.99\): \(\sqrt{0.99 \times 0.01} = 0.10\).</p>`,
  why: T`<p>The product \(p\,(1-p)\) is largest at \(p = 0.5\): a fifty-fifty try is the most unpredictable one, and a try that almost always ends the same way is barely uncertain at all. This little square root sits inside the margin of error of every survey (week 4).</p>`
});
SVL.formula("u03-binmean", {
  title: "Average and spread of a count of successes",
  tex: T`\begin{gathered} \p{m}{\mu} \;=\; \p{n}{n}\,\p{p}{p} \\[4pt] \p{s}{\sigma} \;=\; \sqrt{\,\p{n}{n}\,\p{p}{p}\,\p{q}{(1-p)}\,} \end{gathered}`,
  say: "the average count equals the number of tries times the chance of a yes; the standard deviation equals the square root of tries times chance of a yes times chance of a no.",
  parts: [
    ["m", T`\mu`, "the average count (mu)", "What you would get in the long run if the same situation were repeated again and again."],
    ["n", "n", "the number of tries", "Tickets sold, parts inspected, patients treated."],
    ["p", "p", "the chance of a yes on each try", "The same for every try."],
    ["q", "(1-p)", "the chance of a no", "Together with p it gives the spread of a single try (see the Bernoulli formula)."],
    ["s", T`\sigma`, "the standard deviation (sigma)", "How far the count typically lands from its average."]
  ],
  example: T`<p>The flight: \(\mu = 180 \times 0.95 = 171\) passengers and \(\sigma = \sqrt{180 \times 0.95 \times 0.05} = \sqrt{8.55} = 2.9\) passengers. The plane's 174 seats lie only about one standard deviation above the average. That is why a full gate is no rare event: it happens on about 11 % of flights.</p>`,
  why: T`<p>The spread grows only with the <i>square root</i> of the number of tries. Sell four times as many tickets for a plane four times as large and the spread merely doubles. Large numbers are relatively more predictable, which is why big airlines, insurers and pharmacies can plan and small ones live dangerously.</p>`
});
SVL.formula("u03-binom", {
  title: "The binomial probability",
  tex: T`\p{pk}{P(X = k)} \;=\; \p{ch}{\binom{n}{k}} \; \p{pp}{p^{\,k}} \; \p{qq}{(1-p)^{\,n-k}}`,
  say: "the probability of exactly k successes in n tries equals the number of ways to choose which k tries succeed, times the probability of k successes, times the probability of n minus k failures.",
  parts: [
    ["pk", "P(X = k)", "probability of exactly k successes", "X is the uncertain count, k a particular number such as 2."],
    ["ch", T`\binom{n}{k}`, "“n choose k”", "The number of different ways to pick which k of the n tries are the successes. For 2 defective parts among 10 there are 45 possible pairs of positions."],
    ["pp", T`p^{\,k}`, "k successes in a row", "p is the success probability of a single try. Independent tries multiply, so k successes have probability p × p × … (k times)."],
    ["qq", T`(1-p)^{\,n-k}`, "the remaining tries all fail", "Each failure has probability 1 − p, and there are n − k of them."]
  ],
  example: T`<p>Ten parts, each defective with probability \(p = 0.1\). Exactly two defective: \(\binom{10}{2} \times 0.1^2 \times 0.9^8 = 45 \times 0.01 \times 0.430 = 0.194\).</p>
<p>Exercise 3.1 uses the same formula for a sampling plan: inspect 80 parts and accept the lot if at most 2 are defective. A good lot (1 % defective) is accepted with probability 0.95, a bad lot (5 % defective) still with probability 0.23.</p>`
});
SVL.formula("u03-geom", {
  title: "First success on try number k",
  tex: T`\p{pk}{P(X = k)} \;=\; \p{f}{(1-p)^{\,k-1}} \; \p{p}{p}`,
  say: "the probability that the first success comes exactly on try k equals the probability of k minus one failures in a row, times the probability of one success.",
  parts: [
    ["pk", "P(X = k)", "probability that try number k is the first success", "X is the uncertain number of tries, k a particular number such as 4."],
    ["f", T`(1-p)^{\,k-1}`, "first, k − 1 failures in a row", "Each failure has probability 1 − p, and independent tries multiply."],
    ["p", "p", "then one success", "The chance of success on a single try, the same every time."]
  ],
  example: T`<p>First six exactly on the fourth roll: three failures, then a six. \((5/6)^3 \times 1/6 = 0.579 \times 0.167 = 0.096\).</p>
<p>Still no six after 12 rolls: all twelve must fail. \((5/6)^{12} = 0.112\), about one player in nine.</p>`,
  why: T`<p>Leave out the final factor and you have the chance of still waiting after k tries, \((1-p)^k\). It shrinks by the same factor with every try, like a steady leak. That constant shrinking is the fingerprint of waiting without memory, and it returns in the exponential distribution.</p>`
});
SVL.formula("u03-pois", {
  title: "The Poisson probability",
  tex: T`\p{pk}{P(X = k)} \;=\; \frac{\p{lk}{\lambda^{k}} \; \p{e}{e^{-\lambda}}}{\p{f}{k!}}`,
  say: "the probability of exactly k events equals lambda to the power k, times e to the minus lambda, divided by k factorial.",
  parts: [
    ["pk", "P(X = k)", "probability of exactly k events", "For example exactly 3 calls in the next minute."],
    ["lk", T`\lambda^{k}`, "lambda to the power k", "λ is the average number of events per interval. Raising it to the power k makes large counts more likely when the average is large."],
    ["e", T`e^{-\lambda}`, "the probability of no event at all", "e ≈ 2.718. This factor is exactly P(X = 0): the larger the average, the less likely an empty interval."],
    ["f", "k!", "k factorial", "1 × 2 × … × k. It grows very fast and makes sure the probabilities of very large counts die away."]
  ],
  example: T`<p>The horse kicks, with \(\lambda = 0.61\) deaths per corps and year. No death: \(e^{-0.61} = 0.543\), so 109 of 200 corps-years are expected to pass without one. Exactly two deaths: \(0.61^2 \times 0.543 / 2 = 0.101\), about 20 corps-years.</p>
<p>A hotline with \(\lambda = 3\) calls a minute. No call in a given minute: \(e^{-3} = 0.050\). Exactly three calls: \(3^3 \times e^{-3} / 3! = 27 \times 0.0498 / 6 = 0.224\). More than six calls: 0.034, about one minute in thirty.</p>`,
  why: T`<p>The Poisson distribution is what the binomial becomes when the number of tries is huge and the success probability tiny: every instant is a “try” at which a call could arrive. Only the product, the average count, survives.</p>`
});
SVL.formula("u03-unif", {
  title: "Probability as a share of the width",
  tex: T`\p{pr}{P(c < X < d)} \;=\; \frac{\p{w}{d - c}}{\p{t}{b - a}}`,
  say: "the probability of landing between c and d equals the width of that stretch divided by the total width.",
  parts: [
    ["pr", "P(c < X < d)", "probability of a value between c and d", "X is the uncertain quantity; c and d mark the stretch you ask about, somewhere between the limits a and b."],
    ["w", "d - c", "the width of the stretch", "How much room the outcomes you ask about take up."],
    ["t", "b - a", "the total width", "The room for everything that can happen: from the lower limit a to the upper limit b."]
  ],
  example: T`<p>A tram every 10 minutes: \(a = 0\), \(b = 10\). Waiting more than 7 minutes: \((10 - 7)/10 = 0.30\). Waiting between 2 and 4 minutes: \((4 - 2)/10 = 0.20\). Waiting exactly 5 minutes: \((5 - 5)/10 = 0\), because a single point has no width.</p>`,
  why: T`<p>The rectangle is \(b - a\) wide and must have area 1, so its height is \(1/(b-a)\): 0.1 per minute here. That height is a density, not a probability. With a tram every half minute the height would be 2 per minute, a density above 1, and nothing would be wrong: only areas have to stay at or below 1.</p>`
});
SVL.formula("u03-z", {
  title: "Standardising: the z-score of a normal value",
  tex: T`\p{z}{z} \;=\; \frac{\p{x}{x} - \p{mu}{\mu}}{\p{s}{\sigma}}`,
  say: "z equals the value minus the mean, divided by the standard deviation.",
  parts: [
    ["z", "z", "the z-score", "The value expressed in standard deviations from the mean. It is all you need to look up a probability on the one standard bell curve."],
    ["x", "x", "the value in question", "For example a tolerance limit."],
    ["mu", T`\mu`, "the mean of the distribution", "Where the bell is centred."],
    ["s", T`\sigma`, "the standard deviation", "How wide the bell is."]
  ],
  example: T`<p>A man of 192 cm, among men with mean 178 cm and standard deviation 7 cm: \(z = (192 - 178)/7 = 2.0\). He is two standard deviations above the average; only 2.3 % of men are taller.</p>
<p>Shafts must measure 25.00 ± 0.05 mm. The lathe produces a mean of 25.01 mm with a standard deviation of 0.02 mm (exercise 3.3). Upper limit: \(z = (25.05 - 25.01)/0.02 = 2.0\), so 2.3 % are too thick. Lower limit: \(z = (24.95 - 25.01)/0.02 = -3.0\), so 0.1 % are too thin. Together 2.4 % of shafts are out of tolerance, almost all of them too thick, because the process is off-centre.</p>`
});
SVL.formula("u03-normpdf", {
  title: "The bell curve itself",
  tex: T`\p{f}{f(x)} \;=\; \p{c}{\frac{1}{\sigma\sqrt{2\pi}}} \; \p{e}{e}^{\,-\frac{1}{2}\,\p{z}{\left(\frac{x-\mu}{\sigma}\right)^{2}}}`,
  say: "the height of the curve at x equals a constant, times e to the power of minus one half times the squared z-score.",
  parts: [
    ["f", "f(x)", "the height of the curve at the value x", "A density. Heights compare how likely neighbouring values are; areas give probabilities."],
    ["z", T`\left(\frac{x-\mu}{\sigma}\right)^{2}`, "the squared z-score", "How many standard deviations x lies from the mean, squared. Squaring makes left and right equal (the curve is symmetric) and punishes large distances far more than small ones."],
    ["e", "e", "e to a negative power", "e ≈ 2.718. A negative exponent means: the further out, the smaller. Because the distance is squared, the curve first falls gently and then plunges. That gives the bell its shape."],
    ["c", T`\frac{1}{\sigma\sqrt{2\pi}}`, "the constant in front", "It does not change the shape. It scales the height so that the total area under the curve is exactly 1, that is 100 %."]
  ],
  example: T`<p>Heights with \(\mu = 178\) and \(\sigma = 7\). At the mean the z-score is 0 and the height is \(1/(7 \times 2.507) = 0.057\) per cm: about 5.7 % of men fall into a band of 1 cm around the average.</p>
<p>One standard deviation out, at 185 cm, the curve has dropped to 61 % of its peak; two out, at 192 cm, to 14 %; three out, at 199 cm, to 1 %.</p>`,
  why: T`<p>You will almost never calculate with this formula; software and the 68–95–99.7 rule do the work. It is worth reading once, because it shows where the thin tails come from: the squared distance sits in the exponent.</p>`
});
SVL.formula("u03-exp", {
  title: "Waiting longer than t",
  tex: T`\p{pt}{P(T > t)} \;=\; \p{e}{e}^{\,-\p{lam}{\lambda}\,\p{t}{t}}`,
  say: "the probability of waiting longer than t equals e to the power minus lambda times t.",
  parts: [
    ["pt", "P(T > t)", "probability that the wait exceeds t", "T is the uncertain waiting time; t is a specific duration. For a glass or a machine, this is the probability of surviving beyond t."],
    ["e", "e", "the number 2.718…", "The natural base of steady decay."],
    ["lam", T`\lambda`, "the rate", "Events per unit of time. The average wait is 1/λ: a glass that lasts 200 days on average has λ = 1/200 per day."],
    ["t", "t", "the duration asked about", "In the same time unit as the rate."]
  ],
  example: T`<p>A glass with an average life of 200 days: \(\lambda = 1/200\). It survives 100 days with probability \(e^{-100/200} = e^{-0.5} = 0.61\) and a full 200 days with probability \(e^{-1} = 0.37\).</p>
<p>So most glasses (63 %) break <i>before</i> the “average” lifetime. The mean of a lopsided distribution is not the typical value. The half-way point, where \(e^{-\lambda t} = 0.5\), comes at \(t = 0.69/\lambda\): 139 days.</p>
<p>Exercise 3.4 applies the same formula to a pump with a mean time between failures of 400 days: it runs 100 days without failure with probability \(e^{-0.25} = 0.78\).</p>`
});
SVL.formula("u03-memory", {
  title: "No memory",
  tex: T`\p{c}{P(T > s + t \mid T > s)} \;=\; \p{u}{P(T > t)}`,
  say: "the probability of lasting a further t, given that it has already lasted s, equals the probability that a brand-new one lasts t.",
  parts: [
    ["c", T`P(T > s + t \mid T > s)`, "the left side: the survivors", "Read the upright bar as “given that”. Among the items that have already lasted for a time s, the share that lasts a further t."],
    ["u", "P(T > t)", "the right side: the newcomers", "The share of brand-new items that lasts t. The time already served, s, has dropped out."]
  ],
  example: T`<p>A glass lasts 200 days on average. A new glass survives the next 100 days with probability \(e^{-100/200} = 0.61\). A glass that has already survived two years survives the next 100 days with probability 0.61 as well, and its expected remaining life is still 200 days.</p>`,
  why: T`<p>It follows from the formula above: \(e^{-\lambda (s+t)}\) divided by \(e^{-\lambda s}\) leaves \(e^{-\lambda t}\). The exponential is the only distribution for continuous time with this property; the geometric is the only one for separate tries. A practical consequence: replacing old but working glasses “as a precaution” achieves nothing. For tyres it saves lives.</p>`
});
SVL.formula("u03-gamma", {
  title: "Average and spread of a total waiting time",
  tex: T`\begin{gathered} \p{T}{T} \;=\; \p{w}{W_1 + W_2 + \dots + W_k} \\[4pt] \p{m}{\mu = k\,\theta} \qquad \p{s}{\sigma = \sqrt{k}\;\theta} \end{gathered}`,
  say: "the total wait T is the sum of k single waits; its average is k times theta, and its standard deviation is the square root of k times theta.",
  parts: [
    ["T", "T", "the total waiting time", "The time until the k-th event has happened."],
    ["w", T`W_1 + \dots + W_k`, "k single waits, one after the other", "Each is exponential with the same average θ (theta) and independent of the others."],
    ["m", T`\mu = k\,\theta`, "the average of the total", "Averages simply add up: k waits of θ each."],
    ["s", T`\sigma = \sqrt{k}\;\theta`, "the standard deviation of the total", "Spreads do not add up; their squares (the variances) do. So the spread grows only with the square root of k."]
  ],
  example: T`<p>Three fish at 30 minutes each: average \(3 \times 30 = 90\) minutes, spread \(\sqrt{3} \times 30 = 52\) minutes. Twelve fish: average 360 minutes, spread \(\sqrt{12} \times 30 = 104\) minutes.</p>
<p>The wait for one fish varies by 100 % of its average, the wait for three by 58 %, the wait for twelve by 29 %.</p>`,
  why: T`<p>This is the square-root law again, the same one as in the binomial formula: totals of many independent parts are relatively steadier than the parts. Week 4 builds the whole theory of samples on it.</p>`
});
SVL.formula("u03-beta", {
  title: "The beta curve",
  tex: T`\p{f}{f(x)} \;\p{pr}{\propto}\; \p{h}{x^{\,a-1}} \; \p{m}{(1-x)^{\,b-1}}`,
  say: "the height of the curve at x is proportional to x to the power a minus one, times one minus x to the power b minus one.",
  parts: [
    ["f", "f(x)", "the height of the curve at the candidate share x", "x is one possible value of the unknown share, between 0 and 1. The higher the curve, the more plausible that value."],
    ["pr", T`\propto`, "“is proportional to”", "Equal up to a fixed factor that makes the total area 1. The factor does not change the shape."],
    ["h", T`x^{\,a-1}`, "the hits speak", "With a − 1 hits observed, this is the chance of that many hits in a row if the true rate were x. It pulls the curve towards high rates."],
    ["m", T`(1-x)^{\,b-1}`, "the misses speak", "The chance of b − 1 misses in a row if the true rate were x. It pulls the curve towards low rates."]
  ],
  example: T`<p>Seven hits and three misses, so \(a = 8\) and \(b = 4\). Compare three candidate hit rates. At \(x = 0.7\): \(0.7^7 \times 0.3^3 = 0.00222\). At \(x = 0.5\): \(0.5^7 \times 0.5^3 = 0.00098\). At \(x = 0.9\): \(0.9^7 \times 0.1^3 = 0.00048\).</p>
<p>A 70 % shooter is therefore about 2.3 times as plausible as a 50 % shooter and about 4.6 times as plausible as a 90 % shooter. The average of the curve is \(a/(a+b) = 8/12 = 67\,\%\), slightly below the observed 70 %, because the flat starting assumption pulls it gently towards 50 %.</p>`,
  why: T`<p>Look at the two factors: they are the binomial formula with the roles reversed. The binomial asks: given the rate, how likely is each count? The beta asks: given the count, how plausible is each rate? This turn-around is the core idea of week 12.</p>`
});
SVL.formula("u03-lnorm", {
  title: "Typical value and average drift apart",
  tex: T`\begin{gathered} \p{med}{\text{median}} \;=\; e^{\,\p{mu}{\mu}} \\[4pt] \p{mean}{\text{mean}} \;=\; e^{\,\p{mu}{\mu} \,+\, \p{s}{\sigma^{2}}/2} \end{gathered}`,
  say: "the median equals e to the power mu; the mean equals e to the power mu plus half of sigma squared.",
  parts: [
    ["mu", T`\mu`, "the average of the logarithms", "Take the natural logarithm of every value and average the results. Raising e to that power brings you back to the original scale."],
    ["s", T`\sigma^{2}`, "the variance of the logarithms", "How strongly the values differ in percentage terms. With σ = 1, about 68 % of the values lie within a factor of 2.7 of the median."],
    ["med", T`\text{median}`, "the typical value", "Half of the values lie below it, half above."],
    ["mean", T`\text{mean}`, "the average", "It lies above the median by the factor e to the power σ²/2, because the long right tail pulls it up."]
  ],
  example: T`<p>Order sizes with a median of 400 and \(\sigma = 1\). Mean: \(400 \times e^{0.5} = 400 \times 1.65 = 659\). Only 31 % of all orders are larger than the “average order”. The largest 10 % of orders (those above 1,441) bring in 39 % of the volume.</p>
<p>With \(\sigma = 1.5\) the mean is 3.1 times the median, and the top 10 % bring in 59 %.</p>`,
  why: T`<p>A wide lognormal distribution is the mathematics behind the “80/20 rule”: when percentage differences are large, a small share of customers, cities or claims accounts for most of the total.</p>`
});
SVL.formula("u03-t", {
  title: "The t value",
  tex: T`\p{t}{t} \;=\; \frac{\p{xb}{\bar{x}} - \p{mu}{\mu}}{\p{s}{s} \,/\, \p{n}{\sqrt{n}}}`,
  say: "t equals the sample average minus the target, divided by the estimated standard error, which is the sample standard deviation divided by the square root of n.",
  parts: [
    ["t", "t", "the t value", "How far the sample average lies from the target, counted in estimated standard errors."],
    ["xb", T`\bar{x}`, "the average of your sample (“x bar”)", "For example the mean of four measurements."],
    ["mu", T`\mu`, "the target or true mean you compare with", "The value the average should have if nothing unusual is going on."],
    ["s", "s", "the standard deviation of your sample", "The rubber ruler. It is calculated from the same few values and is therefore itself uncertain."],
    ["n", T`\sqrt{n}`, "the square root of the sample size", "An average of n values is √n times steadier than a single value (week 4)."]
  ],
  example: T`<p>A brewery aims at 5.00 % alcohol. Four bottles of a batch measure 5.10, 5.30, 5.20 and 5.40 %. Average 5.25, standard deviation 0.129, so the estimated standard error is \(0.129/\sqrt{4} = 0.065\) and \(t = (5.25 - 5.00)/0.065 = 3.87\).</p>
<p>On the bell curve, a value of 3.87 or beyond in either direction would be a one-in-9,000 event: overwhelming evidence that the batch is off. On the t curve with 3 degrees of freedom it has a probability of 3 %: noteworthy, not overwhelming. Four bottles cannot carry more than that.</p>`
});
SVL.formula("u03-chi2", {
  title: "A sum of squared misses",
  tex: T`\p{q}{Q} \;=\; \p{z}{Z_1^{\,2} + Z_2^{\,2} + \dots + Z_k^{\,2}}`,
  say: "Q is the sum of k squared independent z-scores.",
  parts: [
    ["q", "Q", "the total squared miss", "One number that sums up how far a whole set of values lies from where it should be."],
    ["z", T`Z_1^{\,2} + \dots + Z_k^{\,2}`, "k squared z-scores", "Each Z is one miss, measured in its own standard deviations. Squaring removes the sign and stresses large misses. The number of squares added, k, is called the degrees of freedom."]
  ],
  example: T`<p>The dartboard, \(k = 2\). A dart lands 1.5 standard deviations to the right and 2 standard deviations too high: \(Q = 1.5^2 + 2^2 = 6.25\). That is beyond 5.99, the value that only 5 % of darts exceed: a poor throw even by this player's standards. Its distance from the centre is \(\sqrt{6.25} = 2.5\) standard deviations.</p>`,
  why: T`<p>On average each squared z-score contributes 1, so the average of Q is simply k. A total far above k signals that the misses are larger than chance alone would produce. Every chi-square test rests on this.</p>`
});
SVL.formula("u03-F", {
  title: "A ratio of two variances",
  tex: T`\p{F}{F} \;=\; \frac{\p{a}{s_1^{\,2}}}{\p{b}{s_2^{\,2}}}`,
  say: "F equals the variance of the first sample divided by the variance of the second.",
  parts: [
    ["F", "F", "the ratio", "Near 1 if both spreads are the same. Far above 1 if the first sample varies more."],
    ["a", T`s_1^{\,2}`, "the variance of the first sample", "The squared standard deviation of baker A's loaves. Its degrees of freedom are the number of loaves minus one."],
    ["b", T`s_2^{\,2}`, "the variance of the second sample", "The same for baker B."]
  ],
  example: T`<p>Baker A's six loaves have a standard deviation of 14 g, baker B's six loaves one of 8 g. \(F = 14^2 / 8^2 = 196/64 = 3.06\).</p>
<p>With 5 and 5 degrees of freedom, a ratio of 3.06 or more turns up in 12 % of contests between two equally consistent bakers (in 24 % if you had not said beforehand which baker you expected to be worse). Six loaves each allow no verdict.</p>`,
  why: T`<p>Each variance, divided by the true variance, is a chi-square quantity divided by its degrees of freedom. F is therefore a ratio of two chi-squares. The three distributions of this part are one family, and all three descend from the bell curve.</p>`
});

/* ================================================================== labs */

/* ------------------------------------------------------------------ the idea: a pattern appears */
const NS = [1, 3, 10, 30, 100, 300, 1000, 3000, 10000, 30000];
SVL.lab("u03-emerge", {
  title: "From single answers to a pattern",
  lead: T`A hotline records how long each caller waited on hold. Start with a single caller, then move the slider to the right and ask more and more of them.`,
  controls: [
    O("kind", "What is recorded", [["wait", "minutes on hold"], ["count", "calls per minute"]], "wait", { seg: true }),
    R("k", "Callers asked", 0, 9, 1, 0, { fmt: v => fmt(NS[v], 0) }),
    R("thr", "How many waited at most … minutes?", 0, 12, 0.5, 4, { fmt: v => fmt(v, 1) + " min" }),
    B("again", "Draw a new group", { again: true })],
  plots: [{ id: "main", height: 280, label: "Recorded values as bars, and the distribution they settle to" }],
  stats: [["n", "Asked or observed"], ["obs", "At or below the threshold, in this group"], ["th", "At or below the threshold, in the distribution"]],
  on: { kind(L) {
    const w = L.s.kind === "wait"; L.ctl.k.relabel({ label: w ? "Callers asked" : "Minutes observed", value: L.s.k });
    L.ctl.thr.relabel(w ? { label: "How many waited at most … minutes?", min: 0, max: 12, step: 0.5, value: 4, fmt: v => fmt(v, 1) + " min" } : { label: "In how many minutes did at most … calls arrive?", min: 0, max: 10, step: 1, value: 3, fmt: v => fmt(v, 0) + " calls" });
  } },
  sim(L) { const r = L.rng; L.data = { wait: S.range(30000, () => r.gamma(2, 1.5)), count: S.range(30000, () => r.pois(3)) }; },
  draw(L) {
    const n = NS[L.s.k], w = L.s.kind === "wait", P = L.P.main, thr = L.s.thr; let obs, th;
    if (w) {
      const x = L.data.wait.slice(0, n), hi = 12, h = S.hist(x, 0, hi, n < 1000 ? 24 : 48), dens = h.counts.map(c => c / (n * h.width)), mids = h.counts.map((_, i) => (h.edges[i] + h.edges[i + 1]) / 2);
      P.begin([0, hi], [0, Math.max(0.3, ...dens) * 1.12], { xlabel: "minutes on hold", yaxis: false, grid: false });
      P.bars(mids, dens, { w: h.width, color: "blue", alpha: mids.map(m => (m <= thr ? 0.8 : 0.32)), radius: 2 });
      if (n <= 100) x.forEach(v => P.seg(v, 0, v, P.yd[1] * 0.045, { color: "ink", width: 1.5 }));
      P.fn(v => D.gamma.pdf(v, 2, 1.5), 0, hi, { color: "orange", width: 2.5 }).vline(thr, { label: "at most " + fmt(thr, 1) + " min", left: thr > 8 });
      obs = x.filter(v => v <= thr).length / n; th = D.gamma.cdf(thr, 2, 1.5);
      P.legend([{ label: n === 1 ? "the one caller asked" : "the " + fmt(n, 0) + " callers asked", color: "blue", kind: "rect" }, { label: "the distribution: the shape the bars settle to", color: "orange" }]);
      P.hover(hv => ({ x: hv.x, title: fmt(hv.x, 1) + " minutes", rows: [["of this group waited at most this long", pct(x.filter(v => v <= hv.x).length / n, 0), "blue"], ["the distribution says", pct(D.gamma.cdf(hv.x, 2, 1.5), 1), "orange"]] }));
    } else {
      const x = L.data.count.slice(0, n), ks = S.range(12), cnt = new Array(12).fill(0), t = Math.round(thr); x.forEach(v => { if (v < 12) cnt[v]++; });
      const sh = cnt.map(c => c / n), pm = ks.map(k => D.pois.pmf(k, 3));
      P.begin([-0.7, 11.7], [0, Math.max(0.3, ...sh) * 1.12], { xlabel: "calls arriving in one minute", ylabel: "share of minutes", yfmt: pc, xticks: ks });
      P.bars(ks, sh, { w: 1, color: "blue", alpha: ks.map(k => (k <= t ? 0.8 : 0.32)) }).dots(ks, pm, { color: "orange", shape: "square", r: 4.5 }).vline(t + 0.5, { label: "at most " + t + " calls", left: t > 6 });
      obs = x.filter(v => v <= t).length / n; th = D.pois.cdf(t, 3);
      P.legend([{ label: n === 1 ? "the one minute observed" : "the " + fmt(n, 0) + " minutes observed", color: "blue", kind: "rect" }, { label: "the distribution: where the bars settle", color: "orange", kind: "square" }]);
      P.hover(hv => { const k = Math.round(hv.x); if (k < 0 || k > 11) return null; return { x: k, title: k + " calls in the minute", rows: [["share of the observed minutes", pct(sh[k], 1), "blue"], ["the distribution says", pct(pm[k], 1), "orange"]] }; });
    }
    L.set("n", fmt(n, 0)); L.set("obs", pct(obs, n >= 1000 ? 1 : 0)); L.set("th", pct(th, 1));
    const what = w ? "callers" : "minutes", gap = Math.abs(obs - th) * 100;
    L.say(n === 1 ? "One " + (w ? "caller" : "minute") + ", one bar. There is no pattern to see, and the share at or below the threshold can only be 0 % or 100 %. Move the first slider to the right."
      : n <= 100 ? "With " + n + " " + what + " a rough shape appears, but it is still mostly luck: " + pct(obs, 0) + " of this group lie at or below the threshold, against " + pct(th, 1) + " in the distribution. Press “Draw a new group” a few times and watch the bars jump."
      : n <= 3000 ? "The bars are closing in on the orange " + (w ? "line" : "squares") + ". At or below the threshold: " + pct(obs, 1) + " in this group, " + pct(th, 1) + " in the distribution."
      : "The bars have settled. In this group " + pct(obs, 1) + " lie at or below the threshold; the distribution says " + pct(th, 1) + ", a difference of " + fmt(gap, 1) + " percentage points. That limit shape <b>is</b> the distribution: what the bars become when the data never run out.");
  },
  read: T`<p>Each bar shows what share of the recorded values fell into that range. For the waiting times the bars are scaled so that their total area is 1, and the short ticks along the bottom are the single callers (shown while there are at most 100). The orange line or squares are the distribution itself.</p>`,
  tryit: ["Go from 1 caller to 10, 100, 1,000 and 30,000. From which point on would you trust the shape?", "Stay at 30 callers and press “Draw a new group” ten times. How much does the share at or below the threshold change?", "Switch to “calls per minute”: the same idea for a count. The pattern is now a set of bars instead of a curve."],
  shows: T`<p>A distribution is the stable pattern behind single, unpredictable values: the shape the data settle to as you collect more and more of them. A small sample only hints at it.</p>`
});

/* ------------------------------------------------------------------ 1 Bernoulli: one penalty kick */
SVL.lab("u03-penalty", {
  title: "One kick at a time",
  lead: T`The striker has a fixed chance of scoring. Let her shoot, and watch what one try, ten tries and a few hundred tries can tell you about that chance.`,
  controls: [R("p", "Her true chance of scoring", 0.05, 0.95, 0.05, 0.8, { fmt: v => pct(v, 0), sim: true }), B("one", "Take one kick", { primary: true }), B("many", "Take 100 kicks"), B("again", "Start over", { again: true })],
  plots: [{ id: "strip", height: 76, title: "The last 30 kicks", span: true, label: "The last 30 kicks as filled and hollow circles" }, { id: "bars", height: 200, title: "The distribution of a single kick" }, { id: "run", height: 200, title: "Share of goals so far" }],
  cols: 2,
  stats: [["n", "Kicks taken"], ["g", "Goals"], ["sh", "Share of goals"], ["sd", "Standard deviation of one kick"]],
  sim(L) { L.data = { k: [] }; },
  actions: { one(L) { L.data.k.push(L.rng.bern(L.s.p)); }, many(L) { for (let i = 0; i < 100; i++) L.data.k.push(L.rng.bern(L.s.p)); } },
  draw(L) {
    const k = L.data.k, n = k.length, p = L.s.p, g = S.sum(k), St = L.P.strip, Bp = L.P.bars, Rn = L.P.run;
    St.begin([0.2, 30.8], [0, 1], { xaxis: false, yaxis: false, grid: false, ml: 6, mr: 6 });
    if (!n) St.text(15.5, 0.5, "No kick yet. Press “Take one kick”.", { align: "center", dy: 4 });
    else {
      const last = k.slice(-30), xs = last.map((_, i) => i + 1), r = S.clamp(St.pw / 30 / 2 - 1.5, 3, 7), gx = xs.filter((_, i) => last[i] === 1), mx = xs.filter((_, i) => last[i] === 0);
      St.dots(gx, gx.map(() => 0.58), { color: "blue", r }).dots(mx, mx.map(() => 0.58), { color: "ink2", r: r - 0.5, hollow: true });
      St.text(xs.length, 0.58, "latest", { align: "center", dy: r + 15, size: 11 });
    }
    St.legend([{ label: "goal (counted as 1)", color: "blue", kind: "circle" }, { label: "no goal (counted as 0)", color: "ink2", kind: "ring" }]);
    Bp.begin([-0.6, 1.6], [0, 1.1], { xticks: [0, 1], xnames: ["0 = no goal", "1 = goal"], yfmt: pc, yticks: [0, 0.25, 0.5, 0.75, 1], ylabel: "probability" });
    Bp.bars([0, 1], [1 - p, p], { w: 0.55, color: "blue", alpha: [0.45, 0.9] });
    Bp.text(0, 1 - p, pct(1 - p, 0), { align: "center", dy: -7, weight: 600, color: "ink" }).text(1, p, pct(p, 0), { align: "center", dy: -7, weight: 600, color: "ink" });
    Bp.hover(h => { const x = Math.round(h.x); if (x !== 0 && x !== 1) return null; return { x, title: x ? "goal" : "no goal", rows: [["probability", pct(x ? p : 1 - p, 0), "blue"]] }; });
    Rn.begin([1, Math.max(30, n)], [0, 1], { xlabel: "kicks taken", yfmt: pc, yticks: [0, 0.25, 0.5, 0.75, 1] });
    Rn.hline(p, { color: "orange" });
    let run = [];
    if (n) { let c = 0; run = k.map((v, i) => (c += v) / (i + 1)); Rn.line(S.range(n, i => i + 1), run, { color: "blue" }).dots([n], [run[n - 1]], { color: "blue", r: 4 }); }
    Rn.legend([{ label: "share of goals after each kick", color: "blue" }, { label: "her true chance", color: "orange", kind: "dash" }]);
    Rn.hover(h => { const i = Math.round(h.x); if (i < 1 || i > n) return null; return { x: i, title: "after " + i + (i === 1 ? " kick" : " kicks"), rows: [["share of goals", pct(run[i - 1], 0), "blue"], ["her true chance", pct(p, 0), "orange"]], pts: [[i, run[i - 1]]] }; });
    L.set("n", fmt(n, 0)); L.set("g", fmt(g, 0)); L.set("sh", n ? pct(g / n, n >= 100 ? 1 : 0) : "–"); L.set("sd", fmt(Math.sqrt(p * (1 - p)), 2));
    const lastK = n ? k[n - 1] : null;
    L.say(!n ? "Before the kick, the two bars are all there is to know: a goal with probability " + pct(p, 0) + ", no goal with probability " + pct(1 - p, 0) + "."
      : n === 1 ? "One kick: " + (lastK ? "goal" : "no goal") + ". Judged by this single try she would be a " + (lastK ? "100 %" : "0 %") + " striker. One Bernoulli try says almost nothing about the chance behind it."
      : n < 30 ? n + " kicks, " + g + (g === 1 ? " goal" : " goals") + ": a share of " + pct(g / n, 0) + ", while her true chance is " + pct(p, 0) + ". With so few kicks the share is still mostly luck."
      : "After " + fmt(n, 0) + " kicks the share of goals is " + pct(g / n, 1) + ", " + fmt(Math.abs(g / n - p) * 100, 1) + " percentage points away from her true chance. Each single kick stays as unpredictable as ever; their average does not.");
  },
  read: T`<p>Top: her latest kicks, oldest on the left. Bottom left: the complete distribution of one kick, which is just two bars. Bottom right: the share of goals after each kick, compared with her true chance.</p>`,
  tryit: ["Take five single kicks. How often would you have guessed her true chance correctly from them?", "Take 100 kicks several times. How close does the share get?", "Set the chance to 50 %, then to 95 %. In which case is the next kick harder to predict? Compare the standard deviation."],
  shows: T`<p>A Bernoulli try has two outcomes and one setting. A single try is nearly uninformative; only many tries reveal the chance behind them. The uncertainty of one try is largest at 50 %.</p>`
});

/* ------------------------------------------------------------------ 2 binomial: the overbooked flight */
SVL.lab("u03-overbook", {
  title: "The overbooked flight",
  lead: T`The plane has 174 seats. Choose how many tickets the airline sells and how reliably passengers turn up. Each ticket is one yes-or-no try.`,
  controls: [R("n", "Tickets sold", 174, 195, 1, 180, { sim: true }), R("p", "Chance that a passenger turns up", 0.85, 0.99, 0.01, 0.95, { fmt: v => pct(v, 0), sim: true }), B("again", "Simulate another year", { again: true })],
  plots: [{ id: "main", height: 250, title: "How many passengers turn up? Exact probabilities" }, { id: "year", height: 170, title: "One year of this flight: 365 simulated departures" }],
  stats: [["m", "Expected at the gate"], ["sd", "Standard deviation"], ["pb", "Chance that someone is left behind"], ["empty", "Empty seats per flight, on average"]],
  sim(L) { const r = L.rng; L.data = S.range(365, () => r.binom(L.s.n, L.s.p)); },
  draw(L) {
    const { n, p } = L.s, seats = 174, m = n * p, sd = Math.sqrt(n * p * (1 - p)), P = L.P.main;
    const lo = Math.max(0, Math.floor(Math.min(m - 4.5 * sd, seats - 4))), hi = Math.min(n, Math.max(Math.ceil(m + 4.5 * sd), seats + 3)), ks = S.range(hi - lo + 1, i => lo + i), ps = ks.map(k => D.binom.pmf(k, n, p));
    P.begin([lo - 0.7, hi + 0.7], [0, Math.max(...ps) * 1.2], { xlabel: "passengers at the gate", ylabel: "probability", yfmt: pc });
    P.bars(ks, ps, { w: 1, color: ks.map(k => (k > seats ? "orange" : "blue")), alpha: 0.9 }).vline(seats + 0.5, { label: "174 seats", left: true });
    P.legend([{ label: "everyone gets a seat", color: "blue", kind: "rect" }, { label: "more passengers than seats", color: "orange", kind: "rect" }]);
    P.hover(h => { const k = Math.round(h.x); if (k < lo || k > hi) return null; return { x: k, title: k + " passengers turn up", rows: [["probability", pct(D.binom.pmf(k, n, p), 1), k > seats ? "orange" : "blue"], ["this many or fewer", pct(D.binom.cdf(k, n, p), 1)], [k > seats ? "left behind" : "empty seats", String(Math.abs(seats - k))]] }; });
    let empty = 0, bumped = 0; for (let k = 0; k <= n; k++) { const q = D.binom.pmf(k, n, p); empty += Math.max(0, seats - k) * q; bumped += Math.max(0, k - seats) * q; }
    const pb = n > seats ? D.binom.sf(seats, n, p) : 0, d = L.data, Y = L.P.year, days = S.range(365, i => i + 1), ok = days.filter(i => d[i - 1] <= seats), bad = days.filter(i => d[i - 1] > seats);
    Y.begin([0, 366], [Math.min(seats - 3, S.min(d) - 1), Math.max(seats + 3, S.max(d) + 1)], { xlabel: "day of the year", ylabel: "passengers at the gate", ml: P.m.l });
    Y.hline(seats + 0.5, { color: "ink" }).dots(ok, ok.map(i => d[i - 1]), { color: "blue", r: 2.6, alpha: 0.7, ring: false }).dots(bad, bad.map(i => d[i - 1]), { color: "orange", shape: "diamond", r: 4.5 });
    Y.legend([{ label: "a seat for everyone", color: "blue", kind: "dot" }, { label: "passengers left behind", color: "orange", kind: "diamond" }, { label: "174 seats", color: "ink", kind: "dash" }]);
    Y.hover(h => { const i = Math.round(h.x); if (i < 1 || i > 365) return null; const v = d[i - 1]; return { x: i, title: "day " + i, rows: [["passengers at the gate", String(v), v > seats ? "orange" : "blue"], [v > seats ? "left behind" : "empty seats", String(Math.abs(seats - v))]], pts: [[i, v, v > seats ? "orange" : "blue"]] }; });
    L.set("m", fmt(m, 1)); L.set("sd", fmt(sd, 1)); L.set("pb", pb < 0.0005 && pb > 0 ? "< 0.1 %" : pct(pb, 1)); L.set("empty", fmt(empty, 1));
    L.say(n === seats ? "With exactly 174 tickets nobody can ever be left behind, but on average " + fmt(empty, 1) + " seats fly empty. That is the price of certainty."
      : "With " + n + " tickets, " + fmt(m, 1) + " passengers turn up on average, give or take " + fmt(sd, 1) + ". Someone is left behind on " + pct(pb, 1) + " of flights; in this simulated year that happened on " + bad.length + " of 365 days. On average " + fmt(empty, 1) + " seats stay empty and " + fmt(bumped, 2) + " passengers per flight cannot board.");
  },
  read: T`<p>Top: one bar for each possible number of passengers at the gate; its height is the probability of exactly that number. Orange bars are the cases with more passengers than seats. Bottom: 365 simulated departures, one dot per day.</p>`,
  tryit: ["Find the number of tickets at which someone is left behind on fewer than 1 % of flights. How many seats does that leave empty on average?", "Keep 180 tickets and lower the turn-up chance to 90 %. What happens to the two kinds of cost?", "Look at the lower chart. Do the overbooked days come at regular intervals?"],
  shows: T`<p>The binomial distribution turns “each passenger turns up with 95 %” into a complete forecast for the gate. The average alone would say “171, so 180 tickets are safe”; the spread shows the risk.</p>`
});

/* ------------------------------------------------------------------ 3 geometric: waiting for a six */
const SCENES = [["6", "a six on a die (1 in 6)", "rolls"], ["2", "heads on a coin (1 in 2)", "flips"], ["20", "a rare marker (1 patient in 20)", "patients"], ["37", "your number at roulette (1 in 37)", "spins"]];
SVL.lab("u03-six", {
  title: "Waiting for the first success",
  lead: T`One game: try again and again until it works, and note how many tries it took. Then play many games and look at the pile of results.`,
  controls: [O("m", "You are waiting for", SCENES.map(s => [s[0], s[1]]), "6", { sim: true }), B("one", "Play one game", { primary: true }), B("many", "Play 500 games"), B("again", "Start over", { again: true })],
  plots: [{ id: "rolls", height: 70, title: "The latest game, try by try", label: "The tries of the latest game as squares; the filled square is the success" }, { id: "hist", height: 250, title: "How many tries did the games take?" }],
  stats: [["n", "Games played"], ["avg", "Average tries per game"], ["max", "Longest game"], ["late", "Games longer than twice the average"]],
  sim(L) { L.data = { games: [], last: null }; },
  play(L) { const m = +L.s.m, r = L.rng, seq = []; for (;;) { const f = 1 + r.int(m); seq.push(f); if (f === m || seq.length >= 5000) break; } L.data.games.push(seq.length); L.data.last = seq; },
  actions: { one(L) { L.def.play(L); }, many(L) { for (let i = 0; i < 500; i++) L.def.play(L); } },
  draw(L) {
    const m = +L.s.m, p = 1 / m, sc = SCENES.find(s => s[0] === L.s.m), unit = sc[2], g = L.data.games, n = g.length, last = L.data.last, Sq = L.P.rolls, H = L.P.hist;
    const len = last ? last.length : 0, cap = Math.max(12, len);
    Sq.begin([0.3, cap + 0.7], [0, 1], { xaxis: false, yaxis: false, grid: false, ml: 6, mr: 6 });
    if (!len) Sq.text((cap + 1) / 2, 0.5, "No game yet. Press “Play one game”.", { align: "center", dy: 4 });
    else {
      const r = S.clamp(Sq.pw / cap / 2 - 1.5, 1.5, 11), xs = S.range(len, i => i + 1), fail = xs.slice(0, -1);
      Sq.dots(fail, fail.map(() => 0.5), { color: "ink2", shape: "square", r, hollow: r >= 3, ring: false, alpha: 0.7 }).dots([len], [0.5], { color: "blue", shape: "square", r: Math.max(r, 3) });
      if (m === 6 && r >= 8) last.forEach((f, i) => Sq.text(i + 1, 0.5, String(f), { align: "center", dy: 4, size: 11.5, weight: 600, color: i === len - 1 ? "surface" : "ink2", halo: false }));
    }
    Sq.legend([{ label: "a try that failed", color: "ink2", kind: "box" }, { label: "the success that ends the game", color: "blue", kind: "square" }]);
    const xmax = Math.max(8, Math.min(150, Math.ceil(Math.log(0.004) / Math.log(1 - p)))), ks = S.range(xmax, i => i + 1), cnt = new Array(xmax + 1).fill(0); g.forEach(v => { if (v <= xmax) cnt[v]++; });
    const sh = ks.map(k => (n ? cnt[k] / n : 0)), pm = ks.map(k => D.geom.pmf(k, p));
    H.begin([0.3, xmax + 0.7], [0, Math.max(p, ...sh) * 1.2], { xlabel: unit + " needed until the first success", ylabel: "share of games", yfmt: pc });
    H.bars(ks, sh, { w: 1, color: "blue", alpha: 0.6 }).dots(ks, pm, { color: "orange", shape: "square", r: xmax > 60 ? 2.2 : 3.6, ring: xmax <= 60 }).vline(m, { label: "average: " + m, color: "ink" });
    H.legend([{ label: "your games", color: "blue", kind: "rect" }, { label: "geometric formula", color: "orange", kind: "square" }]);
    H.hover(h => { const k = Math.round(h.x); if (k < 1 || k > xmax) return null; return { x: k, title: "success on try " + k, rows: [["share of your games", n ? pct(sh[k - 1], 1) : "–", "blue"], ["formula", pct(pm[k - 1], 1), "orange"], ["still waiting after " + k + " tries", pct(Math.pow(1 - p, k), 1)]] }; });
    const late = n ? g.filter(v => v > 2 * m).length / n : 0;
    L.set("n", fmt(n, 0)); L.set("avg", n ? fmt(S.mean(g), 1) : "–"); L.set("max", n ? fmt(S.max(g), 0) + " " + unit : "–"); L.set("late", n ? pct(late, 0) : "–");
    L.say(!n ? "Choose what you are waiting for and play. The squares on top show the tries of the latest game; the chart collects the lengths of all games."
      : "The latest game took " + len + " " + (len === 1 ? unit.slice(0, -1) : unit) + ". " + (n < 30 ? "Play more games to see the pattern: the formula (orange) says that a success on the very first try is the single most likely outcome, even though the average is " + m + "."
        : "After " + fmt(n, 0) + " games the average is " + fmt(S.mean(g), 1) + " (formula: " + m + "). The single most likely game length is 1, yet " + pct(late, 0) + " of the games dragged on beyond " + 2 * m + " tries (formula: " + pct(Math.pow(1 - p, 2 * m), 0) + "); the longest took " + S.max(g) + "."));
  },
  read: T`<p>Top: the latest game, one square per try; the filled square is the success. Bottom: one bar for each possible game length, showing the share of your games that took exactly that many tries. The orange squares are the geometric formula.</p>`,
  tryit: ["Play ten single games of “a six on a die” and write down the lengths. Does the list look the way you expected?", "Play 500 games. Which game length is the most common? Why is it not 6?", "Switch to the rare marker. The average is 20 patients; how long was the unluckiest search?"],
  shows: T`<p>Waiting for a success with a constant chance gives a pile that is highest at 1 and shrinks by the same factor at every step. The average wait is 1 divided by the chance, but single waits scatter widely around it.</p>`
});

/* ------------------------------------------------------------------ 4 Poisson: the horse-kick records */
const HORSE = [109, 65, 22, 3, 1];           // corps-years with 0, 1, 2, 3, 4 deaths; von Bortkiewicz (1898), 10 corps, 1875–1894
SVL.lab("u03-horse", {
  title: "Deaths by horse kick, Prussian army, 1875–1894", simulated: "real",
  lead: T`The bars are real records: 200 “corps-years” (10 army corps, 20 years each), sorted by the number of soldiers killed by a horse kick in that corps and year. The squares show what a Poisson distribution predicts. It has one single setting. Move it until the squares fit the bars.`,
  controls: [R("lam", "Average deaths per corps and year, λ", 0.1, 2, 0.01, 1.3), B("fit", "Use the recorded average", { primary: true })],
  plots: [{ id: "main", height: 290, label: "Recorded corps-years by number of deaths, with the Poisson prediction" }],
  stats: [["obs", "Recorded average (122 deaths in 200 corps-years)"], ["v", "Recorded variance"], ["gap", "Largest gap between prediction and record"]],
  actions: { fit(L) { L.ctl.lam.set(0.61); } },
  draw(L) {
    const lam = L.s.lam, ks = [0, 1, 2, 3, 4], ex = ks.map(k => 200 * D.pois.pmf(k, lam)), P = L.P.main, gaps = ks.map(k => Math.abs(HORSE[k] - ex[k])), gap = Math.max(...gaps);
    P.begin([-0.6, 4.6], [0, Math.max(125, ...ex) * 1.08], { xticks: ks, xlabel: "soldiers killed in one corps in one year", ylabel: "number of corps-years" });
    P.bars(ks, HORSE, { w: 0.62, color: "blue", alpha: 0.85 }).dots(ks, ex, { color: "orange", shape: "square", r: 5.5 });
    ks.forEach(k => P.text(k - 0.34, HORSE[k], String(HORSE[k]), { align: "right", dy: 4, color: "ink", weight: 600 }));
    P.legend([{ label: "recorded (von Bortkiewicz, 1898)", color: "blue", kind: "rect" }, { label: "Poisson prediction for your λ", color: "orange", kind: "square" }]);
    P.hover(h => { const k = Math.round(h.x); if (k < 0 || k > 4) return null; return { x: k, title: k + (k === 1 ? " death" : " deaths") + " in a corps-year", rows: [["recorded corps-years", String(HORSE[k]), "blue"], ["Poisson predicts", fmt(ex[k], 1), "orange"]] }; });
    L.set("obs", "0.61"); L.set("v", "0.61"); L.set("gap", fmt(gap, 1) + " corps-years");
    const list = ex.map(v => fmt(v, 1));
    L.say(Math.abs(lam - 0.61) < 0.025 ? "With λ = " + fmt(lam, 2) + " the Poisson recipe predicts " + list.slice(0, 4).join(", ") + " and " + list[4] + " corps-years with 0, 1, 2, 3 and 4 deaths. The records show 109, 65, 22, 3 and 1. <b>One number reproduces the whole table</b>, including the alarming year with four deaths: in 200 corps-years, chance alone produces at least one such year about half the time. Note the fingerprint as well: the recorded variance equals the recorded average."
      : lam > 0.61 ? "Your λ is too high. The prediction puts too few corps-years at zero deaths (" + list[0] + " against 109) and too many at two or more."
      : "Your λ is too low. The prediction puts too many corps-years at zero deaths (" + list[0] + " against 109) and too few at one or more.");
  },
  read: T`<p>Each blue bar counts the corps-years in which exactly that many soldiers were killed. The orange squares are 200 times the Poisson probability of that count. Source of the records: L. von Bortkiewicz, <i>Das Gesetz der kleinen Zahlen</i>, Leipzig 1898 (ten corps, 1875 to 1894).</p>`,
  tryit: ["Fit the squares to the bars by hand before you press the button. Which value of λ did you find?", "The recorded average is 122 deaths ÷ 200 corps-years = 0.61. Why is the average the natural choice for λ?", "At the best fit, how many corps-years with three or more deaths does the model predict? How many were recorded?"],
  shows: T`<p>Rare, independent events at a steady rate follow the Poisson distribution so closely that a single number, the average, predicts how often every count occurs. A year with four deaths needed no special explanation.</p>`
});

SVL.lab("u03-process", {
  title: "One story, two distributions",
  lead: T`Calls arrive at random at a steady average rate. Count them per minute and you get one distribution. Measure the gaps between them and you get another.`,
  controls: [R("lam", "Average calls per minute", 0.5, 10, 0.5, 3, { sim: true }), B("again", "Simulate another 300 minutes", { again: true })],
  plots: [{ id: "time", height: 95, title: "The first 20 minutes: each tick is one call", span: true }, { id: "cnt", height: 220, title: "Calls per minute" }, { id: "gap", height: 220, title: "Gaps between calls" }],
  cols: 2,
  stats: [["mc", "Average calls per minute"], ["vc", "Variance of the counts"], ["mg", "Average gap"], ["lg", "Gaps longer than the average gap"]],
  sim(L) { const r = L.rng, lam = L.s.lam, T2 = 300, times = []; let t = r.exp(lam); while (t < T2) { times.push(t); t += r.exp(lam); } const counts = new Array(T2).fill(0); times.forEach(v => counts[Math.floor(v)]++); L.data = { times, counts, gaps: times.slice(1).map((v, i) => v - times[i]) }; },
  draw(L) {
    const { times, counts, gaps } = L.data, lam = L.s.lam, Tm = L.P.time;
    Tm.begin([0, 20], [0, 1], { yaxis: false, grid: false, xgrid: true, xlabel: "minutes", xn: 20 });
    times.filter(v => v < 20).forEach(v => Tm.seg(v, 0.15, v, 0.85, { color: "blue", width: 1.8 }));
    const Cn = L.P.cnt, mx = Math.max(...counts, Math.ceil(lam + 4 * Math.sqrt(lam))), ks = S.range(mx + 1), obs = ks.map(k => counts.filter(c => c === k).length / counts.length);
    Cn.begin([-0.7, mx + 0.7], [0, Math.max(...obs, D.pois.pmf(Math.floor(lam), lam)) * 1.18], { xlabel: "calls in one minute", yfmt: pc, ylabel: "share of minutes" });
    Cn.bars(ks, obs, { w: 1, color: "blue", alpha: 0.6 }).dots(ks, ks.map(k => D.pois.pmf(k, lam)), { color: "orange", shape: "square", r: 4 });
    Cn.legend([{ label: "simulated minutes", color: "blue", kind: "rect" }, { label: "Poisson formula", color: "orange", kind: "square" }]);
    const G = L.P.gap, gm = 6 / lam, h = S.hist(gaps.filter(g => g <= gm), 0, gm, 30);
    G.begin([0, gm], [0, lam * 1.12], { xlabel: "minutes between two calls", yaxis: false, grid: false });
    G.bars(h.counts.map((_, i) => (h.edges[i] + h.edges[i + 1]) / 2), h.counts.map(c => c / (gaps.length * h.width)), { w: h.width, color: "blue", alpha: 0.6, radius: 2 }).fn(x => D.expo.pdf(x, lam), 0, gm, { color: "orange" }).vline(1 / lam, { label: "average gap", color: "ink2" });
    G.legend([{ label: "simulated gaps", color: "blue", kind: "rect" }, { label: "exponential curve", color: "orange" }]);
    L.set("mc", fmt(S.mean(counts), 2)); L.set("vc", fmt(S.variance(counts), 2)); L.set("mg", fmt(S.mean(gaps) * 60, 1) + " s"); L.set("lg", pct(gaps.filter(g => g > 1 / lam).length / gaps.length, 0));
    L.say(T`The counts per minute average ${fmt(S.mean(counts), 2)} with a variance of ${fmt(S.variance(counts), 2)}: for a Poisson distribution the two are equal (both \(\lambda = ${lam}\)). The gaps average ${fmt(S.mean(gaps) * 60, 0)} seconds, which is \(1/\lambda\) minutes, and only about 37 % of them are longer than that average. Random arrivals look clumpy: bursts and long silences are normal, not a sign that something changed.`);
  },
  read: T`<p>Top: a time line with one tick per call. Bottom left: how often each number of calls per minute occurred, with the Poisson formula as squares. Bottom right: how long the gaps were, with the exponential curve.</p>`,
  tryit: ["Look at the time line. Would you have called this “random”? People expect random events to be more evenly spaced than they are.", "Double the rate. What happens to the mean and the variance of the counts, and to the average gap?", "Simulate several times. How much does the top picture change from run to run?"],
  shows: T`<p>A steady random stream of events produces Poisson counts and exponential gaps at the same time. Two fingerprints follow: the variance of the counts equals their mean, and short gaps are much more common than long ones.</p>`
});

/* ------------------------------------------------------------------ 5 uniform: the tram stop */
SVL.lab("u03-tram", {
  title: "Waiting for the tram",
  lead: T`You arrive at the stop at a random moment. The rectangle covers every wait you could have, and its area is 100 %.`,
  controls: [R("head", "A tram comes every … minutes", 4, 20, 1, 10, { unit: "min" }), R("t", "How likely is a wait of more than … minutes?", 0, 10, 0.5, 7, { unit: "min" }), B("again", "200 new arrivals", { again: true })],
  plots: [{ id: "main", height: 230, title: "The distribution of your waiting time" }, { id: "dots", height: 96, title: "200 simulated arrivals at the stop" }],
  stats: [["p", "Wait longer than the threshold"], ["m", "Average wait"], ["sd", "Standard deviation"], ["sim", "Longer, among the 200 simulated waits"]],
  on: { head(L) { L.ctl.t.range(0, L.s.head); } },
  sim(L) { const r = L.rng; L.data = S.range(200, () => [r.u(), r.u()]); },
  draw(L) {
    const head = L.s.head, t = Math.min(L.s.t, head), hgt = 1 / head, P = L.P.main, p = (head - t) / head, Dp = L.P.dots;
    P.begin([0, 21], [0, 0.3], { xlabel: "minutes until the next tram", ylabel: "density (per minute)", yticks: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3] });
    P.rect(0, 0, t, hgt, { color: "blue", alpha: 0.2 }).rect(t, 0, head, hgt, { color: "blue", alpha: 0.62 }).line([0, 0, head, head], [0, hgt, hgt, 0], { color: "blue" });
    if (t / 21 * P.pw > 46) P.text(t / 2, hgt / 2, pct(1 - p, 0), { align: "center", dy: 4, weight: 600, color: "ink" });
    if ((head - t) / 21 * P.pw > 46) P.text((t + head) / 2, hgt / 2, pct(p, 0), { align: "center", dy: 4, weight: 600, color: "ink" });
    P.legend([{ label: "wait up to the threshold", color: "blue", kind: "area" }, { label: "wait longer than the threshold", color: "blue", kind: "rect" }]);
    P.hover(h => (h.x < 0 || h.x > head ? null : { x: h.x, title: "a wait of " + fmt(h.x, 1) + " minutes", rows: [["shorter than this", pct(h.x / head, 0), "blue"], ["longer than this", pct(1 - h.x / head, 0)], ["height of the rectangle", fmt(hgt, 3) + " per minute"]] }));
    const xs = L.data.map(d => d[0] * head), ys = L.data.map(d => 0.12 + 0.76 * d[1]), longer = xs.filter(x => x > t).length;
    Dp.begin([0, 21], [0, 1], { yaxis: false, grid: false, xlabel: "simulated wait in minutes", ml: P.m.l });
    Dp.dots(xs, ys, { color: "blue", r: 3, alpha: xs.map(x => (x > t ? 0.9 : 0.3)), ring: false });
    if (t > 0 && t < head) { P.vline(t); Dp.vline(t); }
    L.set("p", pct(p, 0)); L.set("m", fmt(head / 2, 1) + " min"); L.set("sd", fmt(head / Math.sqrt(12), 2) + " min"); L.set("sim", longer + " of 200");
    L.say("A wait of more than " + fmt(t, 1) + " minutes: the dark part of the rectangle is " + fmt(head - t, 1) + " minutes wide and " + fmt(hgt, 3) + " per minute high, so its area is " + fmt(head - t, 1) + " × " + fmt(hgt, 3) + " = <b>" + pct(p, 0) + "</b>. Among the 200 simulated arrivals, " + longer + " waited longer. The dots are evenly <i>spread</i> but not evenly <i>spaced</i>: chance leaves small clumps and gaps.");
  },
  read: T`<p>Top: the density of the waiting time, a rectangle from zero to the interval between two trams. The dark part is the probability you asked for. Bottom: 200 simulated arrivals; each dot is one wait (the vertical position has no meaning, it only keeps the dots apart).</p>`,
  tryit: ["A tram every 10 minutes: how likely is a wait of more than 7 minutes? Of less than 2?", "Change the interval from 4 to 20 minutes and watch the rectangle. Why does it become flatter as it becomes wider?", "With a tram every 4 minutes the height is 0.25 per minute. Is that a probability?"],
  shows: T`<p>For a uniform distribution every probability is a simple share of the width. The height of the rectangle adjusts itself so that the total area stays 1. It is a density, and only areas are probabilities.</p>`
});

/* ------------------------------------------------------------------ 6 normal: the Galton board and body heights */
SVL.lab("u03-galton", {
  title: "The Galton board",
  lead: T`A ball falls through rows of pegs. At each peg a coin flip sends it half a step to the left or to the right. Where it lands is the sum of all those small pushes.`,
  controls: [R("rows", "Rows of pegs", 2, 20, 1, 12, { sim: true }), B("one", "Drop one ball", { primary: true }), B("many", "Drop 500 balls"), B("again", "Empty the board", { again: true })],
  plots: [{ id: "board", height: 230, title: "The board, and the path of the latest ball", label: "Pegs arranged in a triangle, with the zigzag path of the latest ball" }, { id: "pile", height: 200, title: "Where the balls have landed" }],
  stats: [["n", "Balls dropped"], ["mid", "Balls in the most likely bin"], ["far", "Chance of the far-right bin"]],
  sim(L) { L.stop(); L.data = { cnt: new Array(L.s.rows + 1).fill(0), n: 0, path: null, fall: null }; },
  drop(L) { return S.range(L.s.rows, () => L.rng.bern(0.5)); },
  land(L, path) { const d = L.data; d.cnt[S.sum(path)]++; d.n++; d.path = path; d.fall = null; },
  finish(L) { L.stop(); if (L.data.fall) L.def.land(L, L.data.fall.path); },
  actions: {
    one(L) { L.def.finish(L); const path = L.def.drop(L), f = L.data.fall = { path, j: 0 }; L.loop(() => { f.j++; if (f.j >= path.length) { L.def.land(L, path); return false; } return true; }, 70, path.length + 2); },
    many(L) { L.def.finish(L); let k = 0; L.loop(() => { for (let i = 0; i < 10; i++) L.def.land(L, L.def.drop(L)); return ++k < 50; }, 40, 50); }
  },
  draw(L) {
    const rows = L.s.rows, d = L.data, Bd = L.P.board, Pl = L.P.pile, half = rows / 2, xd = [-half - 0.75, half + 0.75], ML = 46;
    Bd.begin(xd, [-rows - 0.6, 0.9], { xaxis: false, yaxis: false, grid: false, ml: ML, mr: 14 });
    const px = [], py = []; for (let j = 0; j < rows; j++) for (let i = 0; i <= j; i++) { px.push(i - j / 2); py.push(-j); }
    Bd.dots(px, py, { color: "mute", r: rows > 14 ? 1.8 : rows > 8 ? 2.6 : 3.4, ring: false, alpha: 1 });
    const f = d.fall, path = f ? f.path : d.path, upto = f ? f.j : (path ? path.length : 0);
    if (path) { const xs = [0, 0], ys = [0.7, 0]; let x = 0; for (let j = 0; j < upto; j++) { x += path[j] ? 0.5 : -0.5; xs.push(x); ys.push(-(j + 1)); } Bd.line(xs, ys, { color: "blue", width: 2 }).dots([x], [-upto], { color: "blue", r: 5 }); }
    const ks = S.range(rows + 1), xs2 = ks.map(k => k - half), sd = Math.sqrt(rows) / 2, mode = Math.floor(half), pmax = D.binom.pmf(mode, rows, 0.5), top = Math.max(6, S.max(d.cnt) * 1.15, d.n * pmax * 1.25);
    Pl.begin(xd, [0, top], { ml: ML, mr: 14, xticks: xs2, xnames: ks.map(String), xlabel: "bounces to the right, out of " + rows, ylabel: "balls" });
    Pl.bars(xs2, d.cnt, { w: 1, color: "blue", alpha: 0.75 });
    if (d.n >= 20) Pl.fn(x => d.n * D.norm.pdf(x, 0, sd), xd[0], xd[1], { color: "orange" });
    Pl.legend([{ label: "balls landed", color: "blue", kind: "rect" }, { label: "normal curve with the same centre and spread", color: "orange" }]);
    Pl.hover(h => { const k = Math.round(h.x + half); if (k < 0 || k > rows) return null; return { x: k - half, title: k + " bounces to the right", rows: [["balls landed here", String(d.cnt[k]), "blue"], ["expected for " + fmt(d.n, 0) + " balls", fmt(d.n * D.binom.pmf(k, rows, 0.5), 1), "orange"], ["chance for one ball", pct(D.binom.pmf(k, rows, 0.5), 2)]] }; });
    L.set("n", fmt(d.n, 0)); L.set("mid", d.n ? pct(d.cnt[mode] / d.n, 1) + " (formula " + pct(pmax, 1) + ")" : "–"); L.set("far", "1 in " + fmt(Math.pow(2, rows), 0));
    const r = path ? S.sum(path) : 0;
    L.say(f ? "Falling: at every peg a coin flip decides between left and right."
      : !d.n ? "The board is empty. Drop one ball and follow its zigzag."
      : d.n < 200 ? "The latest ball bounced " + r + " times to the right and " + (rows - r) + " times to the left, and landed in bin " + r + ". " + (d.n < 20 ? "One ball tells you nothing about the pattern. Drop many." : "The heap is beginning to form.")
      : "After " + fmt(d.n, 0) + " balls the pile follows the bell curve. Its width depends on the number of rows alone: the standard deviation is √" + rows + " ÷ 2 = " + fmt(sd, 2) + " bins. To reach the far-right bin a ball has to bounce right " + rows + " times in a row: one chance in " + fmt(Math.pow(2, rows), 0) + ".");
  },
  read: T`<p>Top: the pegs and the path of the latest ball. Bottom: one bar per landing bin, counting the balls that ended there. The orange line is a normal curve with the same centre and standard deviation, scaled to the number of balls.</p>`,
  tryit: ["Drop single balls and try to predict the bin. Then drop 500 and predict the shape. Which was easier?", "Compare 4 rows with 20 rows after 500 balls each. How does the pile change, and how well does the curve fit?", "With 12 rows, how many of the 13 bins receive almost all the balls?"],
  shows: T`<p>Each ball is a sum of many small, independent left-or-right pushes. There are far more ways to end near the middle than far out, and that counting alone produces the bell curve. No ball “knows” about it.</p>`
});

SVL.lab("u03-bell", {
  title: "How many men are this tall?", simulated: false,
  lead: T`Heights of adult men, taken as normal with a mean of 178 cm and a standard deviation of 7 cm. Choose a range of heights; the shaded area is the share of men in it.`,
  controls: [R("lo", "From", 150, 206, 1, 171, { fmt: v => (v <= 150 ? "no lower limit" : v + " cm") }), R("hi", "To", 150, 206, 1, 185, { fmt: v => (v >= 206 ? "no upper limit" : v + " cm") })],
  plots: [{ id: "main", height: 280, label: "Bell curve of body heights with the chosen range shaded" }],
  stats: [["sh", "Share of men in the range"], ["one", "That is"], ["st", "In a stadium of 50,000 men"], ["z", "The limits as z-scores"]],
  draw(L) {
    const MU = 178, SD = 7, a0 = Math.min(L.s.lo, L.s.hi), b0 = Math.max(L.s.lo, L.s.hi), a = a0 <= 150 ? -Infinity : a0, b = b0 >= 206 ? Infinity : b0, P = L.P.main, peak = D.norm.pdf(MU, MU, SD);
    const sf = x => (x === Infinity ? 0 : x === -Infinity ? 1 : D.norm.sf(x, MU, SD)), cdf = x => (x === Infinity ? 1 : x === -Infinity ? 0 : D.norm.cdf(x, MU, SD)), sh = a >= MU ? sf(a) - sf(b) : cdf(b) - cdf(a);
    P.begin([150, 206], [0, peak * 1.3], { yaxis: false, grid: false, xgrid: true, xticks: [157, 164, 171, 178, 185, 192, 199], xlabel: "height in cm" });
    P.shade(x => D.norm.pdf(x, MU, SD), Math.max(a, 150), Math.min(b, 206), { color: "blue", alpha: 0.45, n: 200 }).fn(x => D.norm.pdf(x, MU, SD), 150, 206, { color: "blue" });
    if (Number.isFinite(a)) P.vline(a, { dash: [3, 3] }); if (Number.isFinite(b)) P.vline(b, { dash: [3, 3] });
    [-3, -2, -1, 0, 1, 2, 3].forEach(k => P.text(MU + k * SD, peak * 1.3, k === 0 ? "mean" : (k > 0 ? "+" : "−") + Math.abs(k) + " sd", { align: "center", dy: 13, size: 11 }));
    const shTxt = sh > 0 && sh < 0.001 ? pct(sh, 3) : sh < 0.01 ? pct(sh, 2) : pct(sh, 1);
    P.legend([{ label: "men between the two limits: " + shTxt, color: "blue", kind: "area" }]);
    P.hover(h => ({ x: h.x, title: fmt(h.x, 0) + " cm", rows: [["shorter than this", pct(D.norm.cdf(h.x, MU, SD), 1), "blue"], ["taller than this", pct(D.norm.sf(h.x, MU, SD), h.x > 192 ? 2 : 1)], ["z-score", fmt((h.x - MU) / SD, 2)]] }));
    const zt = x => (x === -Infinity ? "−∞" : x === Infinity ? "+∞" : fmt((x - MU) / SD, 2)), men = 50000 * sh;
    L.set("sh", shTxt); L.set("one", sh >= 0.5 ? "more than half" : sh > 0 ? "1 man in " + fmt(1 / sh, 1 / sh < 20 ? 1 : 0) : "nobody"); L.set("st", fmt(men, men < 10 ? 1 : 0)); L.set("z", zt(a) + " to " + zt(b));
    const k = (b - MU) / SD, sym = Number.isFinite(a) && Number.isFinite(b) && Math.abs((MU - a) - (b - MU)) < 0.01 && [1, 2, 3].includes(k);
    L.say(a0 === b0 ? "A single exact height has no width, so there is no area above it. For a measurement only ranges have a probability."
      : sym ? "From " + a + " to " + b + " cm is exactly " + k + " standard deviation" + (k > 1 ? "s" : "") + " on either side of the mean: " + shTxt + " of men. This is the “" + ["68", "95", "99.7"][k - 1] + "” of the 68–95–99.7 rule."
      : (Number.isFinite(a) ? (Number.isFinite(b) ? "Between " + a + " and " + b + " cm" : "Taller than " + a + " cm") : (Number.isFinite(b) ? "Shorter than " + b + " cm" : "Any height at all")) + ": " + shTxt + " of men, or about " + fmt(men, men < 10 ? 1 : 0) + " in a stadium of 50,000. In z-scores the range runs from " + zt(a) + " to " + zt(b) + ".");
  },
  read: T`<p>The curve is the density of body heights; the grid lines mark the mean and one, two and three standard deviations on either side. The shaded area between your two limits is the share of men in that range.</p>`,
  tryit: ["Set the range to 171–185 cm, then 164–192, then 157–199. Which three numbers appear?", "How many men in a full stadium are taller than 2 metres? Set “From” to 200 and “To” to the far right.", "Which height is exceeded by only 1 % of men? Find it by trial and error."],
  shows: T`<p>For a normal distribution, every question about “how many” is an area under the bell, and that area depends only on how many standard deviations the limits lie from the mean.</p>`
});

/* ------------------------------------------------------------------ 7 exponential: a glass has no memory, a tyre has */
const TYRE_SCALE = 200 / Math.exp(S.lgamma(1 + 1 / 3));      // Weibull with shape 3: this scale gives a mean life of 200 days
const LIFE = { glass: x => D.expo.sf(x, 1 / 200), tyre: x => D.weibull.sf(x, 3, TYRE_SCALE) };
const restLife = (kind, age) => { if (kind === "glass") return 200; let s = 0; for (let x = age; x < 1500; x += 1) s += (LIFE.tyre(x) + LIFE.tyre(x + 1)) / 2; return s / LIFE.tyre(age); };
SVL.lab("u03-glass", {
  title: "Does the past count? A glass and a tyre", simulated: false,
  lead: T`Both last 200 days on average. A wine glass breaks only by accident; a car tyre wears out. Pick one, say how long it has already been in service, and ask whether it will last a further stretch of time.`,
  controls: [O("kind", "The item", [["glass", "wine glass"], ["tyre", "car tyre"]], "glass", { seg: true }), R("age", "It has already lasted", 0, 500, 10, 0, { unit: "days" }), R("t", "Will it last another …?", 10, 300, 10, 100, { unit: "days" })],
  plots: [{ id: "surv", height: 240, title: "Share still in service after each number of days" }, { id: "cond", height: 240, title: "Chance of lasting the extra time, by age already reached" }],
  cols: 2,
  stats: [["nw", "A new one lasts the extra time"], ["old", "One of this age lasts the extra time"], ["alive", "Share that reaches this age"], ["rest", "Average remaining life at this age"]],
  draw(L) {
    const { kind, age, t } = L.s, Sv = LIFE[kind], A = L.P.surv, Cd = L.P.cond, col = { glass: "blue", tyre: "orange" }, name = { glass: "glass", tyre: "tyre" }[kind];
    const cond = (kd, a) => LIFE[kd](a + t) / LIFE[kd](a), pNew = Sv(t), pOld = cond(kind, age), alive = Sv(age), rest = restLife(kind, age), tk = [0, 0.25, 0.5, 0.75, 1];
    A.begin([0, 800], [0, 1.04], { xlabel: "days in service", yfmt: pc, yticks: tk });
    A.shade(Sv, age, Math.min(800, age + t), { color: col[kind], alpha: 0.22 });
    ["glass", "tyre"].forEach(kd => A.fn(LIFE[kd], 0, 800, { color: col[kd], width: kd === kind ? 2.8 : 1.6, alpha: kd === kind ? 1 : 0.6, dash: kd === "tyre" ? [7, 4] : null }));
    A.seg(age, 0, age, Sv(age), { color: "ink", dash: [3, 3] }).seg(age + t, 0, age + t, Sv(age + t), { color: "ink", dash: [3, 3] }).dots([age, age + t], [Sv(age), Sv(age + t)], { color: col[kind], r: 5 });
    A.legend([{ label: "wine glass: breaks by accident", color: "blue" }, { label: "car tyre: wears out", color: "orange", kind: "dash" }]);
    A.hover(h => ({ x: h.x, title: "after " + fmt(h.x, 0) + " days", rows: [["glasses still in service", pct(LIFE.glass(h.x), 1), "blue"], ["tyres still in service", pct(LIFE.tyre(h.x), 1), "orange"]], pts: [[h.x, LIFE.glass(h.x), "blue"], [h.x, LIFE.tyre(h.x), "orange"]] }));
    Cd.begin([0, 500], [0, 1.04], { xlabel: "age already reached, in days", yfmt: pc, yticks: tk });
    ["glass", "tyre"].forEach(kd => Cd.fn(a => cond(kd, a), 0, 500, { color: col[kd], width: kd === kind ? 2.8 : 1.6, alpha: kd === kind ? 1 : 0.6, dash: kd === "tyre" ? [7, 4] : null }));
    Cd.seg(age, 0, age, pOld, { color: "ink", dash: [3, 3] }).dots([age], [pOld], { color: col[kind], r: 5 });
    Cd.legend([{ label: "wine glass: the past does not count", color: "blue" }, { label: "car tyre: the older, the riskier", color: "orange", kind: "dash" }]);
    Cd.hover(h => ({ x: h.x, title: "already " + fmt(h.x, 0) + " days old", rows: [["a glass lasts another " + t + " days", pct(cond("glass", h.x), 1), "blue"], ["a tyre lasts another " + t + " days", pct(cond("tyre", h.x), 1), "orange"]], pts: [[h.x, cond("glass", h.x), "blue"], [h.x, cond("tyre", h.x), "orange"]] }));
    L.set("nw", pct(pNew, 1)); L.set("old", pct(pOld, 1)); L.set("alive", pct(alive, alive < 0.01 ? 2 : 1)); L.set("rest", fmt(rest, 0) + " days");
    L.say(kind === "glass"
      ? "A new glass survives the next " + t + " days with probability " + pct(pNew, 1) + ". A glass that has already lasted " + age + " days: " + pct(pOld, 1) + " as well. " + (age === 0 ? "Move “It has already lasted” to the right and watch this number: it does not change." : "Only " + pct(alive, alive < 0.01 ? 2 : 1) + " of the glasses reach this age, but those that do are as good as new, with 200 days still ahead of them on average.") + " The line on the right is flat: for the glass the past does not count."
      : "A new tyre survives the next " + t + " days with probability " + pct(pNew, 1) + ". A tyre that has already run " + age + " days: " + pct(pOld, 1) + ". " + (age === 0 ? "Move “It has already lasted” to the right and watch this number fall." : "On average it has only " + fmt(rest, 0) + " days left, where the exponential model would promise 200.") + " The dashed line on the right falls: the older the tyre, the riskier. That is wear, and the exponential distribution cannot describe it.");
  },
  read: T`<p>Left: the share of items still in service after a given number of days. The two dots mark the age already reached and that age plus the extra time; the shaded area lies between them. Right: for every possible age, the chance of lasting the extra time on top.</p>`,
  tryit: ["Glass: raise the age from 0 to 400 days. What happens to the chance of lasting another 100 days, and to the average remaining life?", "Do the same for the tyre. At which age has the chance dropped below 50 %?", "Both items last 200 days on average. After how many days is half of the glasses gone, and half of the tyres? Hover over the left chart."],
  shows: T`<p>An exponential waiting time has no memory: at any age, the future looks the same as on day one. Things that wear out behave differently, and their curve needs another distribution (week 14).</p>`
});

/* ------------------------------------------------------------------ 8 gamma: the angler's k-th fish */
SVL.lab("u03-fish", {
  title: "The angler's wait",
  lead: T`Fish bite at random moments. The angler goes home as soon as he has caught the number of fish he promised.`,
  controls: [R("k", "Fish he has promised", 1, 12, 1, 3, { sim: true }), R("th", "Average minutes between two bites", 10, 60, 5, 30, { unit: "min", sim: true }), R("t", "Is he home within …?", 10, 480, 10, 180, { unit: "min" }), B("again", "Five new fishing trips", { again: true })],
  plots: [{ id: "trips", height: 150, title: "Five simulated trips: a tick for every bite, a dot for the last fish" }, { id: "main", height: 230, title: "The distribution of the total time" }],
  stats: [["m", "Average total time"], ["sd", "Standard deviation"], ["p", "Home within the limit"], ["mode", "Most likely duration"]],
  sim(L) { const r = L.rng, { k, th } = L.s; L.data = S.range(5, () => { const ts = []; let t = 0; for (let i = 0; i < k; i++) { t += r.exp(1 / th); ts.push(t); } return ts; }); },
  draw(L) {
    const { k, th, t } = L.s, d = L.data, xmax = Math.max(120, D.gamma.q(0.995, k, th), ...d.map(a => a[k - 1] * 1.04)), Tr = L.P.trips, P = L.P.main, ML = 14, pdf = x => D.gamma.pdf(x, k, th);
    Tr.begin([0, xmax], [0.4, 5.6], { yaxis: false, grid: false, xgrid: true, xlabel: "minutes since he cast the line", ml: ML });
    d.forEach((ts, i) => { const y = 5 - i; Tr.seg(0, y, ts[k - 1], y, { color: "mute", width: 1.2 }); ts.slice(0, -1).forEach(v => Tr.seg(v, y - 0.28, v, y + 0.28, { color: "blue", width: 2 })); Tr.dots([ts[k - 1]], [y], { color: "blue", r: 5 }); });
    if (t <= xmax) Tr.vline(t, { dash: [3, 3] });
    const top = (k === 1 ? 1 / th : pdf((k - 1) * th)) * 1.2;
    P.begin([0, xmax], [0, top], { yaxis: false, grid: false, xlabel: "total minutes until fish number " + k, ml: ML });
    P.shade(pdf, xmax * 1e-5, Math.min(t, xmax), { color: "blue", alpha: 0.42, n: 200 }).fn(pdf, xmax * 1e-5, xmax, { color: "blue" });
    if (t <= xmax) P.vline(t, { label: "home within " + t + " min", left: t > xmax * 0.6 });
    const p = D.gamma.cdf(t, k, th), m = k * th, sd = Math.sqrt(k) * th, done = d.filter(a => a[k - 1] <= t).length;
    P.legend([{ label: "home within the limit: " + pct(p, 1), color: "blue", kind: "area" }, { label: "the gamma curve for " + k + (k === 1 ? " wait" : " waits") + " of " + th + " minutes on average", color: "blue" }]);
    P.hover(h => ({ x: h.x, title: fmt(h.x, 0) + " minutes", rows: [["done by then", pct(D.gamma.cdf(h.x, k, th), 1), "blue"], ["still fishing", pct(D.gamma.sf(h.x, k, th), 1)]] }));
    L.set("m", fmt(m, 0) + " min"); L.set("sd", fmt(sd, 0) + " min"); L.set("p", pct(p, 1)); L.set("mode", k === 1 ? "right away" : fmt((k - 1) * th, 0) + " min");
    L.say("To bring home " + k + (k === 1 ? " fish" : " fish") + " he needs " + fmt(m, 0) + " minutes on average, give or take " + fmt(sd, 0) + ". He is home within " + t + " minutes with probability " + pct(p, 1) + "; of the five simulated trips, " + done + (done === 1 ? " was" : " were") + " over by then. "
      + (k === 1 ? "With a single fish this <i>is</i> the exponential distribution: the most likely moment for the bite is right away, and the curve only falls."
        : k < 8 ? "With several waits in a row the curve has a hump: a very short total needs " + k + " quick bites one after another, which is unlikely."
        : "With this many waits the curve is close to a symmetric bell: a sum of many independent pieces, like the balls on the Galton board."));
  },
  read: T`<p>Top: five simulated fishing trips as time lines. Each tick is a bite; the dot is the fish that sends him home. Bottom: the gamma density of the total time; the shaded area is the chance of being home within your limit.</p>`,
  tryit: ["Set the promise to 1 fish, then 2, 3, 6 and 12. How does the shape of the curve change?", "Three fish, 30 minutes per bite: how likely is it that he needs more than three hours?", "Double the number of fish. The average doubles; what happens to the standard deviation?"],
  shows: T`<p>The gamma distribution is a sum of exponential waits. One wait gives the falling exponential curve; more waits push the weight away from zero, and many waits give nearly a bell. The average grows in step with the number of waits, the spread only with its square root.</p>`
});

/* ------------------------------------------------------------------ 9 beta: the newcomer's free throws */
SVL.lab("u03-throws", {
  title: "How good is the newcomer?", simulated: false,
  lead: T`Enter his hits and misses so far. The curve shows how plausible each possible true hit rate is, given this record and nothing else.`,
  controls: [R("h", "Hits", 0, 100, 1, 7), R("m", "Misses", 0, 100, 1, 3), B("x10", "Ten times the evidence, same share"), B("reset", "Back to 7 hits, 3 misses")],
  plots: [{ id: "main", height: 290, label: "Beta curve of the plausible true hit rates" }],
  stats: [["n", "Throws so far"], ["mean", "Best single guess"], ["ci", "Middle 95 % of the plausibility"], ["half", "Chance that he is better than 50 %"]],
  actions: {
    x10(L) { const { h, m } = L.s, f = Math.min(10, 100 / Math.max(h, m, 1)); L.ctl.h.set(Math.round(h * f)); L.ctl.m.set(Math.round(m * f)); },
    reset(L) { L.ctl.h.set(7); L.ctl.m.set(3); }
  },
  draw(L) {
    const { h, m } = L.s, a = h + 1, b = m + 1, n = h + m, P = L.P.main, xs = S.linspace(0, 1, 401), pdf = x => D.beta.pdf(x, a, b), ys = xs.map(pdf);
    const lo = D.beta.q(0.025, a, b), hi = D.beta.q(0.975, a, b), mean = a / (a + b), half = D.beta.sf(0.5, a, b);
    P.begin([0, 1], [0, Math.max(1.6, ...ys) * 1.15], { xfmt: v => pct(v, 0), xlabel: "possible true hit rate", yaxis: false, grid: false });
    P.shade(pdf, lo, hi, { color: "blue", alpha: 0.4, n: 200 }).line([0, 1], [1, 1], { color: "mute", dash: [5, 4], width: 1.5 }).line(xs, ys, { color: "blue" });
    if (n) P.vline(h / n, { label: "observed: " + pct(h / n, 0), left: h / n > 0.6 });
    P.legend([{ label: "how plausible each hit rate is now", color: "blue" }, { label: "middle 95 %", color: "blue", kind: "area" }, { label: "before the first throw: every rate equally plausible", color: "mute", kind: "dash" }]);
    P.hover(hv => ({ x: hv.x, title: "a true hit rate of " + pct(hv.x, 0), rows: [["chance that his rate is below this", pct(D.beta.cdf(hv.x, a, b), 1), "blue"], ["chance that it is above", pct(D.beta.sf(hv.x, a, b), 1)]] }));
    L.set("n", fmt(n, 0)); L.set("mean", pct(mean, 1)); L.set("ci", pct(lo, 0) + " to " + pct(hi, 0)); L.set("half", pct(half, half > 0.995 || half < 0.005 ? 2 : 1));
    L.say(!n ? "No throw yet. The curve is flat: every hit rate from 0 to 100 % is equally plausible. This flat curve is itself a beta distribution, with a = 1 and b = 1."
      : h + (h === 1 ? " hit" : " hits") + " and " + m + (m === 1 ? " miss" : " misses") + ": a share of " + pct(h / n, 0) + ". The curve is the beta distribution with a = " + h + " + 1 = " + a + " and b = " + m + " + 1 = " + b + ". The middle 95 % of its area runs from " + pct(lo, 0) + " to " + pct(hi, 0) + ", a range of " + fmt((hi - lo) * 100, 0) + " percentage points. "
        + (n < 25 ? "With so few throws a wide range of hit rates remains possible." : n < 120 ? "The record is long enough to rule out much, but not to pin the rate down." : "With this much evidence the curve is narrow and nearly bell-shaped."));
  },
  read: T`<p>The horizontal axis lists every possible true hit rate. The height of the curve says how plausible each rate is in the light of the record; the shaded part holds the middle 95 % of the plausibility. The dashed flat line is the starting point before any throw.</p>`,
  tryit: ["Start at 7 hits and 3 misses, then press “Ten times the evidence”. What changes, and what stays?", "Set 0 hits and 0 misses, then add the throws one at a time: hit, hit, miss, hit … Watch the curve learn.", "Three hits in three throws: how sure can you be that he is better than 50 %?"],
  shows: T`<p>A beta distribution is knowledge about a share, drawn as a curve. Its peak follows the observed share, its width the amount of evidence: four times as many throws make it about half as wide.</p>`
});

/* ------------------------------------------------------------------ 10 lognormal: the multiplying Galton board */
SVL.lab("u03-multiply", {
  title: "The multiplying Galton board",
  lead: T`2,000 balls start with a value of 100. At each peg a coin flip multiplies the value: up by a factor on a bounce to the right, down by the same factor on a bounce to the left.`,
  controls: [R("steps", "Number of pegs", 2, 40, 1, 12, { sim: true }), R("f", "Each bounce multiplies or divides by", 1.05, 1.5, 0.05, 1.25, { fmt: v => fmt(v, 2) }), O("axis", "Horizontal axis", [["lin", "ordinary"], ["log", "logarithmic"]], "lin", { seg: true }), B("again", "2,000 new balls", { again: true })],
  plots: [{ id: "main", height: 290, label: "Histogram of the final values of 2,000 balls" }],
  stats: [["med", "Typical ball (median)"], ["mean", "Average ball"], ["max", "Richest ball"], ["top", "Share of all value held by the richest 10 %"]],
  sim(L) { const r = L.rng, st = L.s.steps; L.data = S.range(2000, () => r.binom(st, 0.5)); },
  draw(L) {
    const { steps, f, axis } = L.s, r = L.data, N = r.length, cnt = new Array(steps + 1).fill(0), P = L.P.main; r.forEach(v => cnt[v]++);
    const val = k => 100 * Math.pow(f, 2 * k - steps), vals = r.map(val), sorted = S.sorted(vals), med = S.quantileSorted(sorted, 0.5), mean = S.mean(vals), mx = sorted[N - 1], mn = sorted[0];
    const top10 = S.sum(sorted.slice(Math.floor(0.9 * N))) / S.sum(vals), mu = Math.log(100), sg = Math.log(f) * Math.sqrt(steps), lf = 2 * Math.log(f);
    let beyond = 0;
    if (axis === "lin") {
      const xhi = Math.max(250, S.quantileSorted(sorted, 0.975) * f), bins = cnt.map((c, k) => [val(k) / f, val(k) * f, c / N / (val(k) * f - val(k) / f)]), top = Math.max(...bins.filter(b => b[0] < xhi).map(b => b[2]), D.lnorm.pdf(Math.exp(mu - sg * sg), mu, sg)) * 1.15;
      beyond = vals.filter(v => v > xhi).length;
      P.begin([0, xhi], [0, top], { xlabel: "value of the ball at the bottom", yaxis: false, grid: false });
      bins.forEach(b => { if (b[2] > 0) P.rect(b[0], 0, b[1], b[2], { color: "blue", alpha: 0.6, stroke: "surface" }); });
      P.fn(x => D.lnorm.pdf(x, mu, sg), xhi * 1e-4, xhi, { color: "orange" });
    } else {
      const F = Math.max(mx / 100, 100 / mn, 3) * f * 1.2, h = k => cnt[k] / N / lf, top = Math.max(...cnt.map((_, k) => h(k)), D.norm.pdf(mu, mu, sg)) * 1.15;
      P.begin([100 / F, 100 * F], [0, top], { xlog: true, xgrid: true, xlabel: "value of the ball at the bottom (each grid line is ten times the one before)", yaxis: false, grid: false, xfmt: v => (v >= 1 ? fmt(v, 0) : SVL.sig(v, 1)) });
      cnt.forEach((c, k) => { if (c) P.rect(val(k) / f, 0, val(k) * f, h(k), { color: "blue", alpha: 0.6, stroke: "surface" }); });
      const xs = S.linspace(Math.log(100 / F), Math.log(100 * F), 240).map(Math.exp); P.line(xs, xs.map(x => D.norm.pdf(Math.log(x), mu, sg)), { color: "orange" });
    }
    P.vline(med, { label: "typical ball: " + fmt(med, 0), left: true, dash: [3, 3] }).vline(mean, { label: "average ball: " + fmt(mean, 0), dy: 20 });
    P.legend([{ label: "the 2,000 balls", color: "blue", kind: "rect" }, { label: axis === "lin" ? "lognormal curve" : "normal curve, on the logarithmic axis", color: "orange" }]);
    P.hover(h => { const k = Math.round((Math.log(Math.max(h.x, 1e-9) / 100) / Math.log(f) + steps) / 2); if (k < 0 || k > steps) return null; return { title: "a value of " + fmt(val(k), val(k) < 10 ? 1 : 0), rows: [["bounces to the right", k + " of " + steps], ["balls that ended here", String(cnt[k]), "blue"], ["expected", fmt(N * D.binom.pmf(k, steps, 0.5), 1), "orange"]] }; });
    L.set("med", fmt(med, 0)); L.set("mean", fmt(mean, 0)); L.set("max", fmt(mx, 0)); L.set("top", pct(top10, 0));
    L.say(axis === "lin"
      ? "Half the balls end at or below " + fmt(med, 0) + ", yet the average ball is worth " + fmt(mean, 0) + " (in the long run " + fmt(100 * Math.pow((f + 1 / f) / 2, steps), 0) + "): a few big winners pull the average up. The richest ball reached " + fmt(mx, 0) + ", the poorest " + fmt(mn, mn < 10 ? 1 : 0) + ", and the richest 10 % of the balls hold " + pct(top10, 0) + " of all the value." + (beyond ? " (" + beyond + " balls lie beyond the right edge of the chart.)" : "") + " Now switch the axis to “logarithmic”."
      : "On a logarithmic axis equal distances mean equal <i>factors</i>: every step to the right multiplies the value by the same amount. Seen this way, the lopsided pile is a symmetric bell again. The logarithm of the value is a sum of small pushes and therefore normal; the value itself is lognormal.");
  },
  read: T`<p>Each bar covers one possible final value and the values around it; its area is the share of balls that ended there. On the ordinary axis the bars on the right are wide and low, because the possible values lie further and further apart. The dotted line marks the typical ball, the dashed line the average ball.</p>`,
  tryit: ["With 12 pegs and a factor of 1.25: where is the typical ball, where the average ball? Why do they differ?", "Switch to the logarithmic axis. What shape appears?", "Raise the factor to 1.5 or the number of pegs to 40. What happens to the share held by the richest 10 %?"],
  shows: T`<p>Multiplying many small random factors gives a lopsided distribution with a long right tail. Its logarithm is a sum and therefore bell-shaped. In such data the average lies well above the typical value, and a small share of the cases holds most of the total.</p>`
});

/* ------------------------------------------------------------------ 11 t: Gosset's rubber ruler */
SVL.lab("u03-student", {
  title: "Gosset's rubber ruler",
  lead: T`5,000 small samples are drawn from a bell-shaped population with a known mean. For every sample we work out how many <i>estimated</i> standard errors its average lies from the truth: its t value.`,
  controls: [R("n", "Measurements per sample", 2, 30, 1, 4, { sim: true }), B("again", "Draw 5,000 new samples", { again: true })],
  plots: [{ id: "t", height: 250, title: "The 5,000 t values" }, { id: "s", height: 250, title: "The rubber ruler: the standard deviation each sample reported" }],
  cols: 2,
  stats: [["sim", "t values beyond ±1.96, simulated"], ["tt", "The t curve predicts"], ["nn", "The bell curve predicts"], ["mult", "To catch 95 %, go out to"]],
  sim(L) {
    const r = L.rng, n = L.s.n, ts = [], ss = [];
    for (let i = 0; i < 5000; i++) { let sum = 0, sq = 0; for (let j = 0; j < n; j++) { const z = r.norm(); sum += z; sq += z * z; } const m = sum / n, s = Math.sqrt(Math.max(1e-12, (sq - n * m * m) / (n - 1))); ts.push(m / (s / Math.sqrt(n))); ss.push(s); }
    L.data = { ts, ss };
  },
  draw(L) {
    const n = L.s.n, df = n - 1, { ts, ss } = L.data, N = ts.length, A = L.P.t, Bq = L.P.s;
    const h = S.hist(ts, -6, 6, 48), mids = h.counts.map((_, i) => (h.edges[i] + h.edges[i + 1]) / 2), dens = h.counts.map(c => c / (N * h.width));
    A.begin([-6, 6], [0, 0.44], { xlabel: "t value: distance from the truth in estimated standard errors", yaxis: false, grid: false, xticks: [-6, -4, -2, 0, 2, 4, 6] });
    A.bars(mids, dens, { w: h.width, color: "blue", alpha: mids.map(m => (Math.abs(m) > 1.96 ? 0.9 : 0.4)), radius: 2 });
    A.fn(x => D.norm.pdf(x), -6, 6, { color: "aqua", dash: [6, 4] }).fn(x => D.t.pdf(x, df), -6, 6, { color: "orange" }).vline(-1.96, { dash: [3, 3] }).vline(1.96, { dash: [3, 3], label: "±1.96" });
    A.legend([{ label: "simulated t values (dark: beyond ±1.96)", color: "blue", kind: "rect" }, { label: "t curve, " + df + (df === 1 ? " degree" : " degrees") + " of freedom", color: "orange" }, { label: "bell curve", color: "aqua", kind: "dash" }]);
    A.hover(hv => ({ x: hv.x, title: "t = " + fmt(hv.x, 2), rows: [["simulated values further out than this", pct(ts.filter(v => Math.abs(v) > Math.abs(hv.x)).length / N, 1), "blue"], ["t curve", pct(2 * D.t.sf(Math.abs(hv.x), df), 1), "orange"], ["bell curve", pct(2 * D.norm.sf(Math.abs(hv.x)), 1), "aqua"]] }));
    const hs = S.hist(ss, 0, 2.6, 39), ms = hs.counts.map((_, i) => (hs.edges[i] + hs.edges[i + 1]) / 2), ds = hs.counts.map(c => c / (N * hs.width));
    Bq.begin([0, 2.6], [0, Math.max(...ds) * 1.18], { xlabel: "standard deviation reported by the sample (true value: 1)", yaxis: false, grid: false });
    Bq.bars(ms, ds, { w: hs.width, color: "blue", alpha: ms.map(m => (m < 1 ? 0.9 : 0.4)), radius: 2 }).vline(1, { label: "true value" });
    Bq.legend([{ label: "samples whose ruler came out too short (dark) or too long", color: "blue", kind: "rect" }]);
    Bq.hover(hv => ({ x: hv.x, title: "reported: " + fmt(hv.x, 2), rows: [["samples reporting less than this", pct(ss.filter(v => v < hv.x).length / N, 1), "blue"]] }));
    const sim = ts.filter(v => Math.abs(v) > 1.96).length / N, tt = 2 * D.t.sf(1.96, df), mult = D.t.q(0.975, df), short = ss.filter(v => v < 1).length / N, half = ss.filter(v => v < 0.5).length / N;
    L.set("sim", pct(sim, 1)); L.set("tt", pct(tt, 1)); L.set("nn", "5.0 %"); L.set("mult", "±" + fmt(mult, 2));
    L.say("With " + n + " measurements per sample, " + pct(sim, 1) + " of the t values lie beyond ±1.96, where the bell curve promises 5 %. The cause is on the right: in " + pct(short, 0) + " of the samples the reported standard deviation is smaller than the true one, and in " + pct(half, 0) + " it is less than half of it. A ruler that is too short makes the average look too far from the truth. "
      + (n >= 25 ? "With this many measurements the ruler is almost reliable, and the t curve nearly coincides with the bell curve: the multiplier is " + fmt(mult, 2) + " instead of 1.96." : "To catch 95 % of the t values you must go out to ±" + fmt(mult, 2) + " standard errors instead of ±1.96."));
  },
  read: T`<p>Left: the t values of all samples as a histogram, with the t curve (solid) and the standard bell curve (dashed). Right: the standard deviation that each sample reported; the true value is 1.</p>`,
  tryit: ["Set 2, 3, 5, 10 and 30 measurements. How does the share beyond ±1.96 change?", "With 3 measurements: how often does the ruler come out shorter than half its true length?", "From how many measurements on would you be content with the bell curve?"],
  shows: T`<p>When the spread has to be estimated from a handful of values, extreme t values become much more common than on the bell curve. The t distribution accounts for exactly that, and it merges with the bell curve as the sample grows.</p>`
});

/* ------------------------------------------------------------------ 12 chi-square: darts */
SVL.lab("u03-darts", {
  title: "Darts around the bullseye",
  lead: T`600 darts. Each misses a little to the side and a little in height; both misses follow a bell curve with a standard deviation of one ring. The chart on the right adds up squared misses.`,
  controls: [R("k", "Squared misses added up (degrees of freedom)", 1, 10, 1, 2), B("again", "Throw 600 new darts", { again: true })],
  plots: [{ id: "board", height: 300, title: "Where the darts landed" }, { id: "q", height: 300, title: "The total squared miss of each dart" }],
  cols: 2,
  stats: [["m", "Average total, simulated"], ["th", "Average total, in theory"], ["q95", "95 % of the totals lie below"], ["in", "Darts below that limit"]],
  sim(L) { const r = L.rng; L.data = S.range(600, () => S.range(10, () => r.norm())); },
  draw(L) {
    const k = L.s.k, d = L.data, N = d.length, Bd = L.P.board, Q = L.P.q, q95 = D.chi2.q(0.95, k), qs = d.map(z => { let s = 0; for (let i = 0; i < k; i++) s += z[i] * z[i]; return s; }), inn = qs.map(v => v <= q95);
    Bd.begin([-3.7, 3.7], [-3.7, 3.7], { equal: "fit", xlabel: "miss to the side, in rings", ylabel: "miss in height" });
    const th = S.linspace(0, 2 * Math.PI, 121), ring = (rr, o) => Bd.line(th.map(a => rr * Math.cos(a)), th.map(a => rr * Math.sin(a)), o);
    [1, 2, 3].forEach(rr => ring(rr, { color: "mute", width: 1 }));
    const ix = S.range(N).filter(i => inn[i]), ox = S.range(N).filter(i => !inn[i]);
    Bd.dots(ix.map(i => d[i][0]), ix.map(i => d[i][1]), { color: "blue", r: 2.5, alpha: 0.6, ring: false }).dots(ox.map(i => d[i][0]), ox.map(i => d[i][1]), { color: "orange", shape: "diamond", r: 4.2 });
    if (k === 1) { Bd.vline(-1.96, { dash: [5, 4] }); Bd.vline(1.96, { dash: [5, 4] }); } else if (k === 2) ring(Math.sqrt(q95), { color: "ink", width: 1.6, dash: [5, 4] });
    Bd.legend([{ label: "total below the 95 % limit", color: "blue", kind: "dot" }, { label: "total above it", color: "orange", kind: "diamond" }, { label: "rings: 1, 2 and 3 standard deviations", color: "mute" }].concat(k <= 2 ? [{ label: "the 95 % limit", color: "ink", kind: "dash" }] : []));
    Bd.hover(null);
    const xmax = D.chi2.q(0.995, k), h = S.hist(qs, 0, xmax, 36), mids = h.counts.map((_, i) => (h.edges[i] + h.edges[i + 1]) / 2), dens = h.counts.map(c => c / (N * h.width));
    Q.begin([0, xmax], [0, Math.max(...dens) * 1.15], { xlabel: "sum of " + k + " squared " + (k === 1 ? "miss" : "misses"), yaxis: false, grid: false });
    Q.bars(mids, dens, { w: h.width, color: mids.map(m => (m > q95 ? "orange" : "blue")), alpha: 0.7, radius: 2 }).fn(x => D.chi2.pdf(x, k), xmax * 1e-3, xmax, { color: "aqua", width: 2.5 }).vline(q95, { label: "95 % below " + fmt(q95, 2), left: true });
    Q.legend([{ label: "totals of the 600 darts", color: "blue", kind: "rect" }, { label: "the largest totals", color: "orange", kind: "rect" }, { label: "chi-square curve, " + k + (k === 1 ? " degree" : " degrees") + " of freedom", color: "aqua" }]);
    Q.hover(hv => ({ x: hv.x, title: "a total of " + fmt(hv.x, 2), rows: [["darts with a smaller total", pct(qs.filter(v => v < hv.x).length / N, 1), "blue"], ["chi-square curve", pct(D.chi2.cdf(hv.x, k), 1), "aqua"]] }));
    const nin = inn.filter(Boolean).length;
    L.set("m", fmt(S.mean(qs), 2)); L.set("th", String(k)); L.set("q95", fmt(q95, 2)); L.set("in", nin + " of 600 (" + pct(nin / N, 1) + ")");
    L.say(k === 1 ? "Only the sideways miss counts. Its square is small most of the time, because most misses are small, and now and then large: 95 % of the squares lie below 3.84, which is 1.96 squared. The two dashed lines on the board mark the same limit."
      : k === 2 ? "Squared sideways miss plus squared miss in height: by Pythagoras, the squared distance from the bullseye. 95 % of the totals lie below 5.99, so 95 % of the darts land within √5.99 = 2.45 rings of the centre (the dashed circle). The average total is 2, because each squared miss contributes 1 on average."
      : "A flat board has only two directions, so the extra misses cannot be drawn on it. Think of " + k + " independent misses instead, such as a drone that drifts sideways, forwards and in height. The average total rises by 1 with every miss added (here " + k + "), and the lopsided curve slowly turns into a bell.");
  },
  read: T`<p>Left: the dartboard, with rings at 1, 2 and 3 standard deviations from the bullseye. Right: for every dart the total of its squared misses, as a histogram, with the chi-square curve. Darts whose total lies above the 95 % limit are drawn as orange diamonds on the board and as orange bars on the right.</p>`,
  tryit: ["With 2 squared misses: what share of the darts lands inside the first ring, and inside the second? Hover over the right-hand chart at a total of 1 and of 4, the squared distances of the two rings.", "Set 1 squared miss. Why is the curve highest right at zero?", "Raise the number to 10. Where is the peak of the curve now, and what does its shape begin to resemble?"],
  shows: T`<p>A sum of squared bell-curve misses is never negative, averages exactly the number of misses added, and has a long right tail. Its upper 5 % limit is the yardstick for “more misfit than chance would produce”.</p>`
});

/* ------------------------------------------------------------------ 13 F: two bakers */
SVL.lab("u03-bakers", {
  title: "Two equally consistent bakers",
  lead: T`Both bakers work with the same true spread: a standard deviation of 10 g around 500 g. A judge weighs a few loaves from each and divides the two variances. 4,000 such contests are simulated.`,
  controls: [R("n1", "Loaves weighed from baker A", 3, 40, 1, 6, { sim: true }), R("n2", "Loaves weighed from baker B", 3, 40, 1, 6, { sim: true }), B("next", "Show another contest", { primary: true }), B("again", "4,000 new contests", { again: true })],
  plots: [{ id: "one", height: 136, title: "One contest: the loaves on the scale" }, { id: "main", height: 250, title: "The variance ratios of all 4,000 contests" }],
  stats: [["r", "This contest: variance A ÷ variance B"], ["two", "Contests with a ratio above 2 or below ½"], ["q", "Ratio exceeded in only 5 % of contests"]],
  sim(L) {
    const r = L.rng, { n1, n2 } = L.s, ratios = [], shown = [];
    for (let i = 0; i < 4000; i++) { const a = S.range(n1, () => r.norm(500, 10)), b = S.range(n2, () => r.norm(500, 10)); ratios.push(S.variance(a) / S.variance(b)); if (i < 40) shown.push([a, b]); }
    L.data = { ratios, shown, i: 0 };
  },
  actions: { next(L) { L.data.i = (L.data.i + 1) % L.data.shown.length; } },
  draw(L) {
    const { n1, n2 } = L.s, d1 = n1 - 1, d2 = n2 - 1, { ratios, shown, i } = L.data, N = ratios.length, [a, b] = shown[i], sa = S.sd(a), sb = S.sd(b), ratio = ratios[i], One = L.P.one, P = L.P.main;
    One.begin([462, 538], [0.35, 2.75], { yaxis: false, grid: false, xgrid: true, xlabel: "weight of a loaf in grams", ml: 30 });
    [[a, sa, 2, "A"], [b, sb, 1, "B"]].forEach(row => {
      One.dots(row[0], row[0].map(() => row[2]), { color: "blue", r: 4.5, alpha: 0.75 }).hbar(row[2] - 0.36, S.mean(row[0]) - row[1], S.mean(row[0]) + row[1], { color: "ink", width: 1.5, cap: 4 });
      One.textPx(8, One.Y(row[2]) + 4, row[3], { weight: 600, color: "ink", size: 13 }).text(538, row[2] - 0.36, "sd " + fmt(row[1], 1) + " g", { align: "right", dy: -5, color: "ink", size: 11.5 });
    });
    One.legend([{ label: "one loaf", color: "blue", kind: "dot" }, { label: "average ± one standard deviation of the loaves weighed", color: "ink" }]);
    const q95 = D.F.q(0.95, d1, d2), xmax = Math.min(8, Math.max(3, D.F.q(0.985, d1, d2))), h = S.hist(ratios, 0, xmax, 40), mids = h.counts.map((_, j) => (h.edges[j] + h.edges[j + 1]) / 2), dens = h.counts.map(c => c / (N * h.width));
    P.begin([0, xmax], [0, Math.max(...dens) * 1.18], { xlabel: "variance of A's loaves ÷ variance of B's loaves", yaxis: false, grid: false });
    P.bars(mids, dens, { w: h.width, color: "blue", alpha: mids.map(m => (m > 2 || m < 0.5 ? 0.9 : 0.4)), radius: 2 }).fn(x => D.F.pdf(x, d1, d2), xmax * 1e-3, xmax, { color: "orange" });
    P.vline(1, { dash: [3, 3], color: "ink2" }); if (q95 < xmax) P.vline(q95, { label: "5 % beyond " + fmt(q95, 2) }); if (ratio <= xmax) P.dots([ratio], [0], { color: "ink", shape: "triangle", r: 6 });
    P.legend([{ label: "simulated ratios (dark: above 2 or below ½)", color: "blue", kind: "rect" }, { label: "F curve, " + d1 + " and " + d2 + " degrees of freedom", color: "orange" }, { label: "the contest shown above", color: "ink", kind: "triangle" }]);
    P.hover(hv => ({ x: hv.x, title: "a ratio of " + fmt(hv.x, 2), rows: [["contests with a larger ratio", pct(ratios.filter(v => v > hv.x).length / N, 1), "blue"], ["F curve", pct(D.F.sf(hv.x, d1, d2), 1), "orange"]] }));
    const two = ratios.filter(v => v > 2 || v < 0.5).length / N, twoT = D.F.sf(2, d1, d2) + D.F.cdf(0.5, d1, d2);
    L.set("r", fmt(ratio, 2)); L.set("two", pct(two, 0) + " (theory " + pct(twoT, 0) + ")"); L.set("q", fmt(q95, 2));
    L.say("In this contest baker A's loaves have a standard deviation of " + fmt(sa, 1) + " g and baker B's of " + fmt(sb, 1) + " g: a variance ratio of " + fmt(ratio, 2) + ". Yet both bake with exactly the same consistency. Across all contests, " + pct(two, 0) + " end with a ratio above 2 or below ½. With " + n1 + " and " + n2 + " loaves, only a ratio above " + fmt(q95, 2) + " would be unusual enough to suspect that A is really the more erratic baker.");
  },
  read: T`<p>Top: the loaves of one contest, one dot per loaf, with the average and standard deviation of each baker's loaves. Bottom: the ratio of the two variances for every contest, with the F curve. The triangle marks the contest shown above.</p>`,
  tryit: ["Press “Show another contest” ten times. How often does one baker look clearly worse than the other?", "Weigh 40 loaves from each baker instead of 6. What happens to the histogram and to the 5 % limit?", "Weigh 40 loaves from A and 3 from B. Which sample decides how wild the ratio is?"],
  shows: T`<p>A ratio of two estimated variances scatters widely around 1 when the samples are small, even if the true spreads are identical. The F distribution says how widely, and so tells you which ratios deserve attention.</p>`
});

/* ------------------------------------------------------------------ the family tree */
const TREE = {
  /* key: [column 0–3, row 0–3 from the top, label, group: c = counting, m = measuring, s = statistic] */
  nodes: {
    bern: [0, 0, "Bernoulli", "c"], geom: [1, 0, "Geometric", "c"], expo: [2, 0, "Exponential", "m"], gamma: [3, 0, "Gamma", "m"],
    binom: [0, 1, "Binomial", "c"], pois: [1, 1, "Poisson", "c"], chi2: [3, 1, "Chi-square", "s"],
    beta: [0, 2, "Beta", "m"], norm: [1, 2, "Normal", "m"], t: [2, 2, "t", "s"], F: [3, 2, "F", "s"],
    unif: [0, 3, "Uniform", "m"], lnorm: [1, 3, "Lognormal", "m"]
  },
  edges: [
    ["bern", "binom", "add up n tries"], ["bern", "geom", "count the tries until the first yes"], ["binom", "pois", "endlessly many tries, each with a tiny chance"],
    ["geom", "expo", "tries follow each other ever faster: a count becomes a time"], ["pois", "expo", "measure the gaps between the events"], ["expo", "gamma", "add up k waits"],
    ["binom", "norm", "many tries"], ["pois", "norm", "a large average"], ["gamma", "norm", "many waits"], ["gamma", "chi2", "one particular gamma curve"],
    ["norm", "chi2", "square and add up"], ["norm", "t", "divide by an estimated spread"], ["chi2", "t", "supplies the estimated spread"], ["chi2", "F", "ratio of two"], ["t", "F", "square it"],
    ["norm", "lnorm", "multiply instead of add"], ["unif", "beta", "flat start, sharpened by evidence"], ["beta", "binom", "describes the unknown chance p"]
  ],
  rel: {
    all: "Arrows lead from a distribution to one that is built from it. Choose a distribution in the list, or click its box, to see its relatives.",
    bern: "<b>Bernoulli</b> is the atom of the counting distributions. Add up n of its tries and you have the <b>binomial</b>. Count the tries until the first yes and you have the <b>geometric</b>.",
    binom: "<b>Binomial</b> is n Bernoulli tries added up. With endlessly many tries and a tiny chance each it turns into the <b>Poisson</b>. With at least about 10 expected successes and 10 expected failures its bars form a <b>normal</b> bell. What you know about its chance p after seeing data is a <b>beta</b> curve.",
    geom: "<b>Geometric</b> counts Bernoulli tries until the first success. Let the tries follow each other ever faster, each with an ever smaller chance, and the count of tries becomes a waiting time: the <b>exponential</b>. Neither has a memory.",
    pois: "<b>Poisson</b> is the binomial with endlessly many tries and a tiny chance each. The gaps between its events are <b>exponential</b>. With a large average its bars form a <b>normal</b> bell.",
    unif: "<b>Uniform</b> is the flat curve. As a statement about an unknown share it says “I know nothing yet”, and that is the <b>beta</b> distribution with a = b = 1.",
    norm: "<b>Normal</b> is where sums end up: the <b>binomial</b>, the <b>Poisson</b> and the <b>gamma</b> all approach it as they add up more pieces. Multiply instead of adding and you get the <b>lognormal</b>. Square normal values and add them up and you get the <b>chi-square</b>. Divide a normal value by an estimated spread and you get <b>t</b>.",
    expo: "<b>Exponential</b> is the waiting time between the events of a <b>Poisson</b> stream and the continuous twin of the <b>geometric</b>. Add up k exponential waits and you have the <b>gamma</b>.",
    gamma: "<b>Gamma</b> is k exponential waits added up. With many waits it approaches the <b>normal</b>. The <b>chi-square</b> is one particular gamma curve.",
    beta: "<b>Beta</b> describes an unknown share. It starts from the flat <b>uniform</b> curve and sharpens with every observation. It is the mirror image of the <b>binomial</b>: the binomial gives the count for a known chance, the beta the chance for a known count.",
    lnorm: "<b>Lognormal</b> is the <b>normal</b> distribution on a multiplying scale: its logarithm is normal. Sums of many small pushes are normal, products of many small pushes are lognormal.",
    t: "<b>t</b> is a <b>normal</b> quantity divided by a spread that had to be estimated, and that estimate behaves like a <b>chi-square</b>. With many degrees of freedom the estimate is reliable and t becomes the standard normal. A squared t value is an <b>F</b> value.",
    chi2: "<b>Chi-square</b> is squared <b>normal</b> values added up, and a special <b>gamma</b> curve. It supplies the uncertain yardstick inside <b>t</b>, and the ratio of two chi-squares is <b>F</b>.",
    F: "<b>F</b> is the ratio of two <b>chi-square</b> quantities, each divided by its degrees of freedom. The square of a <b>t</b> value is an F value with one degree of freedom on top."
  }
};
const GROUPS = { c: ["blue", "counting"], m: ["aqua", "measuring"], s: ["orange", "statistics"] };
SVL.lab("u03-map", {
  title: "The family tree of the thirteen", simulated: false,
  lead: T`Every arrow leads from one distribution to another that is built from it. Pick a distribution to see where it comes from and what grows out of it.`,
  controls: [O("focus", "Show the relatives of", [["all", "all of them"]].concat(Object.keys(TREE.nodes).map(k => [k, TREE.nodes[k][2]])), "all")],
  plots: [{ id: "main", height: 320, label: "Diagram of the thirteen distributions with arrows from each distribution to those built from it" }],
  draw(L) {
    const P = L.P.main, focus = L.s.focus; P.begin([0, 1], [0, 1], { xaxis: false, yaxis: false, grid: false, ml: 4, mr: 4 });
    const c = P.ctx, small = P.pw < 500, bw = Math.min(124, P.pw / 4 - (small ? 17 : 26)), bh = small ? 24 : 30, fs = small ? 10.5 : 13, ah = small ? 6 : 9, gap = small ? 3 : 5, box = {};
    Object.keys(TREE.nodes).forEach(k => { const nd = TREE.nodes[k]; box[k] = { x: P.m.l + P.pw * (nd[0] + 0.5) / 4, y: P.m.t + bh / 2 + 6 + (P.ph - bh - 12) * nd[1] / 3, g: nd[3], label: nd[2] }; });
    const linked = k => focus === "all" || k === focus || TREE.edges.some(e => (e[0] === focus && e[1] === k) || (e[1] === focus && e[0] === k));
    c.save();
    TREE.edges.forEach(e => {
      const a = box[e[0]], b = box[e[1]], dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, on = focus === "all" || e[0] === focus || e[1] === focus;
      const cut = Math.min(Math.abs(ux) > 1e-9 ? (bw / 2 + gap) / Math.abs(ux) : Infinity, Math.abs(uy) > 1e-9 ? (bh / 2 + gap) / Math.abs(uy) : Infinity), x0 = a.x + ux * cut, y0 = a.y + uy * cut, x1 = b.x - ux * cut, y1 = b.y - uy * cut;
      c.globalAlpha = on ? 1 : 0.18; c.strokeStyle = c.fillStyle = SVL.color(on && focus !== "all" ? "ink" : "ink2"); c.lineWidth = on && focus !== "all" ? 2 : 1.4;
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - ux * ah * 0.55, y1 - uy * ah * 0.55); c.stroke();
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - ux * ah - uy * ah / 2, y1 - uy * ah + ux * ah / 2); c.lineTo(x1 - ux * ah + uy * ah / 2, y1 - uy * ah - ux * ah / 2); c.closePath(); c.fill();
    });
    Object.keys(box).forEach(k => {
      const b = box[k], col = GROUPS[b.g][0], x = b.x - bw / 2, y = b.y - bh / 2, on = linked(k), r = b.g === "m" ? bh / 2 : 0, cutc = b.g === "s" ? (small ? 6 : 8) : 0;
      c.globalAlpha = on ? 1 : 0.3; c.beginPath();
      if (cutc) { c.moveTo(x + cutc, y); c.lineTo(x + bw - cutc, y); c.lineTo(x + bw, y + cutc); c.lineTo(x + bw, y + bh - cutc); c.lineTo(x + bw - cutc, y + bh); c.lineTo(x + cutc, y + bh); c.lineTo(x, y + bh - cutc); c.lineTo(x, y + cutc); c.closePath(); }
      else if (r && c.roundRect) c.roundRect(x, y, bw, bh, r); else c.rect(x, y, bw, bh);
      c.fillStyle = SVL.color("surface"); c.fill(); c.fillStyle = SVL.rgba(col, 0.16); c.fill(); c.lineWidth = k === focus ? 3.2 : 1.8; c.strokeStyle = SVL.color(col); c.stroke();
      c.fillStyle = SVL.color("ink"); c.font = P.font(fs, k === focus ? 700 : 500); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(b.label, b.x, b.y + 0.5);
    });
    c.restore();
    P.legend([{ label: "counting", color: "blue", kind: "square" }, { label: "measuring", color: "aqua", kind: "circle" }, { label: "distributions of statistics", color: "orange", kind: "diamond" }]);
    P.click(h => { const k = Object.keys(box).find(q => Math.abs(h.px - box[q].x) <= bw / 2 + 3 && Math.abs(h.py - box[q].y) <= bh / 2 + 3); L.ctl.focus.set(k && k !== focus ? k : "all"); L.redraw(); });
    const mine = focus === "all" ? [] : TREE.edges.filter(e => e[0] === focus || e[1] === focus);
    L.say(TREE.rel[focus] + (mine.length ? "<br>" + mine.map(e => "<span style=\"white-space:nowrap\">" + TREE.nodes[e[0]][2] + " → " + TREE.nodes[e[1]][2] + ":</span> " + e[2]).join("; ") + "." : ""));
  },
  read: T`<p>Square boxes are the counting distributions, round boxes the measuring ones, boxes with cut corners the distributions of statistics. An arrow from A to B means: B is built from A, in the way named in the text below the chart.</p>`,
  tryit: ["Pick “Normal”. How many of the other twelve are directly connected to it?", "Follow the top row from Bernoulli to gamma. Which single idea changes at each step?", "Which distributions lead to the bell curve when “many” of something are added up?"],
  shows: T`<p>The thirteen distributions are one family. Most are built from yes-or-no tries or from the bell curve by a few operations: adding up, waiting, squaring, dividing, multiplying.</p>`
});

SVL.lab("u03-approx", {
  title: "Three distributions that often agree", simulated: false,
  lead: T`The bars are exact binomial probabilities. The squares are a Poisson distribution with the same mean, the curve a normal distribution with the same mean and standard deviation. When do the shortcuts work?`,
  controls: [R("n", "Number of tries n", 5, 400, 5, 50), R("p", "Success probability p", 0.005, 0.5, 0.005, 0.1, { fmt: v => pct(v, 1) })],
  plots: [{ id: "main", height: 290, label: "Binomial probabilities with Poisson and normal approximations" }],
  stats: [["m", "Expected successes n·p"], ["ep", "Largest error of the Poisson shortcut"], ["en", "Largest error of the normal shortcut"]],
  draw(L) {
    const { n, p } = L.s, m = n * p, sd = Math.sqrt(m * (1 - p)), lo = Math.max(0, Math.floor(m - 4.5 * sd)), hi = Math.min(n, Math.ceil(m + 4.5 * sd) + 1), ks = S.range(hi - lo + 1, i => lo + i), P = L.P.main;
    const bi = ks.map(k => D.binom.pmf(k, n, p)), po = ks.map(k => D.pois.pmf(k, m)), no = ks.map(k => D.norm.cdf(k + 0.5, m, sd) - D.norm.cdf(k - 0.5, m, sd));
    let ep = 0, en = 0; for (let k = 0; k <= n; k++) { const bb = D.binom.pmf(k, n, p); ep = Math.max(ep, Math.abs(bb - D.pois.pmf(k, m))); en = Math.max(en, Math.abs(bb - (D.norm.cdf(k + 0.5, m, sd) - D.norm.cdf(k - 0.5, m, sd)))); }
    P.begin([lo - 0.7, hi + 0.7], [0, Math.max(...bi, ...po) * 1.15], { xlabel: "number of successes", yfmt: pc, ylabel: "probability" });
    P.bars(ks, bi, { w: 1, color: "blue", alpha: 0.55 }).fn(x => D.norm.pdf(x, m, sd), lo - 0.7, hi + 0.7, { color: "aqua" }).dots(ks, po, { color: "orange", shape: "square", r: 4 });
    P.legend([{ label: "binomial (exact)", color: "blue", kind: "rect" }, { label: "Poisson with the same mean", color: "orange", kind: "square" }, { label: "normal with the same mean and spread", color: "aqua" }]);
    P.hover(h => { const k = Math.round(h.x); if (k < lo || k > hi) return null; return { x: k, title: k + " successes", rows: [["binomial", pct(D.binom.pmf(k, n, p), 2), "blue"], ["Poisson", pct(D.pois.pmf(k, m), 2), "orange"], ["normal", pct(D.norm.cdf(k + 0.5, m, sd) - D.norm.cdf(k - 0.5, m, sd), 2), "aqua"]] }; });
    L.set("m", fmt(m, 1)); L.set("ep", pct(ep, 2)); L.set("en", pct(en, 2));
    const skew = (1 - 2 * p) / sd, okP = p <= 0.05, midP = !okP && p <= 0.12, okN = m >= 10 && n * (1 - p) >= 10, symN = !okN && n >= 10 && skew < 0.2;
    L.say((okP ? "<b>Poisson works:</b> the success probability is small, so only the expected count matters. " : midP ? "<b>Poisson is roughly right:</b> the success probability is not quite small, so the binomial is a little narrower than a Poisson with the same mean. " : "<b>Poisson is off:</b> the success probability is not small, so the binomial is clearly narrower than a Poisson with the same mean. ") + (okN ? "<b>Normal works:</b> at least 10 successes and 10 failures are expected, enough for the bars to look like a bell." : symN ? "<b>Normal works here too:</b> fewer than 10 successes are expected, but with a chance close to 50 % the bars are nearly symmetric, and that is what the bell needs." : "<b>Normal is off:</b> fewer than 10 successes are expected, so the bars are lopsided and squeezed against zero; a symmetric bell cannot follow them."));
  },
  read: T`<p>Where a square sits on top of a bar, the Poisson shortcut is right for that count. Where the curve passes through the bar tops, the normal shortcut is right.</p>`,
  tryit: ["n = 400, p = 0.5 %: rare events. Which shortcut fits, which does not?", "n = 100, p = 50 %: a coin. Now the other way round. Why?", "Find a setting where all three agree, and one where neither shortcut is good."],
  shows: T`<p>Rules of thumb worth keeping: Poisson for many tries with a small probability; normal once at least about 10 successes and 10 failures are expected (earlier if the chance is close to 50 %). Outside these zones, use the exact binomial.</p>`
});

/* ------------------------------------------------------------------ all thirteen in one place (explorer and recognition game) */
const FAM = {
  bern: { name: "Bernoulli: one yes-or-no try", disc: true, xl: "outcome (0 = no, 1 = yes)", a: { label: "Chance of a yes p", min: 0.01, max: 0.99, step: 0.01, value: 0.8 }, story: "A single try with two possible outcomes: one penalty kick, one patient, one coin. The smallest distribution there is.",
    pmf: (k, a) => (k === 1 ? a : k === 0 ? 1 - a : 0), cdf: (k, a) => (k < 0 ? 0 : k < 1 ? 1 - a : 1), lo: () => 0, hi: () => 1, mean: a => a, sd: a => Math.sqrt(a * (1 - a)) },
  binom: { name: "Binomial: successes in n tries", disc: true, xl: "number of successes", a: { label: "Number of tries n", min: 1, max: 200, step: 1, value: 20 }, b: { label: "Success probability p", min: 0.01, max: 0.99, step: 0.01, value: 0.3 }, story: "Counts how many of n independent tries succeed, when each succeeds with probability p. Passengers who turn up for a flight, defective parts in a sample, buyers among visitors.",
    pmf: (k, a, b) => D.binom.pmf(k, a, b), cdf: (k, a, b) => D.binom.cdf(k, a, b), lo: (a, b) => Math.max(0, D.binom.q(0.0005, a, b) - 1), hi: (a, b) => Math.min(a, D.binom.q(0.9995, a, b) + 1), mean: (a, b) => a * b, sd: (a, b) => Math.sqrt(a * b * (1 - b)) },
  geom: { name: "Geometric: tries until the first success", disc: true, xl: "tries until the first success", a: { label: "Chance of success on each try p", min: 0.03, max: 0.9, step: 0.01, value: 0.17 }, story: "Counts the tries until something works for the first time, when every try has the same chance: rolls until the first six, calls until you get through.",
    pmf: (k, a) => D.geom.pmf(k, a), cdf: (k, a) => D.geom.cdf(k, a), lo: () => 1, hi: a => Math.max(3, Math.ceil(Math.log(0.002) / Math.log(1 - a))), mean: a => 1 / a, sd: a => Math.sqrt(1 - a) / a },
  pois: { name: "Poisson: events in an interval", disc: true, xl: "number of events", a: { label: "Average number of events λ", min: 0.2, max: 40, step: 0.2, value: 4 }, story: "Counts events that arrive independently at a steady average rate: horse kicks per corps and year, calls per hour, new patients per quarter.",
    pmf: (k, a) => D.pois.pmf(k, a), cdf: (k, a) => D.pois.cdf(k, a), lo: () => 0, hi: a => D.pois.q(0.9995, a) + 1, mean: a => a, sd: a => Math.sqrt(a) },
  unif: { name: "Uniform: equally likely between two limits", a: { label: "Lower limit a", min: 0, max: 50, step: 1, value: 0 }, b: { label: "Width b − a", min: 1, max: 50, step: 1, value: 10 }, story: "Every value between two limits is equally likely: the wait for a punctual tram, a rounding error, a random number.",
    pdf: (x, a, b) => D.unif.pdf(x, a, a + b), cdf: (x, a, b) => D.unif.cdf(x, a, a + b), lo: (a, b) => a - 0.15 * b, hi: (a, b) => a + 1.15 * b, mean: (a, b) => a + b / 2, sd: (a, b) => b / Math.sqrt(12) },
  norm: { name: "Normal: sum of many small effects", a: { label: "Mean μ", min: 20, max: 80, step: 1, value: 50 }, b: { label: "Standard deviation σ", min: 2, max: 20, step: 0.5, value: 10 }, story: "The bell curve. It appears when many small independent pushes add up: the Galton board, body height, measurement error, averages of samples.",
    pdf: (x, a, b) => D.norm.pdf(x, a, b), cdf: (x, a, b) => D.norm.cdf(x, a, b), lo: () => 0, hi: () => 100, mean: a => a, sd: (a, b) => b },
  expo: { name: "Exponential: waiting for a random event", a: { label: "Average waiting time", min: 1, max: 40, step: 1, value: 10 }, story: "The waiting time until the next event when events strike at random: the life of a wine glass, the gap between two calls. Many short waits, a few very long ones, and no memory.",
    pdf: (x, a) => D.expo.pdf(x, 1 / a), cdf: (x, a) => D.expo.cdf(x, 1 / a), lo: () => 0, hi: a => a * 6, mean: a => a, sd: a => a },
  gamma: { name: "Gamma: waiting for the k-th event", a: { label: "Number of events to wait for (shape k)", min: 0.5, max: 20, step: 0.5, value: 3 }, b: { label: "Average gap between events (scale)", min: 0.5, max: 10, step: 0.5, value: 4 }, story: "The total waiting time until k random events have happened: the angler's third fish. With k = 1 it is the exponential distribution; with large k it approaches a bell curve.",
    pdf: (x, a, b) => D.gamma.pdf(x, a, b), cdf: (x, a, b) => D.gamma.cdf(x, a, b), lo: () => 0, hi: (a, b) => D.gamma.q(0.997, a, b), mean: (a, b) => a * b, sd: (a, b) => Math.sqrt(a) * b },
  beta: { name: "Beta: an uncertain share", cap: 12, a: { label: "Successes seen, plus one (a)", min: 0.5, max: 40, step: 0.5, value: 4 }, b: { label: "Failures seen, plus one (b)", min: 0.5, max: 40, step: 0.5, value: 12 }, story: "Lives between 0 and 1 and describes what you know about a share or a probability: the newcomer's true hit rate. It is the workhorse of week 12.",
    pdf: (x, a, b) => Math.min(D.beta.pdf(x, a, b), 1e3), cdf: (x, a, b) => D.beta.cdf(x, a, b), lo: () => 0, hi: () => 1, mean: (a, b) => a / (a + b), sd: (a, b) => Math.sqrt(a * b / ((a + b) ** 2 * (a + b + 1))) },
  lnorm: { name: "Lognormal: product of many small effects", a: { label: "Median", min: 5, max: 60, step: 1, value: 20 }, b: { label: "Spread on the log scale", min: 0.1, max: 1.5, step: 0.05, value: 0.7 }, story: "Lopsided, with a long right tail. It appears when effects multiply, as on the multiplying Galton board: incomes, claim sizes, order sizes, response times.",
    pdf: (x, a, b) => D.lnorm.pdf(x, Math.log(a), b), cdf: (x, a, b) => D.lnorm.cdf(x, Math.log(a), b), lo: () => 0, hi: (a, b) => D.lnorm.q(0.985, Math.log(a), b), mean: (a, b) => a * Math.exp(b * b / 2), sd: (a, b) => a * Math.exp(b * b / 2) * Math.sqrt(Math.exp(b * b) - 1) },
  t: { name: "t: an average measured in estimated standard errors", a: { label: "Degrees of freedom", min: 1, max: 60, step: 1, value: 4 }, story: "Like the standard bell curve but with heavier tails, because the yardstick itself was estimated from few data (Gosset's rubber ruler). Used for intervals and tests in weeks 5 and 6.",
    pdf: (x, a) => D.t.pdf(x, a), cdf: (x, a) => D.t.cdf(x, a), lo: () => -6, hi: () => 6, mean: a => (a > 1 ? 0 : NaN), sd: a => (a > 2 ? Math.sqrt(a / (a - 2)) : NaN) },
  chi2: { name: "Chi-square: squared misses added up", cap: 1.2, a: { label: "Degrees of freedom k", min: 1, max: 30, step: 1, value: 2 }, story: "The sum of k squared bell-curve misses: the squared distance of a dart from the bullseye, or the total misfit between observed and expected counts (week 7).",
    pdf: (x, a) => D.chi2.pdf(x, a), cdf: (x, a) => D.chi2.cdf(x, a), lo: () => 0, hi: a => D.chi2.q(0.997, a), mean: a => a, sd: a => Math.sqrt(2 * a) },
  F: { name: "F: one variance divided by another", cap: 2.5, a: { label: "Degrees of freedom on top", min: 2, max: 60, step: 1, value: 5 }, b: { label: "Degrees of freedom below", min: 2, max: 60, step: 1, value: 5 }, story: "The ratio of two estimated variances when the true spreads are equal: two bakers, a few loaves each. The yardstick of the analysis of variance in week 7.",
    pdf: (x, a, b) => D.F.pdf(x, a, b), cdf: (x, a, b) => D.F.cdf(x, a, b), lo: () => 0, hi: (a, b) => Math.min(8, D.F.q(0.99, a, b)), mean: (a, b) => (b > 2 ? b / (b - 2) : NaN), sd: (a, b) => (b > 4 ? Math.sqrt(2 * b * b * (a + b - 2) / (a * (b - 2) ** 2 * (b - 4))) : NaN) }
};

/* a plain picture of one distribution: bars for counts, a filled curve for measurements */
const famPic = (P, pic) => {
  const f = FAM[pic.fam], a = pic.a, b = pic.b, lo = pic.xr ? pic.xr[0] : f.lo(a, b), hi = pic.xr ? pic.xr[1] : f.hi(a, b);
  if (f.disc) {
    const ks = S.range(hi - lo + 1, i => lo + i), ps = ks.map(k => f.pmf(k, a, b));
    P.begin([lo - 0.7, hi + 0.7], [0, Math.max(...ps) * 1.18], { xlabel: pic.xl, ylabel: "probability", yfmt: pc, xticks: ks.length <= 12 ? ks : undefined });
    P.bars(ks, ps, { w: 1, color: "blue", maxw: 70 });
    P.hover(h => { const k = Math.round(h.x); if (k < lo || k > hi) return null; return { x: k, title: "exactly " + k, rows: [["probability", pct(f.pmf(k, a, b), 1), "blue"], ["this value or less", pct(f.cdf(k, a, b), 1)]] }; });
  } else {
    const xs = S.linspace(lo + (hi - lo) * 1e-4, hi - (hi - lo) * 1e-4, 300), ys = xs.map(x => f.pdf(x, a, b));
    P.begin([lo, hi], [0, Math.min(Math.max(...ys), f.cap || 1e9) * 1.18], { xlabel: pic.xl, yaxis: false, grid: false, xfmt: pic.xfmt });
    P.area(xs, ys, { color: "blue", alpha: 0.2 }).line(xs, ys, { color: "blue" });
    P.hover(h => ({ x: h.x, title: SVL.sig(h.x, 3), rows: [["this value or less", pct(f.cdf(h.x, a, b), 1), "blue"], ["more than this", pct(1 - f.cdf(h.x, a, b), 1)]] }));
  }
  P.legend([{ label: pic.cap, color: "blue", kind: f.disc ? "rect" : "line" }]);
};

const NAMES = [["bern", "Bernoulli"], ["binom", "Binomial"], ["geom", "Geometric"], ["pois", "Poisson"], ["unif", "Uniform"], ["norm", "Normal"], ["expo", "Exponential"], ["gamma", "Gamma"], ["beta", "Beta"], ["lnorm", "Lognormal"], ["t", "t"], ["chi2", "Chi-square"], ["F", "F"]];
const WHICH = [
  { t: "A pharmacy receives on average 4 prescriptions an hour for a certain medicine, at random moments. How many will arrive between 10 and 11 o'clock?", a: "pois", why: "Independent events at a steady average rate, counted over a fixed interval, with no upper limit: Poisson with λ = 4.", pic: { fam: "pois", a: 4, xl: "prescriptions in the hour", cap: "Poisson with an average of 4" } },
  { t: "An inspector takes 50 tablets from a large batch in which 2 % are chipped. How many chipped tablets will the sample contain?", a: "binom", why: "A fixed number of tries (50), each with the same chance (2 %), independent of one another: binomial. With so many tries and so small a chance, a Poisson with an average of 1 is almost identical.", pic: { fam: "binom", a: 50, b: 0.02, xl: "chipped tablets among the 50", cap: "Binomial with n = 50 and p = 2 %" } },
  { t: "A hotline is engaged 70 % of the time. You redial until you get through. How many calls will you need?", a: "geom", why: "Tries until the first success, with the same chance each time: geometric with p = 0.3. On average 3.3 calls, but the single most likely outcome is to get through at once.", pic: { fam: "geom", a: 0.3, xl: "calls needed", cap: "Geometric with p = 30 %" } },
  { t: "A lift takes exactly 4 minutes for a round trip, and you arrive at a random moment. How long until it is back at your floor?", a: "unif", why: "Anything between 0 and 4 minutes, with no value favoured over another: uniform.", pic: { fam: "unif", a: 0, b: 4, xl: "minutes until the lift is back", cap: "Uniform between 0 and 4 minutes" } },
  { t: "A machine fills 1-kg bags of sugar. Dozens of small disturbances (vibration, humidity, the size of the grains) each add or remove a few grams. What do the fill weights look like?", a: "norm", why: "A sum of many small independent pushes: normal.", pic: { fam: "norm", a: 1005, b: 4, xr: [989, 1021], xl: "fill weight in grams", cap: "Normal with mean 1,005 g and standard deviation 4 g" } },
  { t: "A phone screen does not wear out. It breaks only when the phone is dropped, which happens out of the blue. How long does a screen survive?", a: "expo", why: "Waiting for a random accident at a constant risk, with no ageing: exponential.", pic: { fam: "expo", a: 3, xl: "years until the screen breaks", cap: "Exponential with an average of 3 years" } },
  { t: "A blood bank needs five donors with a rare blood group. Suitable donors walk in at random, on average one every two days. How long until the fifth has come?", a: "gamma", why: "The total of five random waits in a row: gamma with k = 5 and an average of 2 days per wait, 10 days in all.", pic: { fam: "gamma", a: 5, b: 2, xl: "days until the fifth donor", cap: "Gamma: five waits of 2 days on average" } },
  { t: "A new restaurant has 9 positive reviews out of 12. What is its true share of satisfied guests?", a: "beta", why: "An unknown share between 0 and 1, judged from a few yes-or-no observations: beta, here with a = 9 + 1 and b = 3 + 1.", pic: { fam: "beta", a: 10, b: 4, xl: "possible true share of satisfied guests", xfmt: v => pct(v, 0), cap: "Beta with a = 10 and b = 4" } },
  { t: "A wholesaler looks at annual sales per customer. Most customers are small, a few are huge, and business grows or shrinks in percentages.", a: "lnorm", why: "Positive values with a long right tail, shaped by multiplication: lognormal.", pic: { fam: "lnorm", a: 20, b: 0.9, xl: "annual sales per customer, in thousands", cap: "Lognormal with a median of 20" } },
  { t: "A laboratory measures 5 samples, compares their average with the target value and divides the difference by the standard error calculated from those same 5 values. How does this number behave if the target is right?", a: "t", why: "An average judged with an estimated yardstick: the t distribution, here with 5 − 1 = 4 degrees of freedom.", pic: { fam: "t", a: 4, xl: "distance from the target in estimated standard errors", cap: "t with 4 degrees of freedom" } },
  { t: "A GPS receiver is a little off in three directions: east–west, north–south and height. Each error is bell-shaped. You square the three errors, each measured in its own standard deviations, and add them up.", a: "chi2", why: "A sum of three squared bell-curve misses: chi-square with 3 degrees of freedom.", pic: { fam: "chi2", a: 3, xl: "sum of the three squared errors", cap: "Chi-square with 3 degrees of freedom" } },
  { t: "Two filling machines are compared. You take 10 bottles from each, calculate the variance of the fill volumes for each machine and divide one variance by the other. How does this ratio behave if the machines are equally precise?", a: "F", why: "A ratio of two estimated variances: F, here with 9 and 9 degrees of freedom.", pic: { fam: "F", a: 9, b: 9, xl: "variance of machine 1 ÷ variance of machine 2", cap: "F with 9 and 9 degrees of freedom" } },
  { t: "One patient starts a therapy to which 35 % of patients respond. Will she respond?", a: "bern", why: "A single try with two possible outcomes: Bernoulli with p = 0.35.", pic: { fam: "bern", a: 0.35, xl: "outcome (0 = no response, 1 = response)", cap: "Bernoulli with p = 35 %" } },
  { t: "A striker who converts 80 % of her penalties takes 20 of them in training. How many go in?", a: "binom", why: "Not one try but a fixed number of them, added up: binomial with n = 20 and p = 0.8. One kick alone would be a Bernoulli try.", pic: { fam: "binom", a: 20, b: 0.8, xl: "goals from 20 penalties", cap: "Binomial with n = 20 and p = 80 %" } },
  { t: "In a football league a goal falls every 33 minutes on average, at unpredictable moments. How long is it from one goal to the next?", a: "expo", why: "The question is not how many goals fall (that would be Poisson) but how long the gap between them is: exponential.", pic: { fam: "expo", a: 33, xl: "minutes of play until the next goal", cap: "Exponential with an average of 33 minutes" } },
  { t: "A carefully edited book has on average 0.8 typing errors per page. How many errors are there on page 57?", a: "pois", why: "A count of rare, independent events per unit, here per page instead of per hour: Poisson with λ = 0.8. Almost half of the pages (45 %) are free of errors.", pic: { fam: "pois", a: 0.8, xl: "typing errors on the page", cap: "Poisson with an average of 0.8" } }
];
SVL.lab("u03-which", {
  title: "Name that distribution", simulated: false,
  lead: T`Sixteen short stories. For each, decide which of the thirteen distributions describes the number in question. After your answer the lab draws it.`,
  controls: [B("next", "Next story", { primary: true }), B("again", "Shuffle and start again", { again: true })],
  plots: [{ id: "pic", height: 220, label: "Picture of the distribution that fits the story" }],
  stats: [["done", "Stories answered"], ["ok", "Right"]],
  init(L) { L.extra.parentNode.insertBefore(L.extra, L.extra.parentNode.firstChild); },
  sim(L) { L.data = { order: L.rng.shuffle(S.range(WHICH.length)), i: 0, pick: null, done: 0, ok: 0 }; L.def.render(L); },
  actions: { next(L) { const d = L.data; d.i = (d.i + 1) % WHICH.length; d.pick = null; L.def.render(L); } },
  render(L) {
    const d = L.data, st = WHICH[d.order[d.i]], box = L.extra, answered = d.pick != null, name = k => NAMES.find(nm => nm[0] === k)[1];
    box.className = "lab-extra which"; box.replaceChildren(
      el("div", { class: "which-count", text: "Story " + (d.i + 1) + " of " + WHICH.length }),
      el("p", { class: "which-story", html: SVL.prose(st.t) }),
      el("div", { class: "which-opts", role: "group", "aria-label": "Which distribution is it?" }, NAMES.map(nm => {
        const cls = answered ? (nm[0] === st.a ? "right" : nm[0] === d.pick ? "wrong" : null) : null;
        return el("button", { type: "button", class: cls, disabled: answered, text: nm[1] + (cls === "right" ? " ✓" : cls === "wrong" ? " ✗" : ""), onclick: () => { if (d.pick != null) return; d.pick = nm[0]; d.done++; if (nm[0] === st.a) d.ok++; L.def.render(L); L.redraw(); } });
      })),
      answered ? el("p", { class: "which-fb", role: "status", html: SVL.prose((d.pick === st.a ? "<b>Right.</b> " : "<b>Not quite: it is the " + name(st.a) + " distribution.</b> ") + st.why) }) : null
    );
  },
  draw(L) {
    const d = L.data, st = WHICH[d.order[d.i]], P = L.P.pic;
    L.set("done", String(d.done)); L.set("ok", String(d.ok));
    if (d.pick == null) { P.begin([0, 1], [0, 1], { xaxis: false, yaxis: false, grid: false }); P.text(0.5, 0.5, "The picture appears after your answer.", { align: "center" }); P.legend([]); P.hover(null); return; }
    famPic(P, st.pic);
  },
  read: T`<p>Read the story, then choose one of the thirteen names. The chart then shows the distribution that fits, with the numbers of the story.</p>`,
  tryit: ["Before you choose, ask: is it a count, a measurement, a share, or a statistic calculated from a sample?", "Then ask how the number comes about: one try, a fixed number of tries, waiting, adding, multiplying.", "Work through all sixteen. Which pairs of distributions did you confuse?"],
  shows: T`<p>Recognising a distribution is a matter of recognising its story. The kind of number and the way it arises usually leave only one candidate.</p>`
});

SVL.lab("u03-explorer", {
  title: "Distribution explorer", simulated: false,
  lead: T`All thirteen in one place. Pick a distribution, change its settings and move the threshold. The shaded part is the probability of a value at or below the threshold.`,
  controls: [O("fam", "Distribution", Object.keys(FAM).map(k => [k, FAM[k].name]), "pois"), R("a", "a", 0, 1, 0.1, 0.5), R("b", "b", 0, 1, 0.1, 0.5), R("q", "Threshold (slide across the chart)", 0, 1, 0.005, 0.55, { fmt: () => "" })],
  plots: [{ id: "main", height: 250, title: "How likely is each value?" }, { id: "cdf", height: 170, title: "Cumulative: probability of a value at or below x" }],
  stats: [["le", "P(X ≤ threshold)"], ["gt", "P(X > threshold)"], ["mean", "Mean"], ["sd", "Standard deviation"]],
  init(L) { L.def.on.fam(L); },
  on: { fam(L) { const f = FAM[L.s.fam]; L.ctl.a.relabel(Object.assign({ hidden: false }, f.a)); L.ctl.b.relabel(f.b ? Object.assign({ hidden: false }, f.b) : { hidden: true, label: "", min: 0, max: 1, step: 1, value: 0 }); } },
  draw(L) {
    const f = FAM[L.s.fam], { a, b, q } = L.s, lo = f.lo(a, b), hi = f.hi(a, b), P = L.P.main, Cc = L.P.cdf;
    let thr = lo + q * (hi - lo), cdfv;
    if (f.disc) {
      thr = Math.round(thr); const ks = S.range(hi - lo + 1, i => lo + i), ps = ks.map(k => f.pmf(k, a, b)); cdfv = f.cdf(thr, a, b);
      P.begin([lo - 0.7, hi + 0.7], [0, Math.max(...ps) * 1.18], { xlabel: f.xl, yfmt: pc, ylabel: "probability", xticks: ks.length <= 12 ? ks : undefined });
      P.bars(ks, ps, { w: 1, color: "blue", maxw: 70, alpha: ks.map(k => (k <= thr ? 0.95 : 0.3)) }).vline(thr + 0.5, { label: "at most " + thr + " | more than " + thr, left: q > 0.6 });
      P.hover(h => { const k = Math.round(h.x); if (k < lo || k > hi) return null; return { x: k, title: "exactly " + k, rows: [["probability", pct(f.pmf(k, a, b), 2), "blue"], ["this value or less", pct(f.cdf(k, a, b), 1)]] }; });
      Cc.begin([lo - 0.7, hi + 0.7], [0, 1], { yfmt: pc, xlabel: "x", xticks: ks.length <= 12 ? ks : undefined }); Cc.step(ks, ks.map(k => f.cdf(k, a, b)), { color: "blue", to: hi + 0.7 }).dots([thr], [cdfv], { color: "blue", r: 5 });
    } else {
      const xs = S.linspace(lo + (hi - lo) * 1e-4, hi - (hi - lo) * 1e-4, 300), ys = xs.map(x => f.pdf(x, a, b)), top = Math.min(Math.max(...ys), f.cap || 1e9) * 1.15; cdfv = f.cdf(thr, a, b);
      P.begin([lo, hi], [0, top], { yaxis: false, xlabel: "value", grid: false });
      P.shade(x => f.pdf(x, a, b), lo + (hi - lo) * 1e-4, thr, { color: "blue", alpha: 0.45, n: 200 }).line(xs, ys, { color: "blue" }).vline(thr, { label: "threshold " + SVL.sig(thr, 3), left: q > 0.6 });
      P.hover(h => ({ x: h.x, title: "x = " + SVL.sig(h.x, 3), rows: [["probability of x or less", pct(f.cdf(h.x, a, b), 1), "blue"], ["probability of more", pct(1 - f.cdf(h.x, a, b), 1)]] }));
      Cc.begin([lo, hi], [0, 1], { yfmt: pc, xlabel: "x" }); Cc.line(xs, xs.map(x => f.cdf(x, a, b)), { color: "blue" }).dots([thr], [cdfv], { color: "blue", r: 5 }).seg(thr, 0, thr, cdfv, { color: "ink2", dash: [3, 3] }).seg(lo, cdfv, thr, cdfv, { color: "ink2", dash: [3, 3] });
    }
    P.legend([{ label: "at or below the threshold: " + pct(cdfv, 1), color: "blue", kind: "rect" }, { label: "above: " + pct(1 - cdfv, 1), color: "blue", kind: "area" }]);
    const m = f.mean(a, b), sd = f.sd(a, b);
    L.set("le", pct(cdfv, 1)); L.set("gt", pct(1 - cdfv, 1)); L.set("mean", Number.isNaN(m) ? "not defined" : SVL.sig(m, 3)); L.set("sd", Number.isNaN(sd) ? "not defined" : SVL.sig(sd, 3));
    L.say("<b>The story:</b> " + f.story);
  },
  read: T`<p>Top: for counts, each bar is the probability of exactly that count; for measurements, the curve is the density and the shaded <i>area</i> is the probability. Bottom: the same shaded amount as a height. The lower curve is the running total of the upper picture.</p>`,
  tryit: ["Poisson: raise the average from 1 to 30. The lopsided bars turn into a bell.", "Exponential, average 10: what share of waits is longer than the average? Slide the threshold to 10 and read it off.", "t distribution: compare 2 degrees of freedom with 60. Where does the extra probability sit?", "Lognormal: note how far the mean lies above the median, and how that gap grows with the spread.", "Chi-square: raise the degrees of freedom from 1 to 30 and watch the peak travel to the right."],
  shows: T`<p>A distribution is fully described by its picture. Every probability question about it is a question about an area, and the cumulative curve is the ready-made answer to all “at most” questions.</p>`
});

SVL.lab("u03-qq", {
  title: "Reading a Q–Q plot",
  lead: T`Draw a sample from a source of your choice. The left picture is its histogram, the right one compares it with a bell curve, point by point.`,
  controls: [O("src", "Where the data come from", [["norm", "bell curve"], ["skew", "long right tail"], ["heavy", "heavy tails on both sides"], ["light", "no tails at all (uniform)"], ["two", "two groups mixed"]], "skew", { sim: true }), R("n", "Sample size", 10, 500, 10, 80, { sim: true }), B("again", "New sample", { again: true })],
  plots: [{ id: "hist", height: 250, title: "Histogram" }, { id: "qq", height: 250, title: "Normal Q–Q plot" }],
  cols: 2,
  stats: [["skew", "Skewness (0 for a bell)"], ["kurt", "Excess tail weight (0 for a bell)"]],
  sim(L) { const r = L.rng, s = L.s.src; L.data = S.sorted(S.range(L.s.n, i => (s === "norm" ? r.norm(50, 10) : s === "skew" ? 30 + r.gamma(2, 10) : s === "heavy" ? 50 + 7 * r.t(3) : s === "light" ? r.unif(30, 70) : (i % 2 ? r.norm(38, 5) : r.norm(62, 5))))); },
  draw(L) {
    const d = L.data, n = d.length, H = L.P.hist, lo = Math.min(10, d[0]), hi = Math.max(90, d[n - 1]), h = S.hist(d, lo, hi, Math.max(8, Math.min(30, Math.round(Math.sqrt(n) * 1.6))));
    H.begin([lo, hi], [0, Math.max(...h.counts) * 1.15], { xlabel: "value", ylabel: "values per bin" }); H.hist(h, { color: "blue" });
    const Q = L.P.qq, z = d.map((_, i) => D.norm.q((i + 0.5) / n)), q1 = S.quantileSorted(d, 0.25), q3 = S.quantileSorted(d, 0.75), sl = (q3 - q1) / (2 * 0.6744897501960817), ic = q1 + 0.6744897501960817 * sl, zl = Math.max(2.3, -z[0] + 0.2);
    Q.begin([-zl, zl], [Math.min(d[0], ic - zl * sl) - 2, Math.max(d[n - 1], ic + zl * sl) + 2], { xlabel: "where a bell curve would put this point (z-score)", ylabel: "observed value" });
    Q.line([-zl, zl], [ic - zl * sl, ic + zl * sl], { color: "orange" }).dots(z, d, { color: "blue", r: n > 200 ? 2.5 : 3.5, ring: n <= 200 });
    Q.legend([{ label: "your data, smallest to largest", color: "blue", kind: "dot" }, { label: "where the dots would lie for a perfect bell", color: "orange" }]);
    L.set("skew", fmt(S.skew(d), 2)); L.set("kurt", fmt(S.kurt(d), 2));
    L.say({ norm: "The dots hug the line. Small wiggles at the two ends are normal, especially in small samples: draw a few new samples to see how much is just chance.", skew: "The dots curve upwards like a bowl: the largest values lie far above the line and the smallest ones are bunched together. That is the signature of a long right tail.", heavy: "An S-shape: the lowest dots fall below the line and the highest ones rise above it. Both tails reach further out than a bell curve would. Extreme values are more common than the normal model says.", light: "A reversed S: both ends bend towards the middle. The data stop abruptly where a bell would still have tails.", two: "The dots form two straight pieces with a steep jump between them. A kink like this suggests that two different groups have been mixed." }[L.s.src]);
  },
  read: T`<p>Right-hand plot: each dot is one data value. Its height is the value itself; its horizontal position is where a perfect bell curve would expect the value of that rank. On the line means “as expected”.</p>`,
  tryit: ["Choose “bell curve” with only 20 values and draw ten samples. How straight is “straight” in practice?", "For each source, describe the shape the dots make before reading the explanation.", "With “long right tail”, raise the sample size to 500. Does the pattern become clearer or disappear?"],
  shows: T`<p>Each way of departing from the bell curve leaves its own shape in the Q–Q plot: a bowl for skew, an S for heavy tails, a kink for mixed groups. With small samples, expect some wobble even when the data are perfectly normal.</p>`
});
})();
