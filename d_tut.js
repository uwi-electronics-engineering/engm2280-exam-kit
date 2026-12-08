window.SIMTUT = (() => { const R = String.raw; return {
desc: { what: R`Turns a list of raw numbers into everything Question 1 asks for: a frequency table, a histogram or ogive, a boxplot, and the summary statistics. Use it to check your hand-drawn answers.`,
  controls: [
    [R`**Your data box**`, R`Paste or type any numbers (spaces or commas). Everything recalculates as you type, so you can see how one value changes the mean, the median and the outliers.`],
    [R`**Preset buttons**`, R`Load the data from real past papers (December 2025, April 2024, and others) so you can compare with the worked solutions.`],
    [R`**Class width / first class starts at**`, R`Control how the data are grouped. Too few classes hide the shape; too many make every bar tiny. Exam papers usually want about 5–10 classes.`],
    [R`**Histogram / Ogive**`, R`Switch between the bar chart (shows the shape) and the cumulative frequency curve (used to read off the median and quartiles).`]],
  tries: [
    R`Load **Dec 2025 grades**. The long tail is on the left, and the readout says "left skew: mean < median". That is the shape comment examiners want.`,
    R`Change the class width from 10 to 5, then to 20. The data are the same, but the histogram's look changes. That is why the question often tells you which classes to use.`,
    R`Switch to **Ogive**. The dashed lines show the median and quartiles read off the curve, exactly as you would with a ruler on graph paper.`,
    R`Load **Mock 3 output**. The value 48 shows as a red ring on the boxplot: it lies beyond the fence $Q_3+1.5\times IQR$, so it is an outlier. Type 40 in its place and watch it come back inside.`] },
venn: { what: R`Builds a three-set Venn diagram from the totals a question gives you (how many in A, in A and B, in all three…), fills in every region, and lets you click regions to get probabilities.`,
  controls: [
    [R`**The eight number boxes**`, R`Type the totals exactly as the question states them. The simulator does the "centre first, then work outwards" subtraction for you.`],
    [R`**Clicking a region**`, R`Selects it and shows its probability (region count ÷ total). Shift-click to add more regions, e.g. "A only + B only".`],
    [R`**Query buttons**`, R`Shade common exam wordings in one click: none, exactly one, at least two, the union.`]],
  tries: [
    R`Load **Summer 2023 defects**. Check the region numbers against your own Venn diagram: centre 6, A∩B-only 5, and so on.`,
    R`Click **Exactly one**: probability 60/1000. Then click only the "B only" region: 19/1000. The exam's "given only one defect, P(type B)" is 19 ÷ 60. You divide by the restricted group, not the total.`,
    R`Change n(A∩B) to 4. A red warning appears: the "A∩B only" region would be negative, which is impossible. This is a good way to spot copying errors.`] },
tree: { what: R`Draws a two-stage probability tree and does the law of total probability and Bayes' theorem. This is the "machines A, B, C" question that appears on almost every final.`,
  controls: [
    [R`**P(A), P(B), … boxes**`, R`The first-stage probabilities: what share comes from each machine, party or group. They must add to 1 (you'll get a warning if they don't).`],
    [R`**P(event | A) boxes**`, R`The second-stage, conditional probabilities: the defect rate of each machine, the chance each group votes, and so on.`],
    [R`**Bottom bar chart**`, R`Orange = what you believed **before** seeing the event (prior). Lilac = what you believe **after** (posterior, from Bayes).`]],
  tries: [
    R`Load **Machines A/B/C**. P(defective) = 0.027 and P(A | defective) = 0.370, the December 2025 answers. Notice A's bar shrinks: A makes 50% of items but only 37% of defectives.`,
    R`Load **Rare disease**. A 98% accurate test, yet P(disease | positive) is under 1%. Now set P(Disease) = 0.1 and P(Healthy) = 0.9: the posterior jumps to about 92%. How rare the condition is matters as much as how accurate the test is.`,
    R`Make all the defect rates equal (say 0.03 each). The orange and lilac bars become identical: if the event is equally likely from every branch, it tells you nothing.`] },
count: { what: R`An exact calculator for permutations, combinations, repeated letters and "must sit together" arrangements. Use it to check counting answers, not to replace thinking about which formula applies.`,
  controls: [
    [R`**n and r**`, R`n = how many objects you have; r = how many you pick. The panel shows the result for every counting rule at once, so you can see how much the choice of rule matters.`],
    [R`**Arrangements of a word**`, R`Type any word; it counts the repeated letters and divides by their factorials.`],
    [R`**People in line / who must sit together**`, R`Treats the group as one block. With a group of 2, it also shows "not adjacent" = total − together.`]],
  tries: [
    R`Set n = 10, r = 3. nPr = 720 is exactly 3! = 6 times nCr = 120: each choice of 3 people can be put in order in 6 ways. If the order matters (president, secretary, treasurer), use P; if not (a committee), use C.`,
    R`Type POTENTIALITY: 12 letters, with T×3 and I×2. Compare with the in-semester question, which also restricted where the vowels go.`,
    R`Set 7 people with 2 together: 1440 together and 3600 not adjacent, matching the sample in-semester paper (before halving for "C before D").`] },
dist: { what: R`Draws the binomial, Poisson and geometric distributions as bar charts and adds up probabilities over any range, so you can see what $P(a\le X\le b)$ actually means.`,
  controls: [
    [R`**Binomial / Poisson / Geometric**`, R`Choose the model. Binomial: fixed n trials, count the successes. Poisson: random events at a rate λ. Geometric: the trial on which the first success happens.`],
    [R`**n, p, λ sliders**`, R`The parameters. Watch how they move the centre (mean) and the spread.`],
    [R`**a and b sliders**`, R`The range you want: the orange bars are added together to give $P(a\le X\le b)$. Set a = b for a single value.`],
    [R`**Normal approximation box**`, R`Overlays the normal curve with the same mean and variance, and reports whether the rule np > 5 and nq > 5 holds.`]],
  tries: [
    R`Load **Bin(75, 0.06)**: the tallest bar (the mode) is at 4, the April/May 2025 answer, even though the mean is 4.5.`,
    R`Load **Ducks: Bin(7, 0.15)**: with a = 2 and b = 7 the readout gives P(X ≥ 2) = 0.2834. Compare with "1 − P(0) − P(1)" by hand.`,
    R`Binomial with n = 20, p = 0.2, overlay ticked: the curve fits poorly (np = 4). Push n up to 80 and watch the bars become bell-shaped.`,
    R`Switch to Poisson and raise λ: the mean and variance always stay equal, a Poisson signature.`] },
pdf: { what: R`Shows the actual pdfs from your past papers: probability as shaded area, the CDF building up underneath, and where the mean, median and mode sit.`,
  controls: [
    [R`**Exam pdf buttons**`, R`Each one is a pdf from a real paper (the triangle from 2023 and 2025, the December 2025 mode question, and others).`],
    [R`**a and b sliders**`, R`Move the shaded strip. The orange area is $P(a\le X\le b)$; on the CDF below, it equals $F(b)-F(a)$ (the two orange dots).`],
    [R`**Dashed lines**`, R`Lilac = mean, white = median (where the CDF crosses 0.5), green = mode (the peak).`]],
  tries: [
    R`With the triangle loaded, a = 1, b = 2.5 gives 0.75, the past-paper answer. Watch F(x) on the lower graph: it is steepest where the pdf is highest.`,
    R`Load **x(6−x)²/108**: the green mode line sits at 2, the December 2025 answer. The median and mean are to its right because of the long right tail.`,
    R`Load **kx, k(2−x)**: the pdf is symmetric, so the mean, median and mode all land on 1.`,
    R`Load **Exponential**: the median (10.4) is below the mean (15), and the readout confirms P(X > 15) = 1 − F(15) ≈ 0.368.`] },
normal: { what: R`Shades any normal probability and shows the z-value working, or works backwards from a probability to a value. This is the Table 4 / Table 5 calculation in picture form.`,
  controls: [
    [R`**μ and σ**`, R`The mean and the **standard deviation**. If a question says $N(1550, 46225)$, the second number is the variance: type $\sigma=\sqrt{46225}=215$.`],
    [R`**Mode buttons**`, R`P(X < a), P(X > a), P(a < X < b), or "Find x from p" for the inverse problem.`],
    [R`**Lower axis**`, R`Each value has its z-score underneath, so you can see that standardising just relabels the axis.`]],
  tries: [
    R`Load **N(20, 4²), x = 25**: z = 1.25, Φ = 0.8944. Switch to P(X > a): it becomes 1 − 0.8944. The two shaded areas always add to 1.`,
    R`Choose "Find x from p" with p = 0.7: x = 22.1 (the practice exam answer). Change p to 0.5: x = μ exactly.`,
    R`Double σ. The curve flattens and the same x-value now has a z-score half as big.`] },
approx: { what: R`Puts the exact binomial bars and the approximating normal curve on the same axes, so you can see why the continuity correction adds or subtracts 0.5.`,
  controls: [
    [R`**n and p**`, R`The binomial. The curve is $N(np,\ np(1-p))$.`],
    [R`**k and the P(X ≤ k) … buttons**`, R`The probability you want. The lilac bars are the exact answer; the orange area is what the normal approximation uses, between the white dashed bounds (k ± 0.5).`]],
  tries: [
    R`Load **2022: Bin(20, 0.2), X ≤ 3**. The bound is 3.5, not 3, because the bar for 3 runs from 2.5 to 3.5. Exact 0.411; corrected approximation 0.390; uncorrected 0.288. The correction matters.`,
    R`Click **P(X = k)**: without a correction the normal gives 0 (a curve has no area at a single point); with it you get the strip from k − 0.5 to k + 0.5.`,
    R`Load **Mock 3: X ≤ 20** (n = 100): the curve hugs the bars and the error is tiny. The "np > 5" rule is about exactly this.`] },
lincomb: { what: R`Combines two independent normal variables and checks the rules for means and variances against 4000 simulated values.`,
  controls: [
    [R`**Mode buttons**`, R`"Number of independent items": a = 5 means five separate bags ($X_1+\dots+X_5$, variance $5\sigma^2$). "Multipliers": a = 5 means one bag times five ($5X$, variance $25\sigma^2$).`],
    [R`**a, b, μ, σ, c**`, R`$T=aX+bY+c$. Use a negative b for a difference.`],
    [R`**Threshold t and P(T > t) / P(T < t)**`, R`The probability the question asks for. The readout compares the formula with the simulation.`]],
  tries: [
    R`Load **Teabags 2018 (b)**: P = 0.228. The formula answer and the simulated answer agree, which is the point.`,
    R`Keep the numbers and switch mode to "multipliers": the variance jumps from 0.162 to 0.72. Five separate bags are much less variable than one bag counted five times.`,
    R`Change b from −4 to +4. The variance does not change, because subtracting a random amount adds just as much uncertainty as adding one.`] },
clt: { what: R`Draws repeated samples from a population and plots their means, so you can watch the central limit theorem happen.`,
  controls: [
    [R`**Population buttons**`, R`The shape of the population you sample from: uniform, right-skewed, bimodal or left-skewed.`],
    [R`**Sample size n**`, R`How many values go into each mean. Changing it clears the old means.`],
    [R`**Draw buttons**`, R`Take 1, 100 or 1000 samples. The bottom chart collects their means; the orange curve is the CLT's prediction $N(\mu,\sigma^2/n)$.`]],
  tries: [
    R`Right-skewed population, n = 2, draw 1000: the means are still skewed and do not match the curve well.`,
    R`Set n = 30 and draw 1000 again: now the means are bell-shaped and match the curve, even though the population is very skewed. That is the $n\ge30$ rule of thumb.`,
    R`Compare "SD of x̄s" with σ/√n in the readout. Quadruple n and the spread halves.`] },
ci: { what: R`Builds many confidence intervals from fresh samples, so you can see what "90% confident" really means.`,
  controls: [
    [R`**True μ and σ**`, R`The real population (normally unknown; here you set it so you can check the intervals). The defaults are the reading-age question: μ ≈ 11.63, σ² = 5.`],
    [R`**n**`, R`The sample size. Bigger n gives narrower intervals.`],
    [R`**90% / 95% / 99%**`, R`The confidence level: it changes the critical z (1.645, 1.96, 2.576) and so the width.`],
    [R`**Interval buttons**`, R`Each line is one sample's interval $\bar x\pm z\sigma/\sqrt n$. Lilac means it captured μ; red means it missed.`]],
  tries: [
    R`Click **100** a few times at 90%: about 10 in every 100 intervals are red. That is the meaning of "90%": it describes the method, not any single interval.`,
    R`Switch to 99%: the intervals widen and the red ones become rare. More confidence costs precision.`,
    R`Raise n from 20 to 80: the intervals become half as wide (because of $\sqrt{n}$), while the hit rate stays at about 90%.`] },
test: { what: R`Draws the z-test picture: the rejection region (area α), your test statistic, and the p-value, then gives the decision. This is the Question 4 hypothesis test.`,
  controls: [
    [R`**Mean / Proportion**`, R`Which test. For a proportion it uses $p_0$ (the H₀ value) in the standard error, as the exam expects.`],
    [R`**Number boxes**`, R`The H₀ value and the sample results from the question.`],
    [R`**H₁: < > ≠**`, R`Read from the wording: "less than / decreased" → <, "more / increased" → >, "different / changed" → ≠ (two tails, α split in half).`],
    [R`**α buttons**`, R`The significance level: the size of the red rejection region.`]],
  tries: [
    R`Load **Dec 2025 oil claim**: z = −3.18 lands deep in the red region; reject H₀ at 1%. The tiny lilac p-value area (0.0007) is smaller than α.`,
    R`Load **Mock 3 batteries**: z = −2.334 versus critical −2.326, a reject by a hair. Change s to 7 (rounding too early) and the decision flips. Keep decimals until the end!`,
    R`Load **Apr 2022 chickens** and switch α from 1% to 5%: the red region grows past z = 1.99 and the decision changes from "do not reject" to "reject".`,
    R`With any example, switch H₁ to ≠: the red area splits into two tails and the p-value doubles.`] }
}; })();
