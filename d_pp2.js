(() => { const R = String.raw; const T = window.TESTS, S = window.SOLS;
const W = (id, n, m, q, sol, out) => ({ id, n, type: 'w', m, q, sol, out: !!out });
const grpTable = (rows) => ({ tb: [[R`Class`, R`Midpoint $x$`, R`$f$`, R`$fx$`, R`$fx^2$`]].concat(rows), stack: true });

/* ===================== MATH2240 2018 ===================== */
T.push({ id: 'f2018', group: 'final', title: 'MATH2240 final, May 2018', sub: 'Predecessor course · 4 questions', time: 120,
  intro: [R`MATH2240 (Statistics) was the course ENGM2280 replaced; its finals cover the same chapters and are excellent practice.`],
  secs: [
  { t: 'Question 1', qs: [
    W('m18_1i', '1(i)', 5, [R`$P(A)=\frac14$, $P(B)=\frac13$, $P(A\cup B)=\frac12$. Find (a) $P(A\cap B)$ (b) $P(A^c|B)$ (c) $P(A|B^c)$.`],
      [R`**(a)** $P(A\cap B)=\frac14+\frac13-\frac12=\frac{1}{12}$.`, R`**(b)** $P(A^c\cap B)=P(B)-P(A\cap B)=\frac13-\frac1{12}=\frac14$, so $P(A^c|B)=\frac{1/4}{1/3}=\frac34$.`, R`**(c)** $P(A\cap B^c)=\frac14-\frac1{12}=\frac16$ and $P(B^c)=\frac23$, so $P(A|B^c)=\frac{1/6}{2/3}=\frac14$.`, R`Since $P(A|B^c)=P(A)$, $A$ and $B$ are independent (check: $\frac14\cdot\frac13=\frac1{12}$ ✓).`]),
    W('m18_1ii', '1(ii)', 10, [R`$P(Y=y)=ky^2$ for $y=1,2,3$; $k(7-y)^2$ for $y=4,5,6$. Find (a) $k$ (b) $E(Y)$ (c) $E\left(\frac{1}{4Y-2}\right)$.`],
      [R`**(a)** Probabilities: $k, 4k, 9k, 9k, 4k, k$ (for $y=1$ to 6). Sum $28k=1$, so $k=\frac1{28}$.`, R`**(b)** The distribution is symmetric about 3.5, so $E(Y)=3.5$. Check: $\frac{1+8+27+36+20+6}{28}=\frac{98}{28}=3.5$ ✓.`,
        R`**(c)** $E(g(Y))=\sum g(y)P(Y=y)$ — apply $g$ to each value, keep the probabilities:`, { m: R`E\left(\tfrac{1}{4Y-2}\right)=\frac{1}{28}\left(\frac{1}{2}+\frac{4}{6}+\frac{9}{10}+\frac{9}{14}+\frac{4}{18}+\frac{1}{22}\right)=\frac{2.9772}{28}=0.106` },
        { n: R`$E\left(\frac1{4Y-2}\right)\ne\frac{1}{4E(Y)-2}=\frac1{12}=0.083$. Expectation passes through linear functions only.`, k: 'warn', t: 'Trap' }]),
    W('m18_1iii', '1(iii)', 5, [R`15% of ducks are infected; 7 ducks are selected; $X$ = number infected. (a) State the distribution of $X$. (b) Find $P(X\ge2)$.`],
      [R`**(a)** $X\sim\mathrm{Bin}(7,0.15)$ (fixed $n=7$, independent ducks, constant $p=0.15$).`, { m: R`P(X\ge2)=1-P(0)-P(1)=1-0.85^7-7(0.15)(0.85^6)=1-0.3206-0.3960=0.2834` }, R`"At least" questions: use the complement.`])
  ]},
  { t: 'Question 2', qs: [
    W('m18_2i', '2(i)', 10, [R`Vegetables eaten per week $V$ kg: $f_V(v)=\frac{4v^3(5-v)}{625}$ for $0\le v\le5$. Find (a) $F_V(v)$ (b) $P(2\le V\le4)$ (c) $\mathrm{Var}(V)$.`],
      [R`**(a)** $F(v)=\int_0^v\frac{4t^3(5-t)}{625}dt=\frac{1}{625}\left[5t^4-\frac{4t^5}{5}\right]_0^v=\frac{25v^4-4v^5}{3125}$ for $0\le v\le5$ (0 below, 1 above; $F(5)=\frac{15625-12500}{3125}=1$ ✓).`,
        R`**(b)** $F(4)-F(2)=\frac{6400-4096}{3125}-\frac{400-128}{3125}=0.73728-0.08704=0.650$.`,
        R`**(c)** $E(V)=\frac{4}{625}\int_0^5(5v^4-v^5)dv=\frac4{625}\left[v^5-\frac{v^6}{6}\right]_0^5=\frac4{625}\cdot\frac{3125}{6}=\frac{10}3$; $E(V^2)=\frac{4}{625}\int_0^5(5v^5-v^6)dv=\frac{4}{625}\left[\frac{5v^6}{6}-\frac{v^7}{7}\right]_0^5=\frac{250}{21}$.`, { m: R`\mathrm{Var}(V)=\frac{250}{21}-\frac{100}{9}=0.794` }]),
    W('m18_2ii', '2(ii)', 10, [R`$F_T(t)=0$ for $t<0$; $1-k(15-t)^2$ for $0\le t<15$; 1 for $t\ge15$. Find (a) $k$ (b) $f_T(t)$ and sketch (c) $P(5\le T\le10)$ (d) the median.`],
      [R`**(a)** A CDF of a continuous variable is continuous, so $F(0)=0$: $1-225k=0\Rightarrow k=\frac1{225}$.`, R`**(b)** $f(t)=F'(t)=\frac{2(15-t)}{225}$ for $0\le t\le15$, 0 otherwise: a straight line falling from $\frac2{15}$ to 0.`,
        R`**(c)** $F(10)-F(5)=\left(1-\frac{25}{225}\right)-\left(1-\frac{100}{225}\right)=\frac{75}{225}=\frac13$.`, R`**(d)** $1-\frac{(15-m)^2}{225}=\frac12\Rightarrow(15-m)^2=112.5\Rightarrow m=15-10.61=4.39$ hours.`])
  ]},
  { t: 'Question 3', qs: [
    W('m18_3', '3(a)–(b)', 10, [R`Lemon-grass teabag mass $\sim N(4.1,0.12^2)$; turmeric $\sim N(5.2,0.15^2)$. (a) P(five lemon-grass bags total more than 20.8 g). (b) P(five lemon-grass bags weigh more than four turmeric bags).`],
      [R`For independent normals: **sums are normal**, means add, variances add (never the standard deviations).`, R`**(a)** $L_1+\dots+L_5\sim N(20.5,\ 5\times0.0144=0.072)$: $P(>20.8)=1-\Phi\left(\frac{0.3}{0.2683}\right)=1-\Phi(1.118)=0.132$.`,
        R`**(b)** $D=(L_1+\dots+L_5)-(T_1+\dots+T_4)$: mean $20.5-20.8=-0.3$; variance $5(0.0144)+4(0.0225)=0.162$ (subtracting still **adds** variances).`, { m: R`P(D>0)=1-\Phi\left(\frac{0.3}{\sqrt{0.162}}\right)=1-\Phi(0.745)=0.228` },
        { n: R`Five bags $L_1+\dots+L_5$ has variance $5\sigma^2$; one bag times five, $5L$, has variance $25\sigma^2$. They are different random variables.`, k: 'warn', t: 'Trap' }])
  ]},
  { t: 'Question 4', qs: [
    W('m18_4i', '4(i)', 4, [R`Ten packets (g): 374.6 377.4 376.1 379.2 371.2 375 372.4 378.6 377.1 371.5. Find unbiased estimates of the population mean and variance.`], [R`$\sum x=3753.1$, $\sum x^2=1{,}408{,}650.59$.`, { m: R`\bar x=375.31\ \text{g},\qquad s^2=\frac{1}{9}\left(\sum x^2-\frac{3753.1^2}{10}\right)=8.29\ \text{g}^2` }, R`Tip: subtract 375 from every value first ($-0.4, 2.4, \dots$); the variance is unchanged and the arithmetic is far easier.`]),
    W('m18_4ii', '4(ii)', 6, [R`Branch A: $n=60$, $\sum x=6060$, $\sum x^2=626{,}220$. Branch B: $n=50$, $\sum y=4750$, $\sum y^2=464{,}500$. Test at 2% whether mean expenses are the same.`],
      [R`$\bar x=101$, $s_x^2=\frac{1}{59}\left(626220-\frac{6060^2}{60}\right)=240$; $\bar y=95$, $s_y^2=\frac{1}{49}\left(464500-\frac{4750^2}{50}\right)=270.4$.`, R`$H_0:\mu_A=\mu_B$, $H_1:\mu_A\ne\mu_B$. Large samples, so`, { m: R`z=\frac{101-95}{\sqrt{\frac{240}{60}+\frac{270.4}{50}}}=\frac{6}{3.067}=1.956` }, R`2% two-tailed: critical values $\pm2.326$. $1.956<2.326$: **do not reject $H_0$**. No significant difference in mean expenses at 2%.`])
  ]}
]});

/* ===================== MATH2240 2016 ===================== */
T.push({ id: 'f2016', group: 'final', title: 'MATH2240 final, April 2016', sub: 'Predecessor course · 4 questions', time: 120,
  intro: [R`MATH2240 final, 29 April 2016.`],
  secs: [
  { t: 'Question 1', qs: [
    W('m16_1i', '1(i)', 11, [R`Times of 80 meetings: $0<t\le15$: 4; $15<t\le30$: 7; $30<t\le60$: 24; $60<t\le90$: 38; $90<t\le120$: 7. (a) Draw a histogram (unequal classes). (b) Estimate the mean and standard deviation.`],
      [R`**(a)** With unequal widths the bar **area** must represent frequency, so the height is the **frequency density** $=f/w$: 4/15 = 0.27, 7/15 = 0.47, 24/30 = 0.80, 38/30 = 1.27, 7/30 = 0.23.`, { plot: { x: [0, 125], y: [0, 1.4], step: 15, series: [{ bars: [[0, 15, 4 / 15], [15, 30, 7 / 15], [30, 60, 0.8], [60, 90, 38 / 30], [90, 120, 7 / 30]] }], title: R`Histogram with frequency density on the vertical axis` } },
        R`**(b)** Midpoints 7.5, 22.5, 45, 75, 105: $\sum fx=4852.5$, $\sum fx^2=343{,}293.75$.`, { m: R`\bar x=\frac{4852.5}{80}=60.7\ \text{min},\quad s=\sqrt{\frac{1}{79}\left(343293.75-\frac{4852.5^2}{80}\right)}=24.9\ \text{min}` }]),
    W('m16_1ii', '1(ii)', 9, [R`$X$, $Y$ independent: $P(X\cap Y)=0.15$, $P(X)=a$, $P(Y)=a+0.2$. Find (a) $a$ (b) $P(X\cup Y)$ (c) $P(X^c\cap Y)$ (d) $P(X^c|Y^c)$.`],
      [R`**(a)** $a(a+0.2)=0.15\Rightarrow a^2+0.2a-0.15=0\Rightarrow(a+0.5)(a-0.3)=0\Rightarrow a=0.3$ (a probability cannot be negative).`, R`**(b)** $0.3+0.5-0.15=0.65$. **(c)** $P(Y)-P(X\cap Y)=0.5-0.15=0.35$. **(d)** Independence carries over to complements, so $P(X^c|Y^c)=P(X^c)=0.7$.`])
  ]},
  { t: 'Question 2', qs: [
    W('m16_2i', '2(i)', 8, [R`$x$: 1, 2, 3, 4 with $P$: $k$, $2k$, $3k$, $4k$. Find (a) $k$ (b) $E(X)$ (c) $\mathrm{Var}(2-5X)$.`], [R`**(a)** $10k=1$, $k=0.1$. **(b)** $E(X)=0.1+0.4+0.9+1.6=3$. **(c)** $E(X^2)=0.1+0.8+2.7+6.4=10$, $\mathrm{Var}(X)=1$, so $\mathrm{Var}(2-5X)=(-5)^2(1)=25$.`]),
    W('m16_2ii', '2(ii)', 6, [R`Patients arrive at random at 6 per hour. (a) P(exactly 5 in an hour). (b) A patient arrives at 10:15 pm; P(at least one more before 10:35 pm).`],
      [R`**(a)** $X\sim\mathrm{Po}(6)$: $P(X=5)=e^{-6}\frac{6^5}{5!}=0.161$.`, R`**(b)** 20 minutes is $\frac13$ hour, so the count is $\mathrm{Po}(2)$. Random (Poisson) arrivals have no memory, so the arrival at 10:15 does not matter: $P(\ge1)=1-e^{-2}=0.865$.`])
  ]},
  { t: 'Question 3', qs: [
    W('m16_3i', '3(i)', 8, [R`$f_X(x)=4(x-x^3)$, $0\le x\le1$ (the paper's typesetting dropped the brackets; $4x-x^3$ would not integrate to 1). (a) Find the mode. (b) Find $\mathrm{Var}(X)$.`],
      [R`**(a)** $f'(x)=4(1-3x^2)=0\Rightarrow x=\frac1{\sqrt3}=0.577$; $f''=-24x<0$, a maximum. Mode $=0.577$.`, R`**(b)** $E(X)=4\int_0^1(x^2-x^4)dx=4\left(\frac13-\frac15\right)=\frac{8}{15}$; $E(X^2)=4\left(\frac14-\frac16\right)=\frac13$; $\mathrm{Var}(X)=\frac13-\frac{64}{225}=\frac{11}{225}=0.0489$.`]),
    W('m16_3ii', '3(ii)', 6, [R`3 sugar packets $\sim N(500,20^2)$, 5 coffee packets $\sim N(200,12^2)$, and a purse of 350 g. Find P(total < 2900 g).`],
      [R`Total $=S_1+S_2+S_3+C_1+\dots+C_5+350$. Mean $1500+1000+350=2850$; variance $3(400)+5(144)=1920$ (the purse is a constant: no variance).`, { m: R`P(T<2900)=\Phi\left(\frac{50}{\sqrt{1920}}\right)=\Phi(1.141)=0.873` }])
  ]},
  { t: 'Question 4', qs: [
    W('m16_4i', '4(i)', 4, [R`457 of 1000 electors said "Yes". Find a 95% CI for $p$.`], [{ m: R`0.457\pm1.96\sqrt{\frac{0.457(0.543)}{1000}}=0.457\pm0.0309\ \Longrightarrow\ (0.426,\ 0.488)` }]),
    W('m16_4ii', '4(ii)', 2, [R`Twenty such polls each give a 95% CI. How many are expected to contain $p$?`], [R`Each interval contains $p$ with probability 0.95, so $20\times0.95=19$.`, { sim: 'ci', label: 'Watch 20 intervals in the CI simulator' }]),
    W('m16_4iii', '4(iii)', 6, [R`The party leader believes $p=0.5$. Test at 10% whether he is overestimating his support.`], [R`$H_0:p=0.5$, $H_1:p<0.5$.`, { m: R`z=\frac{0.457-0.5}{\sqrt{0.25/1000}}=\frac{-0.043}{0.01581}=-2.72` }, R`Lower-tail 10% critical value $-1.282$. $-2.72<-1.282$: **reject $H_0$**. He is overestimating his support. (Consistent with (i): 0.5 is outside the interval.)`])
  ]}
]});

/* ===================== MATH2240 2015 ===================== */
T.push({ id: 'f2015', group: 'final', title: 'MATH2240 final, May 2015', sub: 'Predecessor course · 5 questions', time: 120,
  intro: [R`MATH2240 final, 1 May 2015.`],
  secs: [
  { t: 'Question 1', qs: [
    W('m15_1i', '1(i)', 15, [R`Ages at last birthday of 80 patients: under 15: 13; 15–29: 10; 30–44: 12; 45–59: 15; 60–74: 21; 75–89: 9 (the paper prints "45–49", which must be 45–59 for the classes to join up). (a) Cumulative frequency table and ogive. (b) Estimate the mean and standard deviation.`],
      [R`**Boundaries for "age last birthday":** a person aged 29 last birthday can be up to just under 30, so 15–29 means $15\le\text{age}<30$, midpoint 22.5. Assume "under 15" starts at 0.`,
        { tb: [[R`Age`, R`$f$`, R`Upper boundary`, R`Cum. $f$`, R`Midpoint`], [R`0–14`, R`13`, R`15`, R`13`, R`7.5`], [R`15–29`, R`10`, R`30`, R`23`, R`22.5`], [R`30–44`, R`12`, R`45`, R`35`, R`37.5`], [R`45–59`, R`15`, R`60`, R`50`, R`52.5`], [R`60–74`, R`21`, R`75`, R`71`, R`67.5`], [R`75–89`, R`9`, R`90`, R`80`, R`82.5`]], stack: true },
        R`Plot (15,13), (30,23), … (90,80), starting from (0,0).`, { m: R`\bar x=\frac{\sum fx}{80}=\frac{3720}{80}=46.5\ \text{years},\qquad s=\sqrt{\frac{1}{79}\left(\sum fx^2-\frac{3720^2}{80}\right)}=24.6\ \text{years}` }]),
    W('m15_1ii', '1(ii)', 2, [R`$P(A)=a$, $P(B)=b$. Express $P(A\cup B)$ when $A$, $B$ are (a) mutually exclusive (b) independent.`], [R`**(a)** $P(A\cap B)=0$, so $P(A\cup B)=a+b$. **(b)** $P(A\cap B)=ab$, so $P(A\cup B)=a+b-ab$.`]),
    W('m15_1iii', '1(iii)', 5, [R`$P(R\cap Q^c)=0.15$, $P(Q)=0.35$, $P(R|Q)=0.1$. Find (a) $P(R\cup Q)$ (b) $P(R\cap Q)$ (c) $P(R)$.`], [R`$R\cup Q$ splits into $Q$ and the part of $R$ outside $Q$: **(a)** $P(R\cup Q)=0.35+0.15=0.5$. **(b)** $P(R\cap Q)=P(R|Q)P(Q)=0.1(0.35)=0.035$. **(c)** $P(R)=0.15+0.035=0.185$.`])
  ]},
  { t: 'Question 2', qs: [
    W('m15_2i', '2(i)', 5, [R`$P(X=x)=a(3-x)$ for $x=0,1,2$; $b$ for $x=3$; $E(X)=1.6$. Find $a$ and $b$.`], [R`$6a+b=1$ and $4a+3b=1.6$ give $a=0.1$, $b=0.4$ (see the 2022 and Summer 2023 papers).`]),
    W('m15_2ii', '2(ii)', 12, [R`Coin with $P(\text{head})=p$, $X$ = heads in $n$ tosses: distribution; conditions for a normal approximation; $P(X\le3)$ for $n=20$, $p=0.2$ by approximation and exactly; comment.`], [R`Identical to the April 2022 paper, Q2(ii): $X\sim\mathrm{Bin}(n,p)$; normal approximation when $np>5$ and $nq>5$; approximation $\Phi(-0.28)=0.390$ with continuity correction; exact 0.411; the approximation is poor because $np=4<5$.`, { sim: 'approx', label: 'Normal approximation simulator' }])
  ]},
  { t: 'Question 3', qs: [
    W('m15_3', '3(i)–(iii)', 13, [R`$T$ has the exponential distribution, $f_T(t)=\lambda e^{-\lambda t}$, $t>0$. (i) Find the CDF and sketch it. (ii) Show $P(a<T\le b)=e^{-\lambda a}-e^{-\lambda b}$. (iii) Given $P(0<T\le1)=2P(1<T\le2)$, find $\lambda$.`],
      [R`**(i)** $F(t)=\int_0^t\lambda e^{-\lambda u}du=\left[-e^{-\lambda u}\right]_0^t=1-e^{-\lambda t}$ for $t>0$ (0 for $t\le0$): rises from 0 towards 1, never reaching it.`, R`**(ii)** $P(a<T\le b)=F(b)-F(a)=(1-e^{-\lambda b})-(1-e^{-\lambda a})=e^{-\lambda a}-e^{-\lambda b}$ ∎`,
        R`**(iii)** Let $u=e^{-\lambda}$. Then $1-u=2(u-u^2)\Rightarrow2u^2-3u+1=0\Rightarrow(2u-1)(u-1)=0$. $u=1$ would mean $\lambda=0$ (impossible), so $u=\frac12$ and $\lambda=\ln2=0.693$.`])
  ]},
  { t: 'Question 4', qs: [
    W('m15_4', '4(a)–(b)', 7, [R`Rope lengths normal with $\sigma=0.2$ m. Sample: 120.3 120.1 120.4 120.2 119.9. (a) Unbiased estimates of mean and variance. (b) 95% CI for the mean.`],
      [R`**(a)** $\bar x=120.18$ m; $s^2=\frac{1}{4}\sum(x-\bar x)^2=\frac{0.148}{4}=0.037$ m².`, R`**(b)** $\sigma$ is known (0.2), so use it: $120.18\pm1.96\frac{0.2}{\sqrt5}=120.18\pm0.175\Rightarrow(120.00,\ 120.36)$ m.`])
  ]},
  { t: 'Question 5', qs: [
    W('m15_5', '5', 6, [R`Weekly cell-phone spending. Males: $n=63$, $\sum x=887.75$, $\sum x^2=25810.04$. Females: $n=87$, $\sum x=1098.60$, $\sum x^2=32234.71$. Test at 5% for a difference in means.`],
      [R`$\bar x_M=14.09$, $s_M^2=214.52$; $\bar x_F=12.63$, $s_F^2=213.51$. $H_0:\mu_M=\mu_F$, $H_1:\mu_M\ne\mu_F$.`, { m: R`z=\frac{14.09-12.63}{\sqrt{\frac{214.52}{63}+\frac{213.51}{87}}}=\frac{1.464}{2.421}=0.60` }, R`$|z|<1.96$: **do not reject $H_0$**. No evidence of a difference in mean spending between males and females.`])
  ]}
]});

/* ===================== PRACTICE FINALS 2025 ===================== */
T.push({ id: 'pf2025', group: 'prac', title: 'Practice finals 2025', sub: '10 longer questions · the folder also has a solutions file', time: 0,
  intro: [R`A practice set in A-level style, harder than a real final in places (negative binomial, estimators, Type II error). Excellent for stretching yourself.`],
  secs: [
  { t: 'Questions 1–5', qs: [
    W('pf_1', 'Q1', 12, [R`Anna's cycle times (min): 12.4 13.7 12.5 13.4 13.8 12.3 14.0 12.8 12.6 13.5, a sample from $N(\mu,\sigma^2)$. (a) Unbiased estimates of $\mu$, $\sigma^2$. (b) 95% CI for $\mu$. (c) She tests $H_0:\mu=12.5$: (i) find the test statistic and two-tailed p-value (ii) interpret at 1%.`],
      [R`**(a)** $\sum x=131$, $\bar x=13.1$; $s^2=\frac{1}{9}\sum(x-13.1)^2=\frac{3.74}{9}=0.4156$.`, R`**(b)** $\sigma$ unknown, $n=10$: use $t_9$, $t_{0.025,9}=2.262$: $13.1\pm2.262\sqrt{0.4156/10}=13.1\pm0.461\Rightarrow(12.64,\ 13.56)$.`,
        R`**(c)(i)** $t=\frac{13.1-12.5}{\sqrt{0.4156/10}}=2.943$ with 9 df; p-value $=2P(t_9>2.943)=0.016$. **(ii)** $0.016>0.01$: do not reject $H_0$ at 1%; the data are not strong enough at that level to say $\mu\ne12.5$ (they would be at 5%).`]),
    W('pf_2', 'Q2', 10, [R`$X\sim\mathrm{Po}(\mu)$, $H_0:\mu=1$, $H_1:\mu=2$. Ten observations; critical region $\sum x_i\ge15$. Find P(Type I error) and P(Type II error).`],
      [R`The sum of 10 independent Poissons is Poisson: under $H_0$, $\sum X_i\sim\mathrm{Po}(10)$; under $H_1$, $\sim\mathrm{Po}(20)$.`, R`**Type I** = reject $H_0$ when it is true: $P(\mathrm{Po}(10)\ge15)=1-P(\le14)=0.0835$.`, R`**Type II** = fail to reject when $H_1$ is true: $P(\mathrm{Po}(20)\le14)=0.105$.`]),
    W('pf_3', 'Q3', 17, [R`(a) 20 balls (12 red, 8 blue); 6 drawn without replacement. Mean and variance of the number of red. (b) $X\sim\mathrm{NB}(5,p)$, $p<0.5$, $P(X=10)=0.05$. Find $p$, then $P(X=11)$.`],
      [R`**(a)** Hypergeometric: mean $6\cdot\frac{12}{20}=3.6$; variance $6\cdot\frac{12}{20}\cdot\frac{8}{20}\cdot\frac{20-6}{20-1}=1.061$.`, R`**(b)** NB(5, p) counts trials until the 5th success: $P(X=10)=\binom94p^5(1-p)^5=126[p(1-p)]^5=0.05\Rightarrow p(1-p)=0.2088\Rightarrow p=0.297$ (the root below 0.5). Then $P(X=11)=\binom{10}4p^5(1-p)^6=0.0586$.`], true),
    W('pf_4', 'Q4', 11, [R`Oranges $\sim N(205,10^2)$ g. (a) P(one weighs more than 200 g). (b) P(five total less than 1 kg). (c) Lemons $\sim N(75,3^2)$: P(an orange weighs more than three times a lemon).`],
      [R`**(a)** $1-\Phi(-0.5)=0.691$. **(b)** Total $\sim N(1025,500)$: $\Phi\left(\frac{-25}{22.36}\right)=\Phi(-1.118)=0.132$.`, R`**(c)** $D=O-3L$: mean $205-225=-20$, variance $100+9(9)=181$ (multiplying by 3 multiplies the variance by 9). $P(D>0)=1-\Phi\left(\frac{20}{13.45}\right)=1-\Phi(1.487)=0.069$.`]),
    W('pf_5', 'Q5', 17, [R`Ten friends diet. Before: 68.4 70.9 74.7 65.4 59.4 69.0 73.9 62.6 68.3 58.2; after: 66.2 67.4 70.4 65.9 55.2 69.2 71.4 59.9 68.2 58.9. (a) Unbiased mean and variance of the loss. (b) Test at 1% whether the diet causes a mean loss. (c) A CI for the mean loss is [0.26, 3.36]: find its confidence level.`],
      [R`This is **paired data**: the same people twice, so analyse the differences $d$ = before − after: 2.2, 3.5, 4.3, −0.5, 4.2, −0.2, 2.5, 2.7, 0.1, −0.7.`, R`**(a)** $\bar d=1.81$ kg, $s_d^2=3.865$.`, R`**(b)** $H_0:\mu_d=0$, $H_1:\mu_d>0$. $t=\frac{1.81}{\sqrt{3.865/10}}=2.911$, 9 df; $t_{0.01,9}=2.821$. $2.911>2.821$: reject $H_0$; there is evidence at 1% that the diet causes a mean loss.`,
        R`**(c)** Centre 1.81, half-width 1.55. $1.55=t\sqrt{0.3865}\Rightarrow t=2.493$; $P(|t_9|<2.493)=0.966$, so about a **96.6%** interval (97% to the nearest whole; using $z$ would give 98.7%).`])
  ]},
  { t: 'Questions 6–10', qs: [
    W('pf_6', 'Q6', 19, [R`$f(x)=2x$ for $0\le x\le0.5$; $\frac43-\frac23x$ for $0.5\le x\le2$. (a) Sketch; show $Q_1=0.5$. (b) $E(X)$, $E(X^2)$. (c) Two independent observations are added to give $Y$: find $E(Y-2X)$ and $\mathrm{Var}(Y-2X)$. (d) CDF and median.`],
      [R`**(a)** A triangle peaking at $(0.5, 1)$. Area to the left of 0.5 is $\frac12(0.5)(1)=0.25$, so $Q_1=0.5$ ✓.`, R`**(b)** $E(X)=\int_0^{0.5}2x^2dx+\int_{0.5}^2x\left(\tfrac43-\tfrac23x\right)dx=\frac56$; $E(X^2)=\frac78$; so $\mathrm{Var}(X)=\frac78-\frac{25}{36}=\frac{13}{72}$.`,
        R`**(c)** Treat $X$ as a further independent observation: $E(Y-2X)=2E(X)-2E(X)=0$; $\mathrm{Var}(Y-2X)=2\,\mathrm{Var}(X)+4\,\mathrm{Var}(X)=6\cdot\frac{13}{72}=1.083$.`,
        R`**(d)** $F(x)=x^2$ on $[0,0.5]$; on $[0.5,2]$: $F(x)=\frac14+\frac43(x-0.5)-\frac13(x^2-0.25)=-\frac{x^2}3+\frac43x-\frac13$. Median: $-\frac{m^2}{3}+\frac43m-\frac13=\frac12\Rightarrow2m^2-8m+5=0\Rightarrow m=\frac{8-\sqrt{24}}{4}=0.775$.`]),
    W('pf_7', 'Q7', 8, [R`$X\sim\mathrm{Po}(m)$ with $P(X=k-1)=P(X=k+1)$, $k$ a positive integer. (a) Show $m^2=k(k+1)$. (b) Show the mode is $k$.`],
      [R`**(a)** $e^{-m}\frac{m^{k-1}}{(k-1)!}=e^{-m}\frac{m^{k+1}}{(k+1)!}\Rightarrow\frac{(k+1)!}{(k-1)!}=m^2\Rightarrow m^2=k(k+1)$ ∎`, R`**(b)** Poisson probabilities increase while $\frac{P(x)}{P(x-1)}=\frac mx>1$, i.e. $x<m$. Since $k^2<k(k+1)=m^2<(k+1)^2$, we have $k<m<k+1$, so $P$ rises up to $x=k$ and falls after: the mode is $k$ ∎`]),
    W('pf_8', 'Q8', 14, [R`$f(x)=\frac{3x^2+2x}{10}$ on $[1,2]$. (a) Find $F(x)$ and the median. (b) State the CLT; for $n=150$ find approximately $P(\bar X>1.6)$.`],
      [R`**(a)** $F(x)=\frac{x^3+x^2-2}{10}$ on $[1,2]$. Median: $m^3+m^2-2=5\Rightarrow m^3+m^2-7=0\Rightarrow m=1.631$ (by trial or Newton's method).`, R`**(b)** CLT: for large $n$, $\bar X$ is approximately $N\left(\mu,\frac{\sigma^2}{n}\right)$ whatever the shape of $X$'s distribution. Here $\mu=\frac{191}{120}=1.592$, $\sigma^2=0.0766$: $P(\bar X>1.6)=1-\Phi\left(\frac{1.6-1.5917}{\sqrt{0.0766/150}}\right)=1-\Phi(0.369)=0.356$.`, { sim: 'clt', label: 'See the CLT at work' }]),
    W('pf_9', 'Q9', 15, [R`Ben hits with probability 0.4, shots independent. (a)(i) exactly 4 hits in his first 8 shots (ii) his 4th hit is on his 8th shot. (b) His 10th hit is on shot $X$: (i) $E(X)$ (ii) show $\frac{P(X=x)}{P(X=x-1)}=\frac{3(x-1)}{5(x-10)}$ (iii) the most likely $X$.`],
      [R`**(a)(i)** $\binom84(0.4)^4(0.6)^4=0.232$. **(ii)** Exactly 3 hits in the first 7, then a hit: $\binom73(0.4)^3(0.6)^4\times0.4=0.116$.`, R`**(b)(i)** $E(X)=\frac{10}{0.4}=25$. **(ii)** $P(X=x)=\binom{x-1}{9}0.4^{10}0.6^{x-10}$; the ratio is $\frac{\binom{x-1}9}{\binom{x-2}9}\cdot0.6=\frac{x-1}{x-10}\cdot\frac35$ ∎ **(iii)** Ratio $\ge1\iff3x-3\ge5x-50\iff x\le23.5$, so the mode is $X=23$.`], true),
    W('pf_10', 'Q10', 15, [R`(a) Meaning of an estimator and an unbiased estimator of $\mu$. (b) $U=\alpha X_1+\beta X_2+(\alpha-\beta)X_3$ is unbiased: (i) find $\alpha$ (ii) show $\mathrm{Var}(U)=\sigma^2\left(2\beta^2-\beta+\frac12\right)$ (iii) the $\beta$ giving the most efficient such estimator (iv) its variance (v) a better estimator.`],
      [R`**(a)** An estimator is a statistic (a formula in the sample values) used to estimate a parameter; it is **unbiased** if its expected value equals the parameter.`, R`**(b)(i)** $E(U)=(\alpha+\beta+\alpha-\beta)\mu=2\alpha\mu=\mu\Rightarrow\alpha=\frac12$. **(ii)** $\mathrm{Var}(U)=\sigma^2\left[\frac14+\beta^2+\left(\frac12-\beta\right)^2\right]=\sigma^2\left(2\beta^2-\beta+\frac12\right)$ ∎`,
        R`**(iii)** Minimise $2\beta^2-\beta+\frac12$: derivative $4\beta-1=0$, $\beta=\frac14$. **(iv)** $U=\frac12X_1+\frac14X_2+\frac14X_3$, $\mathrm{Var}(U)=\frac38\sigma^2$. **(v)** $\bar X=\frac{X_1+X_2+X_3}{3}$ has variance $\frac{\sigma^2}{3}<\frac38\sigma^2$, so it is more efficient.`])
  ]}
]});

/* ===================== PRACTICE EXAM ===================== */
T.push({ id: 'pexam', group: 'prac', title: 'Practice exam (stats folder)', sub: '9 short questions · descriptive statistics to testing', time: 0,
  intro: [R`A shorter practice paper with descriptive statistics, probability and normal-distribution questions.`],
  secs: [
  { t: 'Questions 1–5', qs: [
    W('pe_1', 'Q1', 14, [R`Cans collected by 20 students (stem 2–5): 20 21 24 29 29 | 31 37 37 37 38 38 | 41 42 42 43 45 46 47 48 | 50. (a) Median. (b) A boxplot runs from $a$ through 30 to $b$ and 50: (i) $a$ (ii) IQR $=14$, find $b$. (c) The class collected 745 cans; how many more for an average of 40? (d) 10 cents per can: (i) the largest amount raised in Sam's class (ii) from the school's cumulative frequency curve (80 students), the percentage who raised more than anyone in Sam's class. (e) Mean 39.4, sd 18.5; each student collects 2 more: new mean and sd.`],
      [R`**(a)** 20 values: median $=\frac{10\text{th}+11\text{th}}2=\frac{38+38}{2}=38$. **(b)(i)** $a$ is the minimum, 20. **(ii)** $Q_1=30$, so $b=Q_3=44$.`, R`**(c)** Target $20\times40=800$, so $800-745=55$ more cans. **(d)(i)** Top collector: 50 cans × 10 cents = **5 dollars**. **(ii)** On the curve, 5 dollars corresponds to a cumulative frequency of about 66, so about $80-66=14$ students raised more: $\frac{14}{80}\approx17.5\%$ (read from the graph; ±2 students accepted).`,
        R`**(e)** Adding 2 to every value shifts the centre but not the spread: new mean 41.4, standard deviation still 18.5.`]),
    W('pe_2', 'Q2', 4, [R`$A$, $B$ independent with $P(A)=P(B)=p\ne0$. (a) Show $P(A\cup B)=2p-p^2$. (b) Find $P(A|A\cup B)$.`], [R`**(a)** $P(A\cup B)=p+p-p\cdot p=2p-p^2$ ∎ **(b)** $A\subset A\cup B$, so $P(A\cap(A\cup B))=P(A)=p$ and $P(A|A\cup B)=\frac{p}{2p-p^2}=\frac{1}{2-p}$.`]),
    W('pe_3', 'Q3', 5, [R`A biased coin is tossed 5 times; $X$ = heads. (a) $P(X=4)$ in terms of $p$. (b)(i) the $p$ maximising $P(X=4)$ (ii) the expected number of heads for that $p$.`], [R`**(a)** $5p^4(1-p)$. **(b)(i)** $\frac{d}{dp}(5p^4-5p^5)=20p^3-25p^4=5p^3(4-5p)=0\Rightarrow p=0.8$. **(ii)** $E(X)=5(0.8)=4$.`]),
    W('pe_4', 'Q4', 3, [R`10 items sum to 60, variance 3. (a) Mean. (b) Each value is multiplied by 4: new mean and new variance.`], [R`**(a)** 6. **(b)** Multiplying by 4 multiplies the mean by 4 and the variance by $4^2$: mean 24, variance 48.`]),
    W('pe_5', 'Q5', 4, [R`Students arrive as a Poisson process with mean $\lambda$ per hour; the desk is open 4 hours. Exactly 5 arrive. Find P(exactly 3 arrived in the first hour).`], [R`Given the total, Poisson arrivals are spread uniformly in time, so each of the 5 independently falls in the first hour with probability $\frac14$: $X\sim\mathrm{Bin}(5,\frac14)$.`, { m: R`P(X=3)=\binom53\left(\tfrac14\right)^3\left(\tfrac34\right)^2=\frac{90}{1024}=0.0879` }, R`Notice $\lambda$ cancels out.`])
  ]},
  { t: 'Questions 6–9', qs: [
    W('pe_6', 'Q6', 16, [R`Balls 1, 2, 2, 3, 3, 3; draws with replacement. (a) $E(X)$ for one ball. (b) Three balls: (i) total is 5 (ii) median is 1. (c) Ten balls: fewer than four are 2s. (d) Least number of draws so P(at least one 2) > 0.95. (e) Another bag of 1s, 2s, 3s; 8 draws give E(number of 1s) = 4.8 and Var(number of 2s) = 1.5. Find the least possible number of 3s in the bag.`],
      [R`$P(1)=\frac16$, $P(2)=\frac13$, $P(3)=\frac12$. **(a)** $E(X)=\frac16+\frac23+\frac32=\frac73$.`, R`**(b)(i)** Total 5 = {1,1,3} (3 orders) or {1,2,2} (3 orders): $3\cdot\frac1{36}\cdot\frac12+3\cdot\frac16\cdot\frac19=\frac{1}{24}+\frac{1}{18}=\frac{7}{72}$. **(ii)** Median 1 needs at least two 1s: $3\left(\frac16\right)^2\frac56+\left(\frac16\right)^3=\frac{16}{216}=\frac{2}{27}$.`,
        R`**(c)** $\mathrm{Bin}(10,\frac13)$: $P(X\le3)=0.559$. **(d)** $1-\left(\frac23\right)^n>0.95\Rightarrow\left(\frac23\right)^n<0.05\Rightarrow n>7.39$, so $n=8$.`,
        R`**(e)** $8p_1=4.8\Rightarrow p_1=0.6$. $8p_2(1-p_2)=1.5\Rightarrow p_2=0.25$ or $0.75$; $0.75$ is impossible (with $p_1=0.6$), so $p_2=0.25$, $p_3=0.15$. The bag's proportions are $0.6:0.25:0.15=12:5:3$; the smallest bag is 20 balls, with **3** balls numbered 3.`]),
    W('pe_7', 'Q7', 4, [R`$X\sim N(20,4^2)$. (a) Shade $P(X\le25)$. (b) Write down $P(X\le25)$ to 2 d.p. (c) $P(X\le c)=0.7$: find $c$.`], [R`**(a)** Shade everything left of 25 (past the peak at 20). **(b)** $\Phi(1.25)=0.894\approx0.89$. **(c)** $z=0.524$, $c=20+4(0.524)=22.1$.`, { sim: 'normal', label: 'Shade it in the normal simulator' }]),
    W('pe_8', 'Q8', 6, [R`S scores $\sim N(65,10^2)$; R scores $\sim N(12,2.5^2)$, independent. (a) $P(S<50)$. (b) Disqualified if $S<50$ AND $R<x$; 1% are disqualified. Find $x$.`], [R`**(a)** $\Phi(-1.5)=0.0668$. **(b)** Independence: $0.0668\times P(R<x)=0.01\Rightarrow P(R<x)=0.1497\Rightarrow\frac{x-12}{2.5}=-1.038\Rightarrow x=9.41$ km.`]),
    W('pe_9', 'Q9', 9, [R`Bricks should weigh 2.2 kg. (a) Two-tailed hypotheses. (b) $n=20$, $\sum x=42.0$, $\sum x^2=89.2$: (i) unbiased estimates (ii) p-value and conclusion at 5%. (c) A 95% CI for the mean.`],
      [R`**(a)** $H_0:\mu=2.2$, $H_1:\mu\ne2.2$. **(b)(i)** $\bar x=2.1$, $s^2=\frac{1}{19}\left(89.2-\frac{42^2}{20}\right)=0.0526$. **(ii)** $t=\frac{2.1-2.2}{\sqrt{0.0526/20}}=-1.95$ (19 df); p-value $=0.066>0.05$: do not reject. Not enough evidence that the mean differs from 2.2 kg.`, R`**(c)** $2.1\pm2.093\sqrt{0.0526/20}=2.1\pm0.107\Rightarrow(1.99,\ 2.21)$, which contains 2.2, matching (b).`])
  ]}
]});
})();
