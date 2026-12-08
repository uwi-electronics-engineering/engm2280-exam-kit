(() => { const R = String.raw;

window.EXAM = {
  title: R`How the final is set, and how to score on each question`,
  lead: R`Recent ENGM2280 finals are 2 hours, 40 marks, with four compulsory questions (some years three), a formula sheet and normal tables (Tables 4 and 5). The December 2025 layout is below. The same questions recur from paper to paper, so the past papers in this kit are your best predictor.`,
  parts: [
    { q: R`Question 1: describing data`, m: R`6–17 marks`, b: [
      R`Expect raw data or a grouped table, then: a frequency distribution, a histogram (frequency density if widths differ), an ogive or boxplot, and the mean, median, quartiles or standard deviation.`,
      { l: [R`Check that your frequencies add to $n$.`, R`Histogram bars touch, drawn from class boundaries; label axes and give a title.`, R`Ogive: cumulative frequency against the **upper** boundary.`, R`Grouped median: $L+\frac{n/2-F}{f}w$.`] }],
      links: [['g', 'desc', 'Frequency tables and histograms'], ['g', 'spread', 'Quartiles and boxplots'], ['m', 'desc', 'Data lab simulation'], ['t', 'f2512', 'December 2025 final']] },
    { q: R`Question 2: probability`, m: R`10–15 marks`, b: [
      R`Expect: addition rule (sometimes three events), "A or B but not both", conditional probability, the **machines A/B/C** total-probability-and-Bayes question, and often a geometric or binomial part.`,
      { l: [R`Draw a tree or Venn diagram first.`, R`$P(D)=\sum P(B_i)P(D|B_i)$; Bayes = one branch ÷ all branches.`, R`Independence: check $P(A\cap B)=P(A)P(B)$.`, R`Geometric $P(X=2)=0.24$, $p<0.5$ ⇒ $p=0.4$.`] }],
      links: [['g', 'prob', 'Probability rules'], ['g', 'bayes', 'Trees and Bayes'], ['m', 'tree', 'Probability tree simulation'], ['t', 'f2304', 'April 2023 final']] },
    { q: R`Question 3: random variables`, m: R`9–12 marks`, b: [
      R`Expect: a discrete distribution (find constants, $E(X)$, $\mathrm{Var}(X)$, $E(aX+b)$, $\mathrm{Var}(aX+b)$), a distribution built by counting, and a pdf (validity, CDF, median, mode, probabilities).`,
      { l: [R`$\mathrm{Var}(X)=E(X^2)-[E(X)]^2$; constants vanish from variances, multipliers are squared.`, R`Piecewise CDF: carry the area forward and check the pieces join.`, R`Mode: solve $f'(x)=0$; median: $F(m)=\frac12$.`] }],
      links: [['g', 'drv', 'Discrete random variables'], ['g', 'crv', 'Continuous random variables'], ['m', 'pdf', 'pdf explorer'], ['t', 'f2505', 'April/May 2025 final']] },
    { q: R`Question 4: estimation and testing`, m: R`7–14 marks`, b: [
      R`Expect: unbiased estimates from $\sum x$ and $\sum x^2$, a confidence interval (often 90%) with interpretation, and a hypothesis test for a mean, a proportion or a difference.`,
      { l: [R`$s^2=\frac{1}{n-1}\left(\sum x^2-\frac{(\sum x)^2}{n}\right)$.`, R`CI: estimate ± $z$ × SE; interpret for the population.`, R`Test: $H_0$, $H_1$, statistic, critical value, decision, conclusion in context.`, R`Proportion test: use $p_0$ in the standard error.`] }],
      links: [['g', 'ci', 'Confidence intervals'], ['g', 'hyp', 'Hypothesis testing'], ['m', 'test', 'Hypothesis-test simulation'], ['t', 'mock1', 'Mock final 1']] }
  ],
  plan: [{ tb: [[R`Day`, R`Do this`],
    [R`1`, R`Test advice, then the narrated lesson. Guides: Data; Frequency tables; Centre; Spread. Data lab. December 2025 Q1 and April 2024 Q1.`],
    [R`2`, R`Guides: Counting; Probability rules; Trees and Bayes. Venn and tree simulations. MCQs: Counting, Probability. April 2023 Q2 and Summer 2023 Q2.`],
    [R`3`, R`Guides: Discrete random variables; Binomial, Poisson, geometric. Distribution explorer. In-Semester 2025 (timed, 1 hour).`],
    [R`4`, R`Guides: Continuous random variables; Normal; Linear combinations. pdf explorer and normal simulator. April/May 2025 Q3 and MATH2240 2018 Q2–Q3.`],
    [R`5`, R`Guides: Sampling and CLT; Confidence intervals; Hypothesis testing. CLT, CI and test simulators. Q4 of every 2022–2025 final.`],
    [R`6`, R`Sit Mock final 1 with the 2-hour timer and mark it honestly; then Mock final 2.`],
    [R`7`, R`Mock final 3. MCQ practice on "Ones I got wrong". Cheat sheet, formula sheet, flashcards marked "review again".`]], stack: true }],
  after: [{ n: R`The formula sheet in the exam gives the summary-statistic, discrete-distribution, estimator, CLT and sample-proportion formulas. It does **not** give confidence-interval or test formulas, critical values, the continuity correction, linear-combination rules or anything about pdfs: learn those from the formula sheet tab.`, k: 'exam', t: 'What the exam sheet leaves out' }]
};

window.CHEAT = [
  { t: 'Data words', b: [{ l: [R`Population → parameter ($\mu,\sigma,p$)`, R`Sample → statistic ($\bar x,s,\hat p$)`, R`Qualitative: nominal / ordinal`, R`Quantitative: discrete (counted) / continuous (measured)`] }] },
  { t: 'Centre and shape', b: [R`Right skew: mode < median < mean. Left skew: mean < median < mode.`, R`Symmetric → mean & SD. Skewed or outliers → median & IQR.`, { m: R`\text{Median}=L+\frac{n/2-F}{f}w` }] },
  { t: 'Spread and boxplots', b: [R`$IQR=Q_3-Q_1$. Outlier if beyond $Q_1-1.5IQR$ or $Q_3+1.5IQR$.`, R`Add $c$: spread unchanged. Multiply by $k$: SD × $|k|$, variance × $k^2$.`, R`Chebyshev: at least $1-\frac1{k^2}$ within $k$ SD. Bell: 68–95–99.7.`] },
  { t: 'Histograms', b: [R`Bars touch at class boundaries. Unequal widths: height = frequency ÷ width (density). Area = frequency.`, R`Ogive: cumulative frequency vs upper boundary.`] },
  { t: 'Counting', b: [{ m: R`^nP_r=\frac{n!}{(n-r)!}\quad\binom nr=\frac{n!}{r!(n-r)!}` }, { l: [R`Order matters → P; does not → C`, R`Round table: $(n-1)!$`, R`Repeats: $\frac{n!}{n_1!n_2!\cdots}$`, R`Together: block it. Not adjacent: total − together`] }] },
  { t: 'Probability rules', b: [{ m: R`P(A\cup B)=P(A)+P(B)-P(A\cap B)` }, R`Exactly one: $P(A)+P(B)-2P(A\cap B)$. Complement: $1-P(A)$. Mutually exclusive: $P(A\cap B)=0$.`] },
  { t: 'Conditional and Bayes', b: [{ m: R`P(A|B)=\frac{P(A\cap B)}{P(B)}` }, R`Independent ⇔ $P(A\cap B)=P(A)P(B)$. Total: $P(D)=\sum P(B_i)P(D|B_i)$. Bayes: one branch ÷ all branches.`, R`Mutually exclusive (positive probabilities) ⇒ NOT independent.`] },
  { t: 'Discrete RVs', b: [R`$\sum p=1$. $E(X)=\sum xp$; $\mathrm{Var}=E(X^2)-E(X)^2$.`, R`$E(aX+b)=aE(X)+b$; $\mathrm{Var}(aX+b)=a^2\mathrm{Var}(X)$. $E(g(X))=\sum g(x)p$.`] },
  { t: 'Named discrete', b: [{ tb: [[R``, R`$P(X=x)$`, R`$\mu$`, R`$\sigma^2$`], [R`Bin`, R`$\binom nxp^xq^{n-x}$`, R`$np$`, R`$npq$`], [R`Po`, R`$e^{-\lambda}\frac{\lambda^x}{x!}$`, R`$\lambda$`, R`$\lambda$`], [R`Geo`, R`$q^{x-1}p$`, R`$\frac1p$`, R`$\frac q{p^2}$`]] }, R`Scale Poisson rates to the interval.`] },
  { t: 'Continuous RVs', b: [R`$\int f=1$, $P(a<X<b)=\int_a^bf$, $P(X=a)=0$. $F'=f$.`, R`Median: $F(m)=0.5$. Mode: max of $f$. $E(X)=\int xf$; $\mathrm{Var}=\int x^2f-\mu^2$.`, R`Exponential: $F=1-e^{-\lambda x}$, mean $\frac1\lambda$.`] },
  { t: 'Normal', b: [{ m: R`Z=\frac{X-\mu}{\sigma}` }, R`$\Phi(-z)=1-\Phi(z)$. Inverse: $x=\mu+z\sigma$. $N(\mu,\sigma^2)$: the second number is the VARIANCE.`, R`Bin → N if $np,nq>5$; continuity correction ±0.5.`] },
  { t: 'Linear combinations', b: [R`Means add. For independent variables variances ADD, even for differences: $\mathrm{Var}(aX-bY)=a^2\sigma_X^2+b^2\sigma_Y^2$.`, R`$X_1+\dots+X_n$: var $n\sigma^2$. $nX$: var $n^2\sigma^2$.`] },
  { t: 'Sampling', b: [R`$\bar X\sim N(\mu,\frac{\sigma^2}n)$ (exact if pop. normal; CLT if $n\ge30$). $\hat p\sim N(p,\frac{pq}n)$.`, R`Unbiased: $\bar x$, $s^2$ (divide by $n-1$), $\hat p$.`] },
  { t: 'CIs and tests', b: [R`CI: estimate ± $z$·SE. 90% 1.645, 95% 1.96, 99% 2.576.`, R`Test: $H_0$ (=), $H_1$ (>, <, ≠), statistic, critical value, decision, context.`, R`Type I: reject true $H_0$ ($\alpha$). Type II: keep false $H_0$ ($\beta$).`] }
];

window.FORMULAS = [
  { t: 'Summary statistics (on the exam sheet)', b: [{ m: R`\bar x=\frac{\sum x}{n},\ s^2=\frac{1}{n-1}\left(\sum x^2-\frac{(\sum x)^2}n\right)` }, { m: R`\bar x=\frac{\sum fx}{\sum f},\ s^2=\frac{1}{\sum f-1}\left(\sum fx^2-\frac{(\sum fx)^2}{\sum f}\right)` }, R`$CV=\frac{s}{\bar x}\times100\%$`] },
  { t: 'Grouped median and mode', b: [{ m: R`\text{Median}=L+\frac{\frac n2-F}{f}w\qquad\text{Mode}=L+\frac{f_1-f_0}{2f_1-f_0-f_2}w` }, R`Quartiles: replace $\frac n2$ by $\frac n4$, $\frac{3n}4$. Raw-data positions: $\frac{n+1}4$, $\frac{n+1}2$, $\frac{3(n+1)}4$.`] },
  { t: 'Counting', b: [{ m: R`^nP_r=\frac{n!}{(n-r)!}\quad\binom nr=\frac{n!}{r!(n-r)!}\quad(n-1)!\ \text{round}\quad\frac{n!}{n_1!\cdots n_k!}` }] },
  { t: 'Probability', b: [{ m: R`P(A\cup B\cup C)=\textstyle\sum P(A)-\sum P(A\cap B)+P(A\cap B\cap C)` }, { m: R`P(B_j|D)=\frac{P(B_j)P(D|B_j)}{\sum_iP(B_i)P(D|B_i)}` }] },
  { t: 'Discrete distributions (on the exam sheet)', b: [{ m: R`E(X)=\sum xP(X=x)\quad\mathrm{Var}(X)=\sum x^2P(X=x)-[E(X)]^2` }, R`Bin: $\binom nxp^x(1-p)^{n-x}$, $np$, $np(1-p)$. Po: $e^{-\lambda}\frac{\lambda^x}{x!}$, $\lambda$, $\lambda$. Geo: $(1-p)^{x-1}p$, $\frac1p$, $\frac{1-p}{p^2}$.`, R`Bin mode: integer part of $(n+1)p$. Geo: $P(X>x)=(1-p)^x$.`] },
  { t: 'Continuous distributions', b: [{ m: R`F(x)=\int_{-\infty}^xf(t)dt,\ f=F',\ E(X)=\int xf\,dx,\ E(X^2)=\int x^2f\,dx` }, R`Uniform $U(a,b)$: mean $\frac{a+b}2$, var $\frac{(b-a)^2}{12}$. Exponential: $f=\lambda e^{-\lambda x}$, $F=1-e^{-\lambda x}$, mean $\frac1\lambda$, var $\frac1{\lambda^2}$, median $\frac{\ln2}\lambda$.`] },
  { t: 'Normal', b: [{ m: R`Z=\frac{X-\mu}{\sigma},\ P(X\le x)=\Phi\left(\frac{x-\mu}{\sigma}\right),\ x=\mu+z\sigma` }, R`Approximating $\mathrm{Bin}(n,p)$: $N(np,np(1-p))$, need $np>5$, $n(1-p)>5$; $P(X\le k)\to P(Y<k+0.5)$, $P(X\ge k)\to P(Y>k-0.5)$.`] },
  { t: 'Linear combinations', b: [{ m: R`E(aX+bY+c)=aE(X)+bE(Y)+c` }, { m: R`\mathrm{Var}(aX+bY+c)=a^2\mathrm{Var}(X)+b^2\mathrm{Var}(Y)\ \ (\text{independent})` }] },
  { t: 'Sampling distributions (CLT on the exam sheet)', b: [{ m: R`\bar X\sim N\left(\mu,\tfrac{\sigma^2}n\right),\ \hat p\sim N\left(p,\tfrac{p(1-p)}n\right)` }, { m: R`\bar X_1-\bar X_2\sim N\left(\mu_1-\mu_2,\tfrac{\sigma_1^2}{n_1}+\tfrac{\sigma_2^2}{n_2}\right)` }] },
  { t: 'Confidence intervals', b: [{ m: R`\bar x\pm z_{\alpha/2}\tfrac{\sigma}{\sqrt n}\quad\bar x\pm t_{\alpha/2,n-1}\tfrac{s}{\sqrt n}\quad\hat p\pm z_{\alpha/2}\sqrt{\tfrac{\hat p\hat q}n}` }, { m: R`(\hat p_1-\hat p_2)\pm z_{\alpha/2}\sqrt{\tfrac{\hat p_1\hat q_1}{n_1}+\tfrac{\hat p_2\hat q_2}{n_2}}\quad n=\left(\tfrac{z\sigma}{E}\right)^2,\ \tfrac{z^2pq}{E^2}` }] },
  { t: 'Test statistics', b: [{ m: R`z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}\quad t=\frac{\bar x-\mu_0}{s/\sqrt n}\quad z=\frac{\hat p-p_0}{\sqrt{p_0q_0/n}}` }, { m: R`z=\frac{\bar x_1-\bar x_2}{\sqrt{\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}}}\quad z=\frac{\hat p_1-\hat p_2}{\sqrt{\hat p\hat q(\frac1{n_1}+\frac1{n_2})}},\ \hat p=\frac{x_1+x_2}{n_1+n_2}` }] },
  { t: 'Normal critical values', b: [{ tb: [[R`Confidence`, R`90%`, R`92%`, R`95%`, R`98%`, R`99%`], [R`$z_{\alpha/2}$`, R`1.645`, R`1.751`, R`1.960`, R`2.326`, R`2.576`]] }, R`One-tailed: 10% 1.282, 5% 1.645, 2% 2.054, 1% 2.326.`] },
  { t: 't critical values (two-tailed 5% / one-tailed 5%)', b: [{ tb: [[R`df`, R`5`, R`9`, R`10`, R`14`, R`19`, R`29`, R`∞`], [R`$t_{0.025}$`, R`2.571`, R`2.262`, R`2.228`, R`2.145`, R`2.093`, R`2.045`, R`1.960`], [R`$t_{0.05}$`, R`2.015`, R`1.833`, R`1.812`, R`1.761`, R`1.729`, R`1.699`, R`1.645`], [R`$t_{0.01}$`, R`3.365`, R`2.821`, R`2.764`, R`2.624`, R`2.539`, R`2.462`, R`2.326`]] }] },
  { t: 'Key Φ values (Table 4)', b: [{ tb: [[R`$z$`, R`0.5`, R`1.0`, R`1.282`, R`1.5`, R`1.645`, R`1.96`, R`2.0`, R`2.326`, R`2.5`, R`2.576`, R`3.0`], [R`$\Phi(z)$`, R`0.6915`, R`0.8413`, R`0.9000`, R`0.9332`, R`0.9500`, R`0.9750`, R`0.9772`, R`0.9900`, R`0.9938`, R`0.9950`, R`0.9987`]] }] }
];
})();
