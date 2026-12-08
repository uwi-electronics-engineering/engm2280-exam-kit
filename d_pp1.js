(() => { const R = String.raw;
const W = (id, n, m, q, sol, out) => ({ id, n, type: 'w', m, q, sol, out: !!out });
const S = window.SOLS = {};
const zt = R`Critical values you will use again and again: $z_{0.05}=1.645$, $z_{0.025}=1.96$, $z_{0.01}=2.326$, $z_{0.005}=2.576$ (from Table 5, percentage points of the normal distribution).`;

/* ---------- shared worked solutions ---------- */
S.geo = [R`For $X\sim\mathrm{Geo}(p)$ the formula sheet gives $P(X=x)=(1-p)^{x-1}p$: the first success comes on trial $x$ after $x-1$ failures. So`, { m: R`P(X=2)=(1-p)p=0.24\ \Longrightarrow\ p-p^2=0.24\ \Longrightarrow\ p^2-p+0.24=0` },
  R`Factorise: $(p-0.4)(p-0.6)=0$, so $p=0.4$ or $p=0.6$. We are told $p<0.5$, so $p=0.4$.`, { m: R`P(X=1)=(1-p)^0p=p=0.4` },
  { n: R`The condition $p<0.5$ is there only to choose between the two roots of the quadratic. Always check the question for a condition like this.`, k: 'tip', t: 'Why the condition' }];
S.machines = [R`Let $D$ = "the item is defective". The machines split the output into three parts that do not overlap and cover everything, so the **law of total probability** applies: add up "probability of the machine × probability of a defect from that machine".`,
  { m: R`P(D)=P(A)P(D|A)+P(B)P(D|B)+P(C)P(D|C)=0.5(0.02)+0.3(0.03)+0.2(0.04)=0.010+0.009+0.008=0.027` },
  { tree: [['A', '0.5', [['D', '0.02', '0.010'], ["D'", '0.98', '']]], ['B', '0.3', [['D', '0.03', '0.009'], ["D'", '0.97', '']]], ['C', '0.2', [['D', '0.04', '0.008'], ["D'", '0.96', '']]]] },
  R`A tree diagram makes this clear: multiply along each branch that ends in $D$, then add the three products.`];
S.machinesBayes = [R`Bayes' theorem turns the tree round: "given defective, which machine?" It is the share of the defective probability that came through machine A:`, { m: R`P(A|D)=\frac{P(A\cap D)}{P(D)}=\frac{0.5\times0.02}{0.027}=\frac{0.010}{0.027}=\frac{10}{27}=0.370` },
  R`Machine A makes half of all items but only 37% of the defectives, because its defect rate (2%) is the lowest.`, { sim: 'tree', label: 'Try it in the probability tree simulator' }];
S.reading = [R`**Unbiased estimates** (formula sheet): $\bar x=\frac{\sum x}{n}$ and $s^2=\frac{1}{n-1}\left(\sum x^2-\frac{(\sum x)^2}{n}\right)$.`, { m: R`\bar x=\frac{232.6}{20}=11.63\ \text{years},\qquad s^2=\frac{1}{19}\left(2756.22-\frac{232.6^2}{20}\right)=\frac{2756.22-2705.138}{19}=\frac{51.082}{19}=2.689` },
  R`Dividing by $n-1=19$ (not 20) is what makes $s^2$ unbiased: on average it equals $\sigma^2$.`];
S.readingCI = [R`$\sigma^2=5$ is **known** and $X$ is normal, so $\bar X\sim N\left(\mu,\frac{\sigma^2}{n}\right)$ exactly and we use $z$. For 90% confidence, 5% is left in each tail, so $z_{0.05}=1.645$.`, { m: R`\bar x\pm z_{0.05}\frac{\sigma}{\sqrt n}=11.63\pm1.645\sqrt{\frac{5}{20}}=11.63\pm1.645(0.5)=11.63\pm0.8225` }, { m: R`(10.81,\ 12.45)\ \text{years}` }];
S.readingInt = [R`**Interpretation:** we are 90% confident that the true mean reading age $\mu$ of all children starting secondary school lies between 10.81 and 12.45 years. More precisely: if we repeated the sampling many times, about 90% of intervals built this way would contain $\mu$. (It does **not** mean 90% of children have reading ages in this range.)`, { sim: 'ci', label: 'See what 90% coverage means' }];
S.symdiff = [R`"A or B but not both" is $A\cup B$ minus the overlap counted in both circles. From a Venn diagram, $P(A)+P(B)$ counts the overlap twice, so`, { m: R`P(\text{exactly one})=P(A)+P(B)-2P(A\cap B)\ \Longrightarrow\ \frac{5}{12}=\frac13+\frac14-2P(A\cap B)=\frac{7}{12}-2P(A\cap B)` }, { m: R`2P(A\cap B)=\frac{2}{12}\ \Longrightarrow\ P(A\cap B)=\frac{1}{12}` }];
S.symdiffB = [R`$P(B|A^c)=\frac{P(B\cap A^c)}{P(A^c)}$. The part of $B$ outside $A$ is $P(B)-P(A\cap B)=\frac14-\frac1{12}=\frac16$, and $P(A^c)=1-\frac13=\frac23$:`, { m: R`P(B|A^c)=\frac{1/6}{2/3}=\frac14` }, R`Notice $P(B|A^c)=P(B)=\frac14$, so $B$ is independent of $A^c$ (and therefore of $A$: check $P(A)P(B)=\frac13\cdot\frac14=\frac1{12}=P(A\cap B)$ ✓).`];
S.pdfPiece = [R`The pdf is a triangle: it rises as $\frac x3$ from 0 to $\frac23$ at $x=2$, then falls linearly to 0 at $x=3$.`, { plot: { x: [-0.5, 3.5], y: [0, 0.8], series: [{ f: x => x < 0 || x > 3 ? 0 : x <= 2 ? x / 3 : -2 * x / 3 + 2, breaks: [] }], title: R`$f_X(x)$: area of the triangle $=\frac12\times3\times\frac23=1$` } }];
S.pdfValid = [R`A pdf is valid if (1) $f(x)\ge0$ everywhere and (2) the total area is 1. Both pieces are non-negative on their intervals ($\frac x3\ge0$ for $x\ge0$, and $-\frac{2x}{3}+2\ge0$ for $x\le3$). Area:`, { m: R`\int_0^2\frac x3dx+\int_2^3\left(-\frac{2x}{3}+2\right)dx=\left[\frac{x^2}{6}\right]_0^2+\left[-\frac{x^2}{3}+2x\right]_2^3=\frac46+\left[(-3+6)-\left(-\frac43+4\right)\right]=\frac23+\frac13=1\ \checkmark` }];
S.pdfCDF = [R`The CDF $F(x)=P(X\le x)=\int_{-\infty}^xf(t)dt$ is built piece by piece, carrying the area forward.`, { l: [R`$x<0$: no area yet, $F=0$.`, R`$0\le x\le2$: $F(x)=\int_0^x\frac t3dt=\frac{x^2}{6}$. At $x=2$: $F(2)=\frac46=\frac23$.`, R`$2\le x\le3$: $F(x)=\frac23+\int_2^x\left(-\frac{2t}{3}+2\right)dt=\frac23+\left[-\frac{t^2}{3}+2t\right]_2^x=-\frac{x^2}{3}+2x-2$.`, R`$x>3$: all the area, $F=1$.`] },
  { m: R`F(x)=\begin{cases}0,&x<0\\ \frac{x^2}{6},&0\le x\le2\\ -\frac{x^2}{3}+2x-2,&2\le x\le3\\ 1,&x>3\end{cases}` },
  R`**Checks:** the two middle pieces agree at $x=2$ ($\frac46=-\frac43+4-2=\frac23$ ✓) and the last piece gives $F(3)=-3+6-2=1$ ✓. A CDF must be continuous and non-decreasing, rising from 0 to 1.`,
  { plot: { x: [-0.5, 3.5], y: [0, 1.1], series: [{ f: x => x < 0 ? 0 : x <= 2 ? x * x / 6 : x <= 3 ? -x * x / 3 + 2 * x - 2 : 1 }], title: R`The CDF: an S-shaped climb from 0 to 1` } }];
S.pdfProb = [R`With the CDF, $P(1\le X\le2.5)=F(2.5)-F(1)$:`, { m: R`F(2.5)=-\frac{6.25}{3}+5-2=0.9167,\qquad F(1)=\frac16=0.1667,\qquad P=0.9167-0.1667=0.75` }, R`(For a continuous variable, $\le$ and $<$ give the same answer because $P(X=a)=0$.)`];
S.oneP = (p0, x, n, alpha, dir, ctx) => [];

const T = window.TESTS = [];

/* ===================== DECEMBER 2025 ===================== */
T.push({ id: 'f2512', group: 'final', title: 'Final exam, December 2025', sub: '2 hours · 4 questions · 40 marks · the most recent paper', time: 120,
  intro: [R`The most recent final (Monday 15 December 2025): four compulsory questions, 40 marks, formula sheet and normal tables provided. The mock finals follow exactly this layout.`],
  secs: [
  { t: 'Question 1 (6 marks)', note: [R`60 final examination grades: 10 15 17 23 25 32 34 36 41 41 43 48 52 52 54 55 57 60 60 61 62 63 64 64 65 67 67 69 70 71 72 74 74 74 75 76 76 77 78 78 79 79 80 80 80 81 81 82 82 83 84 84 85 85 88 89 90 92 95 98`], qs: [
    W('d25_1i', '1(i)', 3, [R`Construct a frequency distribution for the examination scores.`],
      [R`**Step 1: range.** Smallest 10, largest 98, so the range is 88. **Step 2: choose classes.** Width 10 gives 9 tidy classes, 10–19 up to 90–99 (between 5 and 15 classes is the usual guide). **Step 3: tally.** The data are already in order, so count down the list:`,
        { tb: [[R`Score`, R`Tally count`, R`Frequency $f$`, R`Cumulative $f$`, R`Class boundaries`], [R`10–19`, R`10, 15, 17`, R`3`, R`3`, R`9.5–19.5`], [R`20–29`, R`23, 25`, R`2`, R`5`, R`19.5–29.5`], [R`30–39`, R`32, 34, 36`, R`3`, R`8`, R`29.5–39.5`], [R`40–49`, R`41, 41, 43, 48`, R`4`, R`12`, R`39.5–49.5`], [R`50–59`, R`52, 52, 54, 55, 57`, R`5`, R`17`, R`49.5–59.5`], [R`60–69`, R`60 … 69`, R`11`, R`28`, R`59.5–69.5`], [R`70–79`, R`70 … 79`, R`14`, R`42`, R`69.5–79.5`], [R`80–89`, R`80 … 89`, R`14`, R`56`, R`79.5–89.5`], [R`90–99`, R`90, 92, 95, 98`, R`4`, R`60`, R`89.5–99.5`], [R`**Total**`, R``, R`**60**`, R``, R``]], stack: true },
        R`**Check:** the frequencies add to 60, the number of scores ✓. Any sensible equal-width classes earn the marks, provided the classes do not overlap and every score falls in exactly one class.`] ),
    W('d25_1ii', '1(ii)', 3, [R`Draw a histogram for the examination scores.`],
      [R`With equal class widths, the bar heights can simply be the frequencies. Draw the bars **touching**, from class boundary to class boundary (9.5 to 19.5, 19.5 to 29.5, and so on), label both axes, and give a title.`,
        { plot: { x: [0, 110], y: [0, 16], step: 10, series: [{ bars: [[9.5, 19.5, 3], [19.5, 29.5, 2], [29.5, 39.5, 3], [39.5, 49.5, 4], [49.5, 59.5, 5], [59.5, 69.5, 11], [69.5, 79.5, 14], [79.5, 89.5, 14], [89.5, 99.5, 4]] }], title: R`Histogram of final examination grades (frequency against score)` } },
        R`**Shape:** the long tail is on the left (low scores), so the distribution is **negatively (left) skewed**: most students scored 60–89, a few scored very low. For left-skewed data, mean < median (here mean 65.5, median 71.5).`, { sim: 'desc', label: 'Build this histogram in the data lab' }] )
  ]},
  { t: 'Question 2 (14 marks)', qs: [
    W('d25_2i', '2(i)', 4, [R`$P(A)=0.6$, $P(B)=0.4$, $P(C)=0.2$, $P(A\cup B)=0.8$, $P(A\cup C)=0.8$, $P(B\cup C)=0.5$. Calculate $P(A\cup B\cup C)$.`],
      [R`The three-event addition rule (inclusion–exclusion) is`, { m: R`P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(A\cap B)-P(A\cap C)-P(B\cap C)+P(A\cap B\cap C)` },
        R`**Find each pairwise overlap** from the two-event rule $P(A\cap B)=P(A)+P(B)-P(A\cup B)$:`, { l: [R`$P(A\cap B)=0.6+0.4-0.8=0.2$`, R`$P(A\cap C)=0.6+0.2-0.8=0$`, R`$P(B\cap C)=0.4+0.2-0.5=0.1$`] },
        R`**The triple overlap:** $A\cap B\cap C$ is inside $A\cap C$, which has probability 0, so $P(A\cap B\cap C)=0$. (This is the key step: the question gives no triple overlap, so you must argue it from $P(A\cap C)=0$.)`,
        { m: R`P(A\cup B\cup C)=0.6+0.4+0.2-0.2-0-0.1+0=0.9` }] ),
    W('d25_2iia', '2(ii)(a)', 3, [R`Machines A, B, C produce 50%, 30%, 20% of daily output, with 2%, 3%, 4% defective. Show that the probability a randomly chosen item is defective is 0.027.`], S.machines),
    W('d25_2iib', '2(ii)(b)', 3, [R`Given that it is defective, find the probability that it was produced on machine A.`], S.machinesBayes),
    W('d25_2iii', '2(iii)', 4, [R`$X\sim\mathrm{Geo}(p)$, $P(X=2)=0.24$ and $p<0.5$. Find $P(X=1)$.`], S.geo)
  ]},
  { t: 'Question 3 (11 marks)', qs: [
    W('d25_3i', '3(i)', 3, [R`Two socks are selected at random without replacement from a bag of 5 brown and 3 green socks. Find the distribution of $X$, the number of brown socks drawn, and plot its graph.`],
      [R`$X$ can be 0, 1 or 2. There are $\binom82=28$ equally likely pairs. Count the pairs with each number of brown socks using combinations:`,
        { tb: [[R`$x$`, R`Counting`, R`$P(X=x)$`], [R`0`, R`$\binom50\binom32=3$`, R`$\frac{3}{28}$`], [R`1`, R`$\binom51\binom31=15$`, R`$\frac{15}{28}$`], [R`2`, R`$\binom52\binom30=10$`, R`$\frac{10}{28}=\frac{5}{14}$`]], stack: true },
        R`**Check:** $3+15+10=28$, so the probabilities add to 1 ✓. A tree works too: $P(X=2)=\frac58\cdot\frac47=\frac{20}{56}=\frac5{14}$.`,
        { plot: { x: [-0.5, 2.5], y: [0, 0.6], step: 1, series: [{ stem: [[0, 3 / 28], [1, 15 / 28], [2, 10 / 28]] }], title: R`Probability distribution of $X$: a vertical line graph (bar chart)` } }] ),
    W('d25_3ii', '3(ii)', 3, [R`$f_X(x)=\frac{x}{108}(6-x)^2$, $0\le x\le6$. Find the mode.`],
      [R`The **mode** of a continuous distribution is the $x$ where the pdf is highest. Differentiate and set to zero (product rule):`, { m: R`f'(x)=\frac{1}{108}\left[(6-x)^2+x\cdot2(6-x)(-1)\right]=\frac{(6-x)}{108}\left[(6-x)-2x\right]=\frac{(6-x)(6-3x)}{108}` },
        R`$f'(x)=0$ at $x=6$ or $x=2$. At $x=6$ the pdf is 0 (a minimum), so the maximum is at $x=2$. **Confirm** with the second derivative or values: $f(2)=\frac{2\cdot16}{108}=0.296$, larger than $f(1)=0.231$ and $f(3)=0.25$.`, { m: R`\text{Mode}=2` },
        { plot: { x: [0, 6], y: [0, 0.35], series: [{ f: x => x * (6 - x) ** 2 / 108 }], labels: [[2.1, 0.31, 'peak at x = 2']], title: R`$f(x)=\frac{x(6-x)^2}{108}$` } }] ),
    W('d25_3iii', '3(iii)', 5, [R`$x$: 1, 2, 3, 4, 5 with $P(X=x)$: 0.1, 0.3, 0.2, 0.3, 0.1. Find $E(2X+3)$ and $\mathrm{Var}(2X-4)$.`],
      [R`**First $E(X)$ and $\mathrm{Var}(X)$** (formula sheet):`, { m: R`E(X)=\sum xP(X=x)=0.1+0.6+0.6+1.2+0.5=3` }, { m: R`E(X^2)=\sum x^2P(X=x)=0.1+1.2+1.8+4.8+2.5=10.4,\qquad\mathrm{Var}(X)=10.4-3^2=1.4` },
        R`**Then the linear rules:** $E(aX+b)=aE(X)+b$ and $\mathrm{Var}(aX+b)=a^2\mathrm{Var}(X)$. Adding a constant shifts the distribution but does not change its spread, so the $+3$ or $-4$ disappears from the variance, and the multiplier is squared.`,
        { m: R`E(2X+3)=2(3)+3=9,\qquad\mathrm{Var}(2X-4)=2^2(1.4)=5.6` },
        { n: R`$\mathrm{Var}(2X-4)$ is NOT $2(1.4)-4$ and NOT $4(1.4)-4$. Constants vanish; multipliers get squared.`, k: 'warn', t: 'Trap' }] )
  ]},
  { t: 'Question 4 (9 marks)', qs: [
    W('d25_4ia', '4(i)(a)', 2, [R`Reading age $X\sim N(\mu,\sigma^2)$. A sample of 20 children gives $\sum x=232.6$, $\sum x^2=2756.22$. Calculate unbiased estimates of $\mu$ and $\sigma^2$.`], S.reading),
    W('d25_4ib', '4(i)(b)', 2, [R`Find a 90% confidence interval for $\mu$, given $\sigma^2=5$.`], S.readingCI),
    W('d25_4ic', '4(i)(c)', 1, [R`Interpret this interval.`], S.readingInt),
    W('d25_4ii', '4(ii)', 4, [R`An oil company claims that less than 20% of all car owners have not tried its petrol. Test this claim at the 0.01 level if 22 of 200 car owners have not tried it.`],
      [R`Let $p$ = proportion of all car owners who have not tried the petrol. The claim ("less than 20%") is what we want evidence for, so it goes in $H_1$:`, { m: R`H_0:p=0.2\qquad H_1:p<0.2\quad\text{(one-tailed, lower tail)}` },
        R`**Test statistic.** Under $H_0$, $\hat p\sim N\left(p_0,\frac{p_0(1-p_0)}{n}\right)$ (formula sheet; valid as $np_0=40>5$ and $n(1-p_0)=160>5$). With $\hat p=\frac{22}{200}=0.11$:`, { m: R`z=\frac{\hat p-p_0}{\sqrt{p_0(1-p_0)/n}}=\frac{0.11-0.2}{\sqrt{0.2(0.8)/200}}=\frac{-0.09}{0.02828}=-3.18` },
        R`**Critical region** at 1%, lower tail: reject $H_0$ if $z<-2.326$. **Decision:** $-3.18<-2.326$, so reject $H_0$. (p-value $=\Phi(-3.18)=0.0007<0.01$.)`,
        R`**Conclusion in context:** at the 1% level there is sufficient evidence to support the company's claim that fewer than 20% of car owners have not tried its petrol.`,
        { n: R`Use $p_0=0.2$ (not $\hat p$) in the standard error of a test: the test asks "how surprising is 0.11 if $H_0$ is true?" For a confidence interval you use $\hat p$.`, k: 'tip', t: 'Which p in the square root?' }, { sim: 'test', label: 'Run this test in the hypothesis-test simulator' }] )
  ]}
]});

/* ===================== APRIL/MAY 2025 ===================== */
T.push({ id: 'f2505', group: 'final', title: 'Final exam, April/May 2025', sub: '2 hours · 4 questions · 40 marks', time: 120,
  intro: [R`Semester II 2025 final. Four compulsory questions, formula sheet and Table 4 (normal distribution) provided.`],
  secs: [
  { t: 'Question 1 (7 marks)', qs: [
    W('m25_1i', '1(i)', 2, [R`A class of 30 students completed a jigsaw. Summary: Min 11, Max 144, $Q_1=42$, Median 65.5, $Q_3=78.25$, Mean 64.4. Draw a boxplot.`],
      [R`A boxplot needs the **five-number summary**: min, $Q_1$, median, $Q_3$, max (the mean is not used). Draw a scaled axis, a box from $Q_1=42$ to $Q_3=78.25$ with a line at the median 65.5, and whiskers out to the extremes.`,
        R`**Outlier check (1.5×IQR rule):** $IQR=78.25-42=36.25$; upper fence $=78.25+1.5(36.25)=132.6$; lower fence $=42-54.4=-12.4$. The maximum 144 is beyond 132.6, so it is an **outlier**: strictly, the whisker stops at the largest value inside the fence (unknown here) and 144 is plotted as a separate point. Many markers also accept a whisker drawn to 144; say which convention you used.`,
        { plot: { x: [0, 160], y: [0, 1], step: 20, h: 150, series: [{ box: [11, 42, 65.5, 78.25, 132.6], yc: 0.5, hh: 0.22, out: [144] }], title: R`Boxplot of jigsaw times (whisker to the upper fence, 144 shown as an outlier)` } }] ),
    W('m25_1ii', '1(ii)', 2, [R`Find the number of ways to seat 4 persons A, B, C and D at a round table.`],
      [R`At a round table only the positions **relative to each other** matter: rotating everyone one seat gives the same arrangement. Fix A in one seat to remove the rotations; the other 3 can then be arranged in $3!$ ways.`, { m: R`(n-1)!=(4-1)!=3!=6` }] ),
    W('m25_1iii', '1(iii)', 3, [R`A planning committee has 3 management, 4 social science, 5 sciences and 3 law & humanities students. A subcommittee of 4 has one person from each category. How many subcommittees are possible?`],
      [R`Make four independent choices, one per category, and multiply (the **multiplication principle**):`, { m: R`\binom31\binom41\binom51\binom31=3\times4\times5\times3=180` }] )
  ]},
  { t: 'Question 2 (13 marks)', qs: [
    W('m25_2ia', '2(i)(a)', 3, [R`$P(A)=\frac13$, $P(B)=\frac14$, $P(A$ or $B$ but not both$)=\frac{5}{12}$. Calculate $P(A\cap B)$.`], S.symdiff),
    W('m25_2ib', '2(i)(b)', 3, [R`Calculate $P(B|A^c)$.`], S.symdiffB),
    W('m25_2ii', '2(ii)', 4, [R`A disease affects 1 in 10,000. The test is positive 98% of the time if you have it and 1% of the time if you do not. Your result is positive. What is the probability you have the disease?`],
      [R`Let $D$ = has the disease, $+$ = positive test. Given: $P(D)=0.0001$, $P(+|D)=0.98$, $P(+|D')=0.01$. **Total probability** of a positive:`, { m: R`P(+)=0.0001(0.98)+0.9999(0.01)=0.000098+0.009999=0.010097` },
        R`**Bayes:**`, { m: R`P(D|+)=\frac{P(D)P(+|D)}{P(+)}=\frac{0.000098}{0.010097}=0.0097\approx0.97\%` },
        R`**Why so small?** Imagine 1,000,000 people: 100 have the disease and about 98 test positive; 999,900 do not, and about 9,999 of them test positive anyway. Of roughly 10,097 positives, only 98 are real. When a disease is very rare, false positives swamp true ones.`, { sim: 'tree', label: 'Change the base rate in the tree simulator' }] ),
    W('m25_2iii', '2(iii)', 3, [R`The probability a student gets a distinction is 0.06. In a group of 75, what is the most likely number of distinctions?`],
      [R`$X\sim\mathrm{Bin}(75,0.06)$. The most likely value (the **mode**) is where the pmf is biggest. Compare neighbours using the ratio`, { m: R`\frac{P(X=x)}{P(X=x-1)}=\frac{(n-x+1)p}{x(1-p)}\ge1\iff x\le(n+1)p=76(0.06)=4.56` },
        R`So probabilities increase up to $x=4$ and decrease after: the mode is **4**. Check: $P(X=3)=0.170$, $P(X=4)=0.195$, $P(X=5)=0.177$ ✓. (The mean $np=4.5$ is close but the answer must be a whole number.)`, { sim: 'dist', label: 'See Bin(75, 0.06) in the distribution explorer' }] )
  ]},
  { t: 'Question 3 (12 marks)', qs: [
    W('m25_3i', '3(i)', 3, [R`$P(X=x)=a\left(\frac34\right)^x$ for $x=0,1,2,\dots$ Find $a$.`],
      [R`The probabilities must add to 1. The sum is an **infinite geometric series** with first term $a$ and ratio $r=\frac34$ (which converges because $|r|<1$):`, { m: R`\sum_{x=0}^\infty a\left(\tfrac34\right)^x=\frac{a}{1-\frac34}=4a=1\ \Longrightarrow\ a=\frac14` }] ),
    W('m25_3iia', '3(ii)(a)', 6, [R`$f_X(x)=\frac x3$ for $0\le x\le2$, $-\frac{2x}{3}+2$ for $2\le x\le3$, 0 otherwise. Find and sketch the CDF.`], S.pdfPiece.concat(S.pdfCDF)),
    W('m25_3iib', '3(ii)(b)', 3, [R`Find $P(1\le X\le2.5)$.`], S.pdfProb)
  ]},
  { t: 'Question 4 (8 marks)', qs: [
    W('m25_4i', '4(i)', 3, [R`Two rooms of 1000 flies each: spray 1 killed 825, spray 2 killed 760. Find a 90% confidence interval for the difference in kill rates.`],
      [R`$\hat p_1=\frac{825}{1000}=0.825$, $\hat p_2=\frac{760}{1000}=0.760$. For a **difference of proportions** the CI is`, { m: R`(\hat p_1-\hat p_2)\pm z_{\alpha/2}\sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1}+\frac{\hat p_2(1-\hat p_2)}{n_2}}` },
        { m: R`SE=\sqrt{\frac{0.825(0.175)}{1000}+\frac{0.76(0.24)}{1000}}=\sqrt{0.00014438+0.0001824}=0.01808` },
        { m: R`0.065\pm1.645(0.01808)=0.065\pm0.0297\ \Longrightarrow\ (0.035,\ 0.095)` },
        R`**Interpretation:** we are 90% confident spray 1 kills between 3.5 and 9.5 percentage points more flies than spray 2. The interval is entirely above 0, so spray 1 appears genuinely better. (This exact example is in the Chapter 7 notes.)`] ),
    W('m25_4ii', '4(ii)', 5, [R`100 scouts mean 27.53; 144 guides mean 26.81; scores normal with common $\sigma=3.48$. Test at 5% whether there is a difference in performance.`],
      [R`$H_0:\mu_S=\mu_G$ (no difference), $H_1:\mu_S\ne\mu_G$ (two-tailed: "a difference", no direction).`, R`With known $\sigma$, $\bar X_S-\bar X_G\sim N\left(\mu_S-\mu_G,\ \sigma^2\left(\frac1{n_1}+\frac1{n_2}\right)\right)$, so`,
        { m: R`z=\frac{\bar x_S-\bar x_G}{\sigma\sqrt{\frac1{100}+\frac1{144}}}=\frac{27.53-26.81}{3.48\sqrt{0.016944}}=\frac{0.72}{0.4530}=1.59` },
        R`**Critical values** at 5% two-tailed: $\pm1.96$. $|z|=1.59<1.96$, so **do not reject** $H_0$. p-value $=2(1-\Phi(1.59))=0.112>0.05$.`, R`**Conclusion:** there is insufficient evidence at the 5% level of a difference in mean performance between scouts and guides.`] )
  ]}
]});

/* ===================== APRIL 2024 ===================== */
T.push({ id: 'f2404', group: 'final', title: 'Final exam, April 2024', sub: '2 hours · 4 questions · 40 marks', time: 120,
  intro: [R`Friday 26 April 2024. The first line of Question 1 ("masses of a group of youngsters") is a leftover from an older paper; the data are latex-paint drying times.`],
  secs: [
  { t: 'Question 1 (10 marks)', note: [R`Drying times (hours) of a latex paint, $n=15$: 3.4 2.5 4.8 2.9 3.6 2.8 3.3 5.6 3.7 2.8 4.4 4.0 5.2 3.0 4.8`], qs: [
    W('a24_1i', '1(i)', 4, [R`Calculate the sample mean, variance and standard deviation.`],
      [R`Totals first: $\sum x=56.8$, $\sum x^2=228.28$ (square each value and add). Then`, { m: R`\bar x=\frac{56.8}{15}=3.787\ \text{h}` }, { m: R`s^2=\frac{1}{n-1}\left(\sum x^2-\frac{(\sum x)^2}{n}\right)=\frac{1}{14}\left(228.28-\frac{56.8^2}{15}\right)=\frac{228.28-215.083}{14}=0.943` }, { m: R`s=\sqrt{0.943}=0.971\ \text{h}` },
        R`Keep full calculator values until the end: rounding $\bar x$ early makes $s^2$ wrong.`] ),
    W('a24_1ii', '1(ii)', 2, [R`Calculate the median.`], [R`Sort: 2.5 2.8 2.8 2.9 3.0 3.3 3.4 **3.6** 3.7 4.0 4.4 4.8 4.8 5.2 5.6. With $n=15$ (odd), the median is the $\frac{n+1}{2}=8$th value: **3.6 h**.`]),
    W('a24_1iii', '1(iii)', 3, [R`Find (i) the lower and upper quartiles, (ii) the inter-quartile range.`],
      [R`Using the $(n+1)$ positions from the notes: $Q_1$ is the $\frac{n+1}{4}=4$th value and $Q_3$ the $\frac{3(n+1)}{4}=12$th value.`, { m: R`Q_1=2.9\ \text{h},\qquad Q_3=4.8\ \text{h},\qquad IQR=Q_3-Q_1=1.9\ \text{h}` },
        R`(Same answer by "median of each half": lower half 2.5 … 3.4 has median 2.9; upper half 3.7 … 5.6 has median 4.8.)`] ),
    W('a24_1iv', '1(iv)', 1, [R`Sketch the boxplot.`],
      [R`Five-number summary: 2.5, 2.9, 3.6, 4.8, 5.6. Fences: $2.9-1.5(1.9)=0.05$ and $4.8+2.85=7.65$, so no outliers.`, { plot: { x: [2, 6], y: [0, 1], step: 0.5, h: 140, series: [{ box: [2.5, 2.9, 3.6, 4.8, 5.6], yc: 0.5, hh: 0.22 }], title: R`Boxplot of drying times: the median sits left of centre, so slight right (positive) skew` } }] )
  ]},
  { t: 'Question 2 (14 marks)', note: [R`A blue die and a red die are thrown. $A$: the red die shows a six. $B$: the sum is seven. $C$: exactly one die shows a three. Write outcomes as (red, blue).`], qs: [
    W('a24_2a', '2(i)(a)', 3, [R`List all the outcomes in $A$, $B$ and $C$.`],
      [{ l: [R`$A=\{(6,1),(6,2),(6,3),(6,4),(6,5),(6,6)\}$: 6 outcomes.`, R`$B=\{(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\}$: 6 outcomes.`, R`$C$: red is 3 and blue is not, or blue is 3 and red is not: $(3,1),(3,2),(3,4),(3,5),(3,6),(1,3),(2,3),(4,3),(5,3),(6,3)$: 10 outcomes. ($(3,3)$ is excluded: that is two threes.)`] }] ),
    W('a24_2b', '2(i)(b)', 2, [R`Illustrate $A$, $B$ and $C$ on a Venn diagram.`],
      [R`Find the overlaps: $A\cap B=\{(6,1)\}$; $A\cap C=\{(6,3)\}$; $B\cap C=\{(3,4),(4,3)\}$; $A\cap B\cap C=\varnothing$. So in the Venn diagram: A only 4, B only 3, C only 7, A∩B only 1, A∩C only 1, B∩C only 2, centre 0, and outside all three $36-18=18$ outcomes.`, { sim: 'venn', label: 'Enter these counts in the Venn simulator' }] ),
    W('a24_2c', '2(i)(c)', 2, [R`Determine whether $A$ and $B$ are independent.`],
      [R`Independent means $P(A\cap B)=P(A)P(B)$. Here $P(A\cap B)=\frac1{36}$ and $P(A)P(B)=\frac6{36}\cdot\frac6{36}=\frac1{36}$. They are equal, so **$A$ and $B$ are independent**. (Knowing the red die is a six does not change the chance the sum is seven: still $\frac16$.)`] ),
    W('a24_2d', '2(i)(d)', 3, [R`Calculate $P(A\cap B\cap C)$ and $P(A\cup B\cup C)$.`],
      [R`No outcome is in all three, so $P(A\cap B\cap C)=0$.`, { m: R`P(A\cup B\cup C)=\frac{6+6+10-1-1-2+0}{36}=\frac{18}{36}=\frac12` }] ),
    W('a24_2ii', '2(ii)', 4, [R`40% Conservative, 50% Liberal, 10% Independent; turnout 55%, 80%, 40% respectively. A randomly chosen person voted. Find the probability she is a Liberal.`],
      [{ m: R`P(V)=0.4(0.55)+0.5(0.80)+0.1(0.40)=0.22+0.40+0.04=0.66` }, { m: R`P(L|V)=\frac{P(L)P(V|L)}{P(V)}=\frac{0.40}{0.66}=0.606` }, R`Liberals are 50% of the city but about 61% of voters, because they turned out at the highest rate.`] )
  ]},
  { t: 'Question 3 (9 marks)', qs: [
    W('a24_3i', '3(i)', 3, [R`$X\sim\mathrm{Geo}(p)$. Show that $E(X)=\frac1p$.`],
      [R`With $q=1-p$: $E(X)=\sum_{x=1}^\infty xq^{x-1}p=p(1+2q+3q^2+\dots)$. The bracket is the derivative of the geometric series $1+q+q^2+\dots=\frac{1}{1-q}$:`, { m: R`\sum_{x=1}^\infty xq^{x-1}=\frac{d}{dq}\left(\frac{1}{1-q}\right)=\frac{1}{(1-q)^2}=\frac1{p^2}\ \Longrightarrow\ E(X)=p\cdot\frac{1}{p^2}=\frac1p\quad\blacksquare` },
        R`Alternative without calculus: let $S=1+2q+3q^2+\dots$; then $qS=q+2q^2+\dots$ and $S-qS=1+q+q^2+\dots=\frac1{1-q}$, so $S=\frac1{(1-q)^2}$.`] ),
    W('a24_3iia', '3(ii)(a)', 1, [R`$f_X(x)=\frac{2}{81}(9-x)$ for $0\le x\le9$. Is it a valid pdf?`], [R`$f\ge0$ on $[0,9]$ ✓, and the area is a triangle: $\frac12\times9\times\frac{18}{81}=1$ ✓ (or $\int_0^9\frac2{81}(9-x)dx=\frac2{81}\left[9x-\frac{x^2}2\right]_0^9=\frac2{81}(40.5)=1$). **Valid.**`]),
    W('a24_3iib', '3(ii)(b)', 3, [R`Find the median.`],
      [R`The median $m$ splits the area in half: $F(m)=\frac12$.`, { m: R`F(m)=\int_0^m\frac{2}{81}(9-x)dx=\frac{2}{81}\left(9m-\frac{m^2}{2}\right)=\frac{18m-m^2}{81}=\frac12\ \Longrightarrow\ m^2-18m+40.5=0` },
        { m: R`m=\frac{18\pm\sqrt{324-162}}{2}=9\pm6.364` }, R`Only $m=2.636$ lies in $[0,9]$, so the **median is 2.64**. Sanity check: the pdf is highest near 0, so half the area is reached well before the midpoint 4.5.`] ),
    W('a24_3iic', '3(ii)(c)', 2, [R`Find the CDF $F_X(x)$.`], [{ m: R`F_X(x)=\begin{cases}0,&x<0\\ \frac{18x-x^2}{81},&0\le x\le9\\ 1,&x>9\end{cases}` }, R`Check $F(9)=\frac{162-81}{81}=1$ ✓.`])
  ]},
  { t: 'Question 4 (7 marks)', qs: [
    W('a24_4i', '4(i)', 3, [R`Assembly time has $\sigma=3.6$ min. 20 workers averaged 16.2 min. Construct a 90% CI for the mean.`],
      [R`$\sigma$ is known, so use $z$ (assume times are normal, since $n=20$ is small):`, { m: R`16.2\pm1.645\frac{3.6}{\sqrt{20}}=16.2\pm1.324\ \Longrightarrow\ (14.88,\ 17.52)\ \text{minutes}` }, R`We are 90% confident the true mean assembly time is between 14.9 and 17.5 minutes.`] ),
    W('a24_4iia', '4(ii)(a)', 1, [R`A company claims 55% of its pea seeds germinate; 135 of 220 germinated. Write down the hypotheses.`], [R`Testing whether the claim is justified, with no direction suggested: $H_0:p=0.55$, $H_1:p\ne0.55$ (two-tailed).`]),
    W('a24_4iib', '4(ii)(b)', 3, [R`Test at the 5% level whether the company's claim is justified.`],
      [R`$\hat p=\frac{135}{220}=0.6136$.`, { m: R`z=\frac{0.6136-0.55}{\sqrt{0.55(0.45)/220}}=\frac{0.0636}{0.03354}=1.90` }, R`Two-tailed 5% critical values $\pm1.96$: $1.90<1.96$, so **do not reject** $H_0$. There is not enough evidence at 5% to dispute the claim that 55% germinate. (It is close: p-value $=0.058$.)`] )
  ]}
]});

/* ===================== APRIL 2023 ===================== */
T.push({ id: 'f2304', group: 'final', title: 'Final exam, April 2023', sub: '2 hours · 4 questions · 40 marks', time: 120,
  intro: [R`Friday 28 April 2023. Several of these questions came back in 2025, so they are high-value practice.`],
  secs: [
  { t: 'Question 1 (8 marks)', note: [R`Masses of 100 youngsters: 70 38 54 47 68 51 34 45 65 82 67 22 73 56 74 35 85 52 41 38 62 57 75 53 44 60 68 59 50 28 38 40 64 45 77 52 53 47 56 72 51 80 54 61 69 52 35 79 68 57 32 51 33 42 73 26 84 40 56 74 55 45 67 61 58 49 37 60 76 52 61 34 55 82 36 78 50 48 62 60 53 65 74 41 62 45 21 76 35 59 65 88 35 48 63 70 46 55 43 36`], qs: [
    W('a23_1i', '1(i)', 5, [R`Construct a frequency distribution with seven classes.`],
      [R`Min 21, max 88, range 67. Seven classes of width 10 cover it: 20–29, …, 80–89. Tally each value:`,
        { tb: [[R`Mass`, R`$f$`, R`Cum. $f$`, R`Boundaries`], [R`20–29`, R`4`, R`4`, R`19.5–29.5`], [R`30–39`, R`14`, R`18`, R`29.5–39.5`], [R`40–49`, R`17`, R`35`, R`39.5–49.5`], [R`50–59`, R`25`, R`60`, R`49.5–59.5`], [R`60–69`, R`20`, R`80`, R`59.5–69.5`], [R`70–79`, R`14`, R`94`, R`69.5–79.5`], [R`80–89`, R`6`, R`100`, R`79.5–89.5`]], stack: true },
        R`Total 100 ✓. Tip: tally row by row with five-bar gates, then re-count one class to be safe; a single slip costs marks in (ii) as well.`] ),
    W('a23_1ii', '1(ii)', 3, [R`Estimate the median using the frequency distribution.`],
      [R`The median is the $\frac n2=50$th value. Cumulative frequencies: 35 up to 49.5 and 60 up to 59.5, so it is in the **50–59** class. Interpolate (assume values spread evenly inside the class):`, { m: R`\text{Median}=L+\frac{\frac n2-F}{f}\times w=49.5+\frac{50-35}{25}\times10=49.5+6=55.5` },
        R`$L$ = lower boundary of the median class, $F$ = cumulative frequency before it, $f$ = its frequency, $w$ = class width. (The exact median of the raw data is 55, so the estimate is good.)`] )
  ]},
  { t: 'Question 2 (10 marks)', qs: [
    W('a23_2ia', '2(i)(a)', 3, [R`$P(A$ or $B$ but not both$)=\frac5{12}$, $P(A)=\frac13$, $P(B)=\frac14$. Calculate $P(A\cap B)$.`], S.symdiff),
    W('a23_2ib', '2(i)(b)', 2, [R`Calculate $P(B|A^c)$.`], S.symdiffB),
    W('a23_2ii', '2(ii)', 5, [R`Machines A, B, C make 50%, 30%, 20% with 2%, 3%, 4% defective. Show the probability an item is defective is 0.027.`], S.machines)
  ]},
  { t: 'Question 3 (10 marks)', qs: [
    W('a23_3i', '3(i)', 2, [R`$X\sim\mathrm{Geo}(p)$, $P(X=2)=0.24$, $p<0.5$. Find $P(X=1)$.`], S.geo),
    W('a23_3iia', '3(ii)(a)', 2, [R`$f_X(x)=\frac x3$ on $[0,2]$, $-\frac23x+2$ on $[2,3]$. Show $f_X$ is a valid pdf.`], S.pdfPiece.concat(S.pdfValid)),
    W('a23_3iib', '3(ii)(b)', 4, [R`Find the cumulative distribution function.`], S.pdfCDF),
    W('a23_3iic', '3(ii)(c)', 2, [R`Find $P(1\le X\le2.5)$.`], S.pdfProb)
  ]},
  { t: 'Question 4 (12 marks)', qs: [
    W('a23_4ia', '4(i)(a)', 3, [R`Reading age $Y\sim N(\mu,\sigma^2)$; $n=20$, $\sum x=232.6$, $\sum x^2=2756.22$. Calculate unbiased estimates of $\mu$ and $\sigma^2$.`], S.reading),
    W('a23_4ib', '4(i)(b)', 3, [R`Given $\sigma^2=5$, find and interpret a 90% CI for $\mu$.`], S.readingCI.concat(S.readingInt)),
    W('a23_4ii', '4(ii)', 6, [R`26 of 1000 men and 12 of 1000 women were admitted for heart disease. Is there evidence of a higher rate among men? Use $\alpha=0.05$.`],
      [R`$p_1$ = rate for men, $p_2$ = rate for women. "Higher among men" gives a one-tailed test: $H_0:p_1=p_2$, $H_1:p_1>p_2$.`,
        R`Under $H_0$ the rates are equal, so pool the data to estimate the common rate: $\hat p=\frac{26+12}{2000}=0.019$.`, { m: R`z=\frac{\hat p_1-\hat p_2}{\sqrt{\hat p(1-\hat p)\left(\frac1{n_1}+\frac1{n_2}\right)}}=\frac{0.026-0.012}{\sqrt{0.019(0.981)(0.002)}}=\frac{0.014}{0.006106}=2.29` },
        R`Upper-tail 5% critical value 1.645. $2.29>1.645$: **reject $H_0$** (p-value 0.011). There is sufficient evidence at 5% that the admission rate for heart disease is higher among men.`,
        { n: R`Using the unpooled standard error $\sqrt{\frac{\hat p_1\hat q_1}{n_1}+\frac{\hat p_2\hat q_2}{n_2}}$ gives $z=2.30$ and the same conclusion; either is accepted if stated.`, k: 'tip', t: 'Pooled or not' }] )
  ]}
]});

/* ===================== SUMMER 2023 ===================== */
T.push({ id: 'f2307', group: 'final', title: 'Final exam, July 2023 (Summer School)', sub: '2 hours · 3 questions · 40 marks', time: 120,
  intro: [R`Supplemental/summer paper, Wednesday 12 July 2023.`],
  secs: [
  { t: 'Question 1 (17 marks)', qs: [
    W('s23_1i', '1(i)', 4, [R`Qualitative or quantitative? If quantitative, discrete or continuous? (a) distance a car travels in 30 minutes (b) socio-economic status of persons in Jamaica (c) grade level of students in a high school (d) number of times in one month a car alarm goes off.`],
      [{ l: [R`(a) **Quantitative, continuous**: distance is measured and can take any value in a range.`, R`(b) **Qualitative** (categorical, ordinal: low/middle/high).`, R`(c) **Qualitative** (ordinal categories: grade 7, 8, …). Some texts call grade level discrete quantitative; explain your choice: the numbers are labels for ordered groups.`, R`(d) **Quantitative, discrete**: a count (0, 1, 2, …).`] }, R`Rule of thumb: **counted** → discrete; **measured** → continuous; **a label or category** → qualitative.`] ),
    W('s23_1ii', '1(ii)', 4, [R`The Dean of FST samples 20 lecturers and averages their ages. Identify the population, sample, parameter and statistic.`],
      [{ l: [R`**Population:** all lecturers in FST at UWI.`, R`**Sample:** the 20 lecturers chosen.`, R`**Parameter:** the mean age of all FST lecturers ($\mu$), a fixed but unknown number.`, R`**Statistic:** the mean age of the 20 sampled lecturers ($\bar x$), computed from the sample and used to estimate $\mu$.`] }] ),
    W('s23_1iii', '1(iii)', 9, [R`Labour force by age group (thousands): 14–19: 30.6; 20–24: 99.9; 25–34: 172.9; 35–44: 102.8; 45–54: 60.5; 55–64: 34.3; 65 and over: 19.0. (a) Draw a histogram. (b) Find the mean and standard deviation. (c) Interpret.`],
      [R`**(a) Unequal widths, so plot frequency density** = frequency ÷ class width, from the class boundaries. Ages are "age last birthday", so 14–19 covers $[14,20)$, width 6, and so on. The open class "65 and over" must be closed: assume 65–74 (width 10).`,
        { tb: [[R`Age`, R`Width`, R`$f$`, R`Density $f/w$`, R`Midpoint $x$`], [R`14–19`, R`6`, R`30.6`, R`5.10`, R`17`], [R`20–24`, R`5`, R`99.9`, R`19.98`, R`22.5`], [R`25–34`, R`10`, R`172.9`, R`17.29`, R`30`], [R`35–44`, R`10`, R`102.8`, R`10.28`, R`40`], [R`45–54`, R`10`, R`60.5`, R`6.05`, R`50`], [R`55–64`, R`10`, R`34.3`, R`3.43`, R`60`], [R`65–74`, R`10`, R`19.0`, R`1.90`, R`70`]], stack: true },
        { plot: { x: [10, 80], y: [0, 22], step: 10, series: [{ bars: [[14, 20, 5.1], [20, 25, 19.98], [25, 35, 17.29], [35, 45, 10.28], [45, 55, 6.05], [55, 65, 3.43], [65, 75, 1.9]] }], title: R`Histogram (frequency density): the area of each bar is the class frequency` } },
        R`**(b)** With $\sum f=520$, $\sum fx=18{,}480$ (using midpoints 17, 22.5, 30, 40, 50, 60, 70) and $\sum fx^2$:`, { m: R`\bar x=\frac{\sum fx}{\sum f}\approx35.5\ \text{years},\qquad s=\sqrt{\frac{1}{\sum f-1}\left(\sum fx^2-\frac{(\sum fx)^2}{\sum f}\right)}\approx13.2\ \text{years}` },
        R`(Using midpoints 16.5, 22, 29.5, … from inclusive class limits gives 35.06 and 13.26; either is fine if you state your midpoints.)`,
        R`**(c)** The labour force is concentrated in the 20–34 age range (highest density) and thins out steadily with age: a **right (positively) skewed** distribution. The average worker is about 35, with most within about 13 years of that.`] )
  ]},
  { t: 'Question 2 (12 marks)', qs: [
    W('s23_2ia', '2(i)(a)', 2, [R`1000 articles: 31 type A, 37 type B, 42 type C, 11 both A and B, 13 both B and C, 10 both A and C, 6 all three. Draw a Venn diagram.`],
      [R`**Fill a three-set Venn diagram from the centre outwards:**`, { ol: [R`Centre: $A\cap B\cap C=6$.`, R`Pairs only: $A\cap B$ only $=11-6=5$; $B\cap C$ only $=13-6=7$; $A\cap C$ only $=10-6=4$.`, R`Singles only: A only $=31-5-4-6=16$; B only $=37-5-7-6=19$; C only $=42-4-7-6=25$.`, R`Outside: $1000-(16+19+25+5+7+4+6)=1000-82=918$.`] }, { sim: 'venn', label: 'Check the regions in the Venn simulator' }] ),
    W('s23_2ib', '2(i)(b)', 2, [R`Find the probability that an article had no more than one defect.`], [R`"No more than one" = none or exactly one: $918+(16+19+25)=978$.`, { m: R`P=\frac{978}{1000}=0.978` }]),
    W('s23_2ic', '2(i)(c)', 2, [R`An article had only one defect. Find the probability it was type B.`], [R`Restrict to the 60 articles with exactly one defect; 19 of them are B only:`, { m: R`P(B\ \text{only}\mid\text{exactly one})=\frac{19}{60}=0.317` }]),
    W('s23_2ii', '2(ii)', 6, [R`$P(A)=\frac5{12}$, $P(A|B')=\frac7{12}$, $P(A\cap B)=\frac18$. Find (a) $P(B)$ (b) $P(A|B)$ (c) $P(A'|B')$ (d) $P(A\cup B)$.`],
      [R`**(a)** Split $A$ into the part inside $B$ and the part outside: $P(A\cap B')=P(A)-P(A\cap B)=\frac5{12}-\frac18=\frac{7}{24}$. Also $P(A\cap B')=P(A|B')P(B')=\frac7{12}P(B')$, so`, { m: R`\frac{7}{12}P(B')=\frac{7}{24}\ \Longrightarrow\ P(B')=\frac12,\quad P(B)=\frac12` },
        R`**(b)** $P(A|B)=\frac{P(A\cap B)}{P(B)}=\frac{1/8}{1/2}=\frac14$.`, R`**(c)** $P(A'|B')=1-P(A|B')=1-\frac7{12}=\frac{5}{12}$.`, R`**(d)** $P(A\cup B)=\frac5{12}+\frac12-\frac18=\frac{10+12-3}{24}=\frac{19}{24}$.`] )
  ]},
  { t: 'Question 3 (11 marks)', qs: [
    W('s23_3i', '3(i)', 4, [R`$P(X=x)=a(3-x)$ for $x=0,1,2$; $b$ for $x=3$. Given $E(X)=1.6$, find $a$ and $b$.`],
      [R`Tabulate: $P(0)=3a$, $P(1)=2a$, $P(2)=a$, $P(3)=b$. Two facts give two equations:`, { m: R`\text{Sum}=1:\ 6a+b=1\qquad E(X)=0(3a)+1(2a)+2(a)+3b=4a+3b=1.6` }, R`From the first, $b=1-6a$; substitute: $4a+3-18a=1.6\Rightarrow14a=1.4\Rightarrow a=0.1$, $b=0.4$.`, R`**Check:** probabilities 0.3, 0.2, 0.1, 0.4 add to 1 and give $E(X)=0.2+0.2+1.2=1.6$ ✓.`] ),
    W('s23_3iia', '3(ii)(a)', 4, [R`11 staff: mean wealth 354,818, $s=69{,}241$ (dollars), population normal. Test at 5% $H_0:\mu=300{,}000$ against $H_1:\mu>300{,}000$.`],
      [R`$\sigma$ is unknown and $n=11$ is small, so use a **t-test** with $n-1=10$ degrees of freedom (the sample comes from a normal population).`, { m: R`t=\frac{\bar x-\mu_0}{s/\sqrt n}=\frac{354818-300000}{69241/\sqrt{11}}=\frac{54818}{20877}=2.626` },
        R`One-tailed 5% critical value $t_{0.05,10}=1.812$. $2.626>1.812$: **reject $H_0$**. There is evidence at 5% that the mean wealth exceeds 300,000 dollars.`, { n: R`The lecture notes use $z$ for large samples ($n\ge30$). For a small sample with unknown $\sigma$, use $t_{n-1}$. A t-table is on the formula sheet tab of this kit.`, k: 'tip', t: 'z or t?' }] ),
    W('s23_3iib', '3(ii)(b)', 3, [R`Provide a two-sided 95% confidence interval for the population mean.`],
      [{ m: R`\bar x\pm t_{0.025,10}\frac{s}{\sqrt n}=354818\pm2.228(20877)=354818\pm46517` }, { m: R`(308{,}301,\ 401{,}335)\ \text{dollars}` }, R`Consistent with (a): 300,000 lies below the whole interval.`] )
  ]}
]});

/* ===================== APRIL 2022 ===================== */
T.push({ id: 'f2204', group: 'final', title: 'Final exam, April 2022', sub: '2 hours · 3 questions · 40 marks', time: 120,
  intro: [R`Friday 29 April 2022. Tables 4 and 5 attached.`],
  secs: [
  { t: 'Question 1 (11 marks)', note: [R`Old Faithful: 170 intervals between eruptions (minutes): 40–49: 9; 50–59: 34; 60–69: 19; 70–79: 53; 80–89: 46; 90–99: 8; 100–109: 1.`], qs: [
    W('a22_1i', '1(i)', 5, [R`Construct a cumulative frequency table and draw an ogive.`],
      [{ tb: [[R`Upper boundary`, R`39.5`, R`49.5`, R`59.5`, R`69.5`, R`79.5`, R`89.5`, R`99.5`, R`109.5`], [R`Cum. freq.`, R`0`, R`9`, R`43`, R`62`, R`115`, R`161`, R`169`, R`170`]] },
        R`An **ogive** plots cumulative frequency against the **upper class boundary** (not the midpoint), starting at 0 on the lower boundary of the first class, joined by a smooth curve or straight lines.`,
        { plot: { x: [35, 115], y: [0, 180], step: 10, series: [{ f: x => { const xs = [39.5, 49.5, 59.5, 69.5, 79.5, 89.5, 99.5, 109.5], ys = [0, 9, 43, 62, 115, 161, 169, 170]; if (x < 39.5) return NaN; if (x >= 109.5) return 170; let i = 0; while (x > xs[i + 1]) i++; return ys[i] + (ys[i + 1] - ys[i]) * (x - xs[i]) / 10; } }, { pts: [[59.4, 42.5], [73.8, 85], [82.2, 127.5]] }], labels: [[60.5, 30, 'Q1 ≈ 59.4'], [74.8, 78, 'median ≈ 73.8'], [83, 120, 'Q3 ≈ 82.2']], title: R`Ogive with the quartiles read off at 42.5, 85 and 127.5` } }] ),
    W('a22_1iia', '1(ii)(a)', 3, [R`From the ogive, estimate the median and the lower and upper quartiles.`],
      [R`Read across at $\frac n4=42.5$, $\frac n2=85$ and $\frac{3n}4=127.5$. With straight-line interpolation:`, { m: R`Q_1=49.5+\frac{42.5-9}{34}(10)=59.4,\quad\text{Median}=69.5+\frac{85-62}{53}(10)=73.8,\quad Q_3=79.5+\frac{127.5-115}{46}(10)=82.2` }, R`Readings from a hand-drawn curve within about ±1 minute earn the marks.`] ),
    W('a22_1iib', '1(ii)(b)', 1, [R`Find the inter-quartile range.`], [{ m: R`IQR=82.2-59.4\approx22.9\ \text{minutes}` }]),
    W('a22_1iii', '1(iii)', 2, [R`Comment briefly on the waiting times.`], [R`Half of all waits are between about 59 and 82 minutes, with a typical (median) wait of about 74 minutes. The table shows two peaks (50–59 and 70–89), so the distribution is **bimodal**: eruptions tend to follow either a short or a long wait. Waits over 100 minutes are rare.`])
  ]},
  { t: 'Question 2 (15 marks)', qs: [
    W('a22_2i', '2(i)', 3, [R`$P(X=x)=a(3-x)$ for $x=0,1,2$; $b$ for $x=3$; $E(X)=1.6$. Find $a$ and $b$.`], [R`Same as Summer 2023 Q3(i): $6a+b=1$ and $4a+3b=1.6$ give $a=0.1$, $b=0.4$.`]),
    W('a22_2iia', '2(ii)(a)', 1, [R`A coin shows heads with probability $p$; $X$ = number of heads in $n$ independent tosses. State the distribution of $X$.`], [R`$X\sim\mathrm{Bin}(n,p)$: a fixed number of independent trials, each a success (head) or failure, with constant probability $p$.`]),
    W('a22_2iib', '2(ii)(b)', 2, [R`Under what conditions can $X$ be approximated by a normal distribution?`], [R`When $n$ is large and $p$ is not too close to 0 or 1; the notes' rule is $np>5$ and $n(1-p)>5$. Then $X\approx N(np,\ np(1-p))$, with a **continuity correction** because a continuous curve is approximating whole-number counts.`]),
    W('a22_2iic', '2(ii)(c)', 9, [R`A student uses the normal distribution to find $P(X\le3)$ when $n=20$, $p=0.2$. (i) Using the approximation, calculate the student's answer. (ii) Calculate the exact answer. (iii) Comment.`],
      [R`**(i)** $\mu=np=4$, $\sigma^2=np(1-p)=3.2$, $\sigma=1.789$. "$X\le3$" for whole numbers means up to 3.5 on the continuous scale:`, { m: R`P(X\le3)\approx P\left(Z<\frac{3.5-4}{1.789}\right)=\Phi(-0.28)=1-0.6103=0.390` },
        R`**(ii)** Exact binomial: $P(X\le3)=\sum_{x=0}^3\binom{20}{x}0.2^x0.8^{20-x}=0.0115+0.0576+0.1369+0.2054=0.411$.`,
        R`**(iii)** The approximation (0.390) is about 0.02 too low. The rule fails: $np=4<5$, and with $p=0.2$ the binomial is skewed, so a symmetric normal curve fits it poorly. With larger $n$ the approximation would improve.`, { sim: 'approx', label: 'Compare the bars and the curve in the simulator' }] )
  ]},
  { t: 'Question 3 (14 marks)', qs: [
    W('a22_3ia', '3(i)(a)', 6, [R`Chicken masses $N(\mu,\sigma^2)$; 100 chickens: $\sum x=189.1$, $\sum x^2=401.74$. Find unbiased estimates of $\mu$ and $\sigma^2$.`],
      [{ m: R`\bar x=\frac{189.1}{100}=1.891\ \text{kg},\qquad s^2=\frac{1}{99}\left(401.74-\frac{189.1^2}{100}\right)=\frac{401.74-357.588}{99}=0.446` }] ),
    W('a22_3ib', '3(i)(b)', 3, [R`Find a 90% confidence interval for $\mu$.`], [R`Large sample ($n=100$), so $s$ replaces $\sigma$ and $z$ is fine:`, { m: R`1.891\pm1.645\sqrt{\frac{0.446}{100}}=1.891\pm0.110\ \Longrightarrow\ (1.781,\ 2.001)\ \text{kg}` }]),
    W('a22_3ii', '3(ii)', 5, [R`Given $\sigma=0.71$, test at 1%: $H_0:\mu=1.75$ against $H_1:\mu>1.75$.`],
      [{ m: R`z=\frac{1.891-1.75}{0.71/\sqrt{100}}=\frac{0.141}{0.071}=1.99` }, R`Upper-tail 1% critical value 2.326. $1.99<2.326$: **do not reject $H_0$**. At the 1% level there is not enough evidence that the mean mass exceeds 1.75 kg. (At 5% we would reject; the p-value is 0.024.)`] )
  ]}
]});

/* ===================== SUMMER 2022 ===================== */
T.push({ id: 'f2207', group: 'final', title: 'Final exam, Summer 2022', sub: '2 hours · 3 questions · 40 marks · official solutions exist', time: 120,
  intro: [R`Summer-school final. The course folder includes the lecturer's handwritten solutions; the answers below agree with them (they use a t-test for 3(ii) and $z_{0.04}=1.75$ for the 92% interval).`],
  secs: [
  { t: 'Question 1 (16 marks)', note: [R`Scores (out of 60) of 20 STAT1001 students: 25 35 28 17 23 19 20 11 43 4 24 27 20 33 35 16 28 22 36 23`], qs: [
    W('s22_1i', '1(i)', 3, [R`Explain the distinction between continuous and discrete data, referring to these data.`], [R`**Discrete** data take separate, countable values (often whole numbers): e.g. a number of correct answers. **Continuous** data can take any value in an interval: e.g. time or mass. These scores are recorded to the nearest integer, so as recorded they are **discrete**; if the mark could in principle be any value (e.g. averaged or weighted marks) the underlying variable would be continuous, and rounding made it look discrete.`]),
    W('s22_1iia', '1(ii)(a)', 3, [R`Calculate the mean and median.`], [R`Sorted: 4 11 16 17 19 20 20 22 23 23 | 24 25 27 28 28 33 35 35 36 43. $\sum x=489$.`, { m: R`\bar x=\frac{489}{20}=24.45,\qquad\text{median}=\frac{10\text{th}+11\text{th}}{2}=\frac{23+24}{2}=23.5` }]),
    W('s22_1iib', '1(ii)(b)–(c)', 4, [R`Find the lower and upper quartiles and the inter-quartile range.`],
      [R`Median of each half: lower half 4 … 23 has median $\frac{19+20}2=19.5$; upper half 24 … 43 has median $\frac{28+33}{2}=30.5$.`, { m: R`Q_1=19.5,\quad Q_3=30.5,\quad IQR=11` }, R`(The $(n+1)$-position method gives $Q_1=19.25$ and $Q_3=31.75$, IQR 12.5. Different textbooks interpolate differently; show your method.)`] ),
    W('s22_1iii', '1(iii)', 4, [R`Draw a boxplot and comment on the shape.`],
      [R`Fences: $19.5-16.5=3$ and $30.5+16.5=47$, so no outliers (4 and 43 are inside).`, { plot: { x: [0, 50], y: [0, 1], step: 5, h: 140, series: [{ box: [4, 19.5, 23.5, 30.5, 43], yc: 0.5, hh: 0.22 }], title: R`Boxplot of exam scores` } }, R`The median is a little left of the box centre and the right whisker (12.5) is shorter than the left (15.5), so the shape is roughly **symmetric**, perhaps slightly skewed; the mean (24.45) and median (23.5) are close.`] ),
    W('s22_1iv', '1(iv)', 2, [R`Would a score of 54 be unusual? Justify.`], [R`Yes. 54 is far above the upper fence of 47 ($Q_3+1.5\,IQR$), so it would be an outlier. Also $s=9.21$ and $\frac{54-24.45}{9.21}=3.2$ standard deviations above the mean: very unusual.`])
  ]},
  { t: 'Question 2 (17 marks)', qs: [
    W('s22_2i', '2(i)', 6, [R`$P(A)=\frac5{12}$, $P(A\cap B)=\frac16$, $P(A\cup B)=q$. Find, in terms of $q$: (a) $P(B)$ (b) $P(A|B^c)$. (c) Given $A$ and $B$ are independent, find $q$.`],
      [R`**(a)** $P(B)=P(A\cup B)-P(A)+P(A\cap B)=q-\frac5{12}+\frac16=q-\frac14$.`, R`**(b)** $P(A\cap B^c)=\frac5{12}-\frac16=\frac14$ and $P(B^c)=1-(q-\frac14)=\frac54-q$, so $P(A|B^c)=\dfrac{1/4}{5/4-q}=\dfrac{1}{5-4q}$.`,
        R`**(c)** Independence: $P(A\cap B)=P(A)P(B)\Rightarrow\frac16=\frac5{12}\left(q-\frac14\right)\Rightarrow q-\frac14=\frac25\Rightarrow q=0.65$.`] ),
    W('s22_2ii', '2(ii)', 11, [R`$f(x)=kx$ for $0\le x\le1$, $k(2-x)$ for $1\le x\le2$. Find (a) $k$ (b) $E(X)$ (c) $\mathrm{Var}(X)$ (d) $P(0.75\le X\le1.5)$.`],
      [R`**(a)** Triangle of base 2 and height $k$: area $k=1$, so $k=1$.`, R`**(b)** The pdf is symmetric about 1, so $E(X)=1$. By integration: $\int_0^1x^2dx+\int_1^2x(2-x)dx=\frac13+\frac23=1$.`,
        R`**(c)** $E(X^2)=\int_0^1x^3dx+\int_1^2x^2(2-x)dx=\frac14+\left[\frac{2x^3}3-\frac{x^4}4\right]_1^2=\frac14+\left(\frac{16}3-4\right)-\left(\frac23-\frac14\right)=\frac76$, so $\mathrm{Var}(X)=\frac76-1=\frac16$.`,
        R`**(d)** $\int_{0.75}^1x\,dx+\int_1^{1.5}(2-x)dx=\frac{1-0.5625}{2}+\left[2x-\frac{x^2}2\right]_1^{1.5}=0.21875+(1.875-1.5)=0.59375$.`, { plot: { x: [-0.2, 2.2], y: [0, 1.2], series: [{ area: [0.75, 1.5], af: x => x <= 1 ? x : 2 - x }, { f: x => x < 0 || x > 2 ? 0 : x <= 1 ? x : 2 - x }], title: R`The shaded area is $P(0.75\le X\le1.5)=0.594$` } }] )
  ]},
  { t: 'Question 3 (7 marks)', qs: [
    W('s22_3i', '3(i)', 3, [R`An insurer says 75% of small claims are settled within a month. In 200 claims, 146 were. Obtain and interpret a 92% CI for the true percentage.`],
      [R`$\hat p=\frac{146}{200}=0.73$. 92% leaves 4% in each tail: $z_{0.04}=1.75$ (Table 5 or 4: $\Phi(1.75)=0.96$).`, { m: R`0.73\pm1.75\sqrt{\frac{0.73(0.27)}{200}}=0.73\pm1.75(0.03139)=0.73\pm0.0549\ \Longrightarrow\ (0.675,\ 0.785)` },
        R`We are 92% confident that between 67.5% and 78.5% of all small claims are settled within one month. The advertised 75% lies inside the interval, so the sample does not contradict it.`] ),
    W('s22_3ii', '3(ii)', 4, [R`$\bar x=112.41$, $s=51.62$ (dollars). Test whether the mean claim is less than 200 at $\alpha=0.05$.`],
      [R`$H_0:\mu=200$, $H_1:\mu<200$.`, { m: R`t=\frac{112.41-200}{51.62/\sqrt{200}}=\frac{-87.59}{3.650}=-24.0` }, R`Critical value $-1.653$ ($t_{0.05,199}$; $z$ gives $-1.645$). $-24<-1.653$: **reject $H_0$**. The mean claim amount is clearly less than 200 dollars (it is a "small claims" sample after all).`] )
  ]}
]});
})();
