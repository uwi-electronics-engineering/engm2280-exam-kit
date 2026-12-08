(() => { const R = String.raw; const G = 'Sampling and inference'; window.GUIDES.push(

{ id: 'samp', grp: G, t: 'Sampling distributions and the CLT', where: 'Chapter 6 (lecture notes ch. 7)', cards: 'Sampling and estimation',
  s: R`Random samples, the sampling distribution of the mean, the standard error, the central limit theorem, and the sampling distributions of a proportion and of differences.`,
  b: [
  { h: R`A statistic has a distribution` },
  R`Take a random sample and compute $\bar x$. Take another sample: you get a different $\bar x$. The **sampling distribution** of $\bar X$ describes how sample means vary from sample to sample. Random sampling (every member equally likely to be chosen, independently) is essential; a biased sample gives a biased answer however large it is.`,
  { h: R`The sample mean` },
  { m: R`E(\bar X)=\mu\qquad\mathrm{Var}(\bar X)=\frac{\sigma^2}{n}\qquad SE=\frac{\sigma}{\sqrt n}` },
  R`The mean of $\bar X$ is always $\mu$ (it is unbiased). Its spread, the **standard error**, shrinks like $\frac1{\sqrt n}$: to halve the error you need four times the sample. Sample paper: $\mu=100$, $\sigma=24$, $n=64$ gives $SE=3$.`,
  { h: R`The central limit theorem` },
  R`If the population is normal, $\bar X\sim N\left(\mu,\frac{\sigma^2}n\right)$ exactly for any $n$. If it is not normal, the **CLT** says that for large $n$ (rule of thumb $n\ge30$),`,
  { m: R`\bar X\ \dot\sim\ N\left(\mu,\frac{\sigma^2}{n}\right)` },
  R`whatever the shape of the population. Strongly skewed populations need larger $n$. With $n=20$ from a left-skewed population, $\bar X$ is still somewhat left-skewed (In-Semester 2024 Q20).`,
  { sim: 'clt', label: 'Watch sample means become normal' },
  { h: R`The sample proportion` },
  R`$\hat p=\frac Xn$ where $X\sim\mathrm{Bin}(n,p)$. For large $n$ ($np>5$ and $n(1-p)>5$):`,
  { m: R`\hat p\ \dot\sim\ N\left(p,\ \frac{p(1-p)}{n}\right)` },
  { h: R`Differences` },
  R`For independent samples: $\bar X_1-\bar X_2\sim N\left(\mu_1-\mu_2,\ \frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}\right)$ and $\hat p_1-\hat p_2\ \dot\sim\ N\left(p_1-p_2,\ \frac{p_1q_1}{n_1}+\frac{p_2q_2}{n_2}\right)$. Variances add, as always.`
  ] },

{ id: 'ci', grp: G, t: 'Estimation and confidence intervals', exam: 'Question 4', cards: 'Sampling and estimation',
  s: R`Unbiased estimators of μ, σ² and p from raw or summary data, confidence intervals for a mean (σ known, large sample, small sample with t), a proportion and differences, sample size, and how to interpret an interval.`,
  b: [
  { h: R`Unbiased estimates` },
  R`An **estimator** is a formula in the sample values used to estimate a parameter; it is **unbiased** if its expected value equals the parameter. The formula sheet gives:`,
  { m: R`\bar x=\frac{\sum x}{n}\qquad s^2=\frac{1}{n-1}\left(\sum x^2-\frac{(\sum x)^2}{n}\right)\qquad\hat p=\frac xn` },
  R`Dividing by $n$ would underestimate $\sigma^2$ on average; $n-1$ corrects this. Among unbiased estimators prefer the one with the **smaller variance** (more efficient): $\bar X$ beats $\frac12X_1+\frac14X_2+\frac14X_3$.`,
  R`**The final's favourite:** reading ages, $n=20$, $\sum x=232.6$, $\sum x^2=2756.22$: $\bar x=11.63$, $s^2=2.689$.`,
  { h: R`The idea of a confidence interval` },
  R`A $(1-\alpha)100\%$ CI is **estimate ± (critical value) × (standard error)**. The procedure captures the true parameter in $(1-\alpha)100\%$ of repeated samples. Any single interval either contains $\mu$ or not; the 95% describes the method.`,
  { sim: 'ci', label: 'Draw 100 intervals and count the misses' },
  { h: R`The formulas` },
  { tb: [[R`Parameter`, R`Situation`, R`Interval`], [R`$\mu$`, R`$\sigma$ known (normal pop. or large $n$)`, R`$\bar x\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}$`], [R`$\mu$`, R`$\sigma$ unknown, large $n\ (\ge30)$`, R`$\bar x\pm z_{\alpha/2}\frac{s}{\sqrt n}$`], [R`$\mu$`, R`$\sigma$ unknown, small $n$, normal pop.`, R`$\bar x\pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt n}$`], [R`$p$`, R`large $n$`, R`$\hat p\pm z_{\alpha/2}\sqrt{\frac{\hat p(1-\hat p)}{n}}$`], [R`$\mu_1-\mu_2$`, R`large or $\sigma$'s known`, R`$(\bar x_1-\bar x_2)\pm z_{\alpha/2}\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}$`], [R`$p_1-p_2$`, R`large`, R`$(\hat p_1-\hat p_2)\pm z_{\alpha/2}\sqrt{\frac{\hat p_1\hat q_1}{n_1}+\frac{\hat p_2\hat q_2}{n_2}}$`]], stack: true },
  R`Critical values: 90% → 1.645; 92% → 1.75; 95% → 1.96; 98% → 2.326; 99% → 2.576. In general $z_{\alpha/2}$ has $\frac\alpha2$ in each tail: find $\Phi(z)=1-\frac\alpha2$.`,
  { fc: 'whichci' },
  { h: R`Interpreting` },
  R`"We are 90% confident that the mean reading age of **all** children starting secondary school lies between 10.81 and 12.45 years." Mention the population and the units. Do not say "90% of children are in this range".`,
  R`A CI also answers a two-sided test: if the claimed value is outside the 95% interval, reject it at 5%. Twenty 95% intervals are expected to contain $p$: $20\times0.95=19$.`,
  { h: R`Margin of error and sample size` },
  R`Margin $E=z_{\alpha/2}\frac{\sigma}{\sqrt n}$ (or $z\sqrt{\frac{p(1-p)}n}$). Solve for $n$ and **round up**: $n=\left(\frac{z\sigma}{E}\right)^2$ or $n=\frac{z^2p(1-p)}{E^2}$ (use $p=0.5$ if no estimate). Wider confidence or smaller error needs more data.`,
  R`**Working backwards:** given an interval $[0.26, 3.36]$, the centre is the estimate and half the width is $z\times SE$; solve for $z$ to find the confidence level.`,
  { n: R`The reading-age CI with $\sigma^2=5$ appeared in April 2023 and December 2025 (5 marks each time). Note it says $\sigma^2=5$, so $\sigma=\sqrt5$ and $SE=\sqrt{5/20}=0.5$.`, k: 'exam', t: 'Repeat question' }
  ] },

{ id: 'hyp', grp: G, t: 'Hypothesis testing', exam: 'Question 4', cards: 'Hypothesis testing',
  s: R`The five elements of a test, one- and two-tailed alternatives, z-tests for a mean, a proportion, two means and two proportions, t-tests for small samples, p-values, Type I and II errors and power.`,
  b: [
  { h: R`The five elements (lecture notes)` },
  { ol: [R`**Null hypothesis** $H_0$: the "no change / claim is exact" value, always with $=$: $H_0:\mu=50$.`, R`**Alternative** $H_1$: what we look for evidence of: $\mu>50$, $\mu<50$ (one-tailed) or $\mu\ne50$ (two-tailed).`, R`**Test statistic**: how many standard errors the estimate is from the $H_0$ value.`, R`**Rejection (critical) region**: values so extreme that they would rarely occur if $H_0$ were true, set by the significance level $\alpha$.`, R`**Conclusion**: reject or do not reject $H_0$, then say what it means **in context**.`] },
  R`Choosing $H_1$ from the wording: "increased", "more than", "higher" → $>$; "less than", "decreased", "overestimating" → $<$; "different", "changed", "is the claim justified" → $\ne$. A claim like "less than 20% have not tried it" goes into $H_1$, because that is what needs evidence.`,
  { h: R`The test statistics` },
  { tb: [[R`Test`, R`Statistic`], [R`Mean, $\sigma$ known or $n$ large`, R`$z=\dfrac{\bar x-\mu_0}{\sigma/\sqrt n}$`], [R`Mean, $\sigma$ unknown, small $n$`, R`$t=\dfrac{\bar x-\mu_0}{s/\sqrt n}$, $n-1$ df`], [R`Proportion`, R`$z=\dfrac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}$`], [R`Two means`, R`$z=\dfrac{\bar x_1-\bar x_2}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}$`], [R`Two proportions`, R`$z=\dfrac{\hat p_1-\hat p_2}{\sqrt{\hat p(1-\hat p)\left(\frac1{n_1}+\frac1{n_2}\right)}}$, pooled $\hat p=\frac{x_1+x_2}{n_1+n_2}$`], [R`Paired data`, R`one-sample $t$ on the differences $d$`]], stack: true },
  R`In a proportion test use $p_0$ (the $H_0$ value) in the standard error, because the test asks "how unusual is $\hat p$ if $H_0$ is true?"`,
  { h: R`Critical values` },
  { tb: [[R`$\alpha$`, R`one-tailed`, R`two-tailed`], [R`10%`, R`1.282`, R`±1.645`], [R`5%`, R`1.645`, R`±1.96`], [R`2%`, R`2.054`, R`±2.326`], [R`1%`, R`2.326`, R`±2.576`]], stack: true },
  { h: R`p-values` },
  R`The **p-value** is the probability, if $H_0$ were true, of a result at least as extreme as the one observed. Reject $H_0$ if p-value < $\alpha$. One-tailed: $p=P(Z>z)$ or $P(Z<z)$; two-tailed: double the tail.`,
  { h: R`A full worked example (December 2025)` },
  R`"Less than 20% have not tried the petrol"; 22 of 200 have not; $\alpha=0.01$. $H_0:p=0.2$, $H_1:p<0.2$. $\hat p=0.11$, $z=\frac{0.11-0.2}{\sqrt{0.2(0.8)/200}}=-3.18$. Critical value $-2.326$. $-3.18<-2.326$: reject $H_0$. **Conclusion:** at the 1% level there is evidence that fewer than 20% of car owners have not tried the petrol, supporting the company's claim.`,
  { sim: 'test', label: 'Run tests and see the rejection region' },
  { h: R`Errors and power` },
  { tb: [[R``, R`$H_0$ true`, R`$H_0$ false`], [R`Reject $H_0$`, R`**Type I error** (probability $\alpha$)`, R`Correct (power $1-\beta$)`], [R`Do not reject`, R`Correct`, R`**Type II error** (probability $\beta$)`]], stack: true },
  R`Practice finals Q2: Poisson, critical region $\sum x\ge15$ with $n=10$: Type I $=P(\mathrm{Po}(10)\ge15)=0.083$; Type II $=P(\mathrm{Po}(20)\le14)=0.105$. Lowering $\alpha$ makes Type II errors more likely; a bigger sample reduces both.`,
  { n: R`Say "do not reject $H_0$", not "accept $H_0$": a non-significant result means not enough evidence, not proof that $H_0$ is true. And always finish with a sentence in context.`, k: 'exam', t: 'Wording that earns the last mark' }
  ] }
);
window.FCS = {
  datatypes: { w: 640, h: 250, label: 'Types of data', n: [
    ['T', 320, 30, 'Data', 120], ['P', 160, 110, 'Qualitative|(categories)', 170], ['P', 480, 110, 'Quantitative|(numbers)', 170],
    ['P', 80, 205, 'Nominal|eye colour', 130], ['P', 240, 205, 'Ordinal|status, grade', 130], ['P', 400, 205, 'Discrete|counted', 130], ['!P', 560, 205, 'Continuous|measured', 130],
    ['A', [[290, 50], [180, 88]]], ['A', [[350, 50], [460, 88]]], ['A', [[140, 132], [90, 183]]], ['A', [[180, 132], [230, 183]]], ['A', [[460, 132], [410, 183]]], ['A', [[500, 132], [550, 183]]]] },
  whichci: { w: 660, h: 300, label: 'Which interval or test?', n: [
    ['T', 330, 30, 'Mean or proportion?', 200], ['D', 180, 115, 'σ known?', 150, 64], ['!P', 510, 115, 'proportion: z with|√(p̂q̂/n) (CI) or √(p₀q₀/n) (test)', 250, 50],
    ['!P', 80, 230, 'z with σ/√n', 130], ['D', 290, 230, 'n ≥ 30?', 130, 60], ['!P', 450, 230, 'z with s/√n', 130], ['!P', 600, 230, 't(n−1) with s/√n', 120],
    ['A', [[290, 48], [200, 85]], 'mean'], ['A', [[370, 48], [480, 90]], 'proportion'], ['A', [[140, 140], [95, 208]], 'yes'], ['A', [[220, 140], [275, 202]], 'no'], ['A', [[355, 230], [385, 230]], 'yes'], ['L', [[290, 260], [290, 285], [600, 285], [600, 252]], 'no (normal pop.)', 420, 278]] }
};
})();
