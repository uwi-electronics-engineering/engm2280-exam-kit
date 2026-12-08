(() => { const R = String.raw; const T = window.TESTS;
const W = (id, n, m, q, sol) => ({ id, n, type: 'w', m, q, sol });
const intro = [R`Written to match the December 2025 final: 2 hours, 40 marks, answer ALL questions, formula sheet and normal tables allowed (use the formula sheet tab). Start the timer, work on paper, then open each solution and mark yourself honestly.`];

T.push({ id: 'mock1', group: 'mock', title: 'Mock final 1', sub: '2 hours · 6 / 14 / 11 / 9 · the closest match to December 2025', time: 120, intro,
  secs: [
  { t: 'Question 1 (6 marks)', note: [R`Lifetimes (hours) of 30 batteries: 12 18 23 25 27 31 33 34 36 38 39 41 42 42 44 45 46 47 48 49 51 52 53 55 57 58 61 63 66 68`], qs: [
    W('k1_1i', '1(i)', 3, [R`Construct a frequency distribution using the classes 10–19, 20–29, …, 60–69.`], [{ tb: [[R`Hours`, R`10–19`, R`20–29`, R`30–39`, R`40–49`, R`50–59`, R`60–69`, R`Total`], [R`$f$`, R`2`, R`3`, R`6`, R`9`, R`6`, R`4`, R`30`], [R`Cum. $f$`, R`2`, R`5`, R`11`, R`20`, R`26`, R`30`, R``]] }, R`Check: total 30 ✓.`]),
    W('k1_1ii', '1(ii)', 3, [R`Use your table to estimate the median, and compare it with the median of the raw data.`], [R`The 15th value lies in 40–49 (cumulative 11 before it, 20 after).`, { m: R`\text{Median}\approx39.5+\frac{15-11}{9}\times10=43.9\ \text{h}` }, R`Raw data: $n=30$, median $=\frac{15\text{th}+16\text{th}}2=\frac{44+45}2=44.5$ h. The grouped estimate is close; the difference comes from assuming values are spread evenly within the class.`])
  ]},
  { t: 'Question 2 (14 marks)', qs: [
    W('k1_2i', '2(i)', 4, [R`$P(A)=0.5$, $P(B)=0.3$, $P(C)=0.4$, $P(A\cup B)=0.65$, $P(A\cup C)=0.7$, $P(B\cup C)=0.58$, $P(A\cap B\cap C)=0.05$. Find $P(A\cup B\cup C)$.`], [R`Pairwise overlaps: $P(A\cap B)=0.5+0.3-0.65=0.15$, $P(A\cap C)=0.2$, $P(B\cap C)=0.12$.`, { m: R`P(A\cup B\cup C)=0.5+0.3+0.4-0.15-0.2-0.12+0.05=0.78` }]),
    W('k1_2ii', '2(ii)', 6, [R`Suppliers X, Y, Z provide 45%, 35%, 20% of a factory's chips; 1%, 3%, 5% of their chips are faulty. (a) Find the probability a chip is faulty. (b) A chip is faulty: find the probability it came from Z.`], [{ tree: [['X', '0.45', [['F', '0.01', '0.0045'], ["F'", '0.99', '']]], ['Y', '0.35', [['F', '0.03', '0.0105'], ["F'", '0.97', '']]], ['Z', '0.20', [['F', '0.05', '0.0100'], ["F'", '0.95', '']]]] }, { m: R`P(F)=0.0045+0.0105+0.0100=0.025\qquad P(Z|F)=\frac{0.0100}{0.025}=0.4` }, R`Z supplies only 20% of chips but 40% of the faulty ones.`]),
    W('k1_2iii', '2(iii)', 4, [R`$X\sim\mathrm{Geo}(p)$ with $P(X=2)=0.21$ and $p>0.5$. Find $P(X\ge3)$.`], [R`$(1-p)p=0.21\Rightarrow p^2-p+0.21=0\Rightarrow(p-0.3)(p-0.7)=0$; $p>0.5$ gives $p=0.7$.`, R`$X\ge3$ means the first two trials fail: $P(X\ge3)=(1-p)^2=0.3^2=0.09$. (Check: $1-P(1)-P(2)=1-0.7-0.21=0.09$ ✓.)`])
  ]},
  { t: 'Question 3 (11 marks)', qs: [
    W('k1_3i', '3(i)', 3, [R`Three balls are drawn without replacement from 4 red and 2 blue. Find the distribution of $X$, the number of red balls.`], [R`$\binom63=20$ equally likely selections; at least one red is certain (only 2 blue).`, { tb: [[R`$x$`, R`1`, R`2`, R`3`], [R`$P(X=x)$`, R`$\frac{\binom41\binom22}{20}=\frac{4}{20}$`, R`$\frac{\binom42\binom21}{20}=\frac{12}{20}$`, R`$\frac{\binom43}{20}=\frac{4}{20}$`]] }, R`Total $\frac{20}{20}=1$ ✓.`]),
    W('k1_3ii', '3(ii)', 3, [R`$f(x)=kx(4-x)^2$ for $0\le x\le4$. Find $k$ and the mode.`], [{ m: R`\int_0^4x(4-x)^2dx=\int_0^4(16x-8x^2+x^3)dx=128-\tfrac{512}{3}+64=\tfrac{64}{3}\ \Rightarrow\ k=\tfrac{3}{64}` }, R`$f'(x)=k\left[(4-x)^2-2x(4-x)\right]=k(4-x)(4-3x)=0\Rightarrow x=\frac43$ (at $x=4$, $f=0$). **Mode $=\frac43$.**`]),
    W('k1_3iii', '3(iii)', 5, [R`$x$: 0, 1, 2, 3 with $P$: 0.2, 0.4, 0.3, 0.1. Find $E(3X-2)$ and $\mathrm{Var}(5-2X)$.`], [R`$E(X)=0.4+0.6+0.3=1.3$; $E(X^2)=0.4+1.2+0.9=2.5$; $\mathrm{Var}(X)=2.5-1.69=0.81$.`, { m: R`E(3X-2)=3(1.3)-2=1.9,\qquad\mathrm{Var}(5-2X)=(-2)^2(0.81)=3.24` }])
  ]},
  { t: 'Question 4 (9 marks)', qs: [
    W('k1_4ia', '4(i)(a)', 2, [R`Bolt lengths $\sim N(\mu,\sigma^2)$ mm; 25 bolts give $\sum x=1250.5$, $\sum x^2=62551.3$. Find unbiased estimates of $\mu$ and $\sigma^2$.`], [{ m: R`\bar x=\frac{1250.5}{25}=50.02,\qquad s^2=\frac1{24}\left(62551.3-\frac{1250.5^2}{25}\right)=\frac{1.29}{24}=0.0538` }]),
    W('k1_4ib', '4(i)(b)', 2, [R`Given $\sigma=0.4$ mm, find a 95% confidence interval for $\mu$.`], [{ m: R`50.02\pm1.96\frac{0.4}{\sqrt{25}}=50.02\pm0.157\ \Rightarrow\ (49.86,\ 50.18)\ \text{mm}` }]),
    W('k1_4ic', '4(i)(c)', 1, [R`Interpret this interval.`], [R`We are 95% confident that the mean length of all bolts produced lies between 49.86 and 50.18 mm; 95% of intervals built this way would contain $\mu$.`]),
    W('k1_4ii', '4(ii)', 4, [R`A survey claims 30% of students travel by bus. In a sample of 200, 51 did. Test at the 5% level whether the proportion differs from 30%.`], [R`$H_0:p=0.3$, $H_1:p\ne0.3$. $\hat p=0.255$.`, { m: R`z=\frac{0.255-0.3}{\sqrt{0.3(0.7)/200}}=\frac{-0.045}{0.0324}=-1.39` }, R`$|z|=1.39<1.96$: do not reject $H_0$. There is insufficient evidence at 5% that the proportion differs from 30%.`])
  ]}
]});

T.push({ id: 'mock2', group: 'mock', title: 'Mock final 2', sub: '2 hours · 8 / 12 / 11 / 9 · grouped data, Poisson, piecewise pdf, two samples', time: 120, intro,
  secs: [
  { t: 'Question 1 (8 marks)', note: [R`Repair times (minutes) for 50 jobs: $0\le t<10$: 5; $10\le t<20$: 12; $20\le t<30$: 18; $30\le t<50$: 10; $50\le t<80$: 5.`], qs: [
    W('k2_1i', '1(i)', 3, [R`Draw a histogram.`], [R`Widths 10, 10, 10, 20, 30, so plot frequency density: 0.5, 1.2, 1.8, 0.5, 0.167.`, { plot: { x: [0, 85], y: [0, 2], step: 10, series: [{ bars: [[0, 10, 0.5], [10, 20, 1.2], [20, 30, 1.8], [30, 50, 0.5], [50, 80, 5 / 30]] }], title: R`Repair times: frequency density histogram` } }, R`Right-skewed: most jobs take 10–30 minutes, a few take much longer.`]),
    W('k2_1ii', '1(ii)', 3, [R`Estimate the mean and standard deviation.`], [R`Midpoints 5, 15, 25, 40, 65: $\sum fx=1380$, $\sum fx^2=51{,}200$.`, { m: R`\bar x=\frac{1380}{50}=27.6\ \text{min},\qquad s=\sqrt{\frac1{49}\left(51200-\frac{1380^2}{50}\right)}=16.4\ \text{min}` }]),
    W('k2_1iii', '1(iii)', 2, [R`Estimate the median.`], [R`Cumulative: 5, 17, 35, 45, 50. The 25th value is in 20–30: $20+\frac{25-17}{18}\times10=24.4$ min. Median < mean, consistent with right skew.`])
  ]},
  { t: 'Question 2 (12 marks)', qs: [
    W('k2_2i', '2(i)', 3, [R`Six people sit at a round table. Two of them refuse to sit next to each other. How many arrangements?`], [R`All: $(6-1)!=120$. Together: glue the pair, giving 5 units around the table: $(5-1)!\times2=48$. Apart: $120-48=72$.`]),
    W('k2_2ii', '2(ii)', 5, [R`$P(A)=0.4$, $P(B|A)=0.25$, $P(B|A')=0.5$. Find $P(B)$ and $P(A|B)$. Are $A$ and $B$ independent?`], [{ m: R`P(B)=0.4(0.25)+0.6(0.5)=0.4\qquad P(A|B)=\frac{0.1}{0.4}=0.25` }, R`$P(A\cap B)=0.1$ but $P(A)P(B)=0.16$, so **not independent** (also $P(B|A)\ne P(B|A')$).`]),
    W('k2_2iii', '2(iii)', 4, [R`Emails arrive at random at 3 per hour. (a) P(exactly 2 in half an hour). (b) P(at least one in 20 minutes).`], [R`**(a)** $\lambda=1.5$: $e^{-1.5}\frac{1.5^2}{2!}=0.251$. **(b)** $\lambda=1$: $1-e^{-1}=0.632$.`])
  ]},
  { t: 'Question 3 (11 marks)', qs: [
    W('k2_3a', '3(a)', 2, [R`$f(x)=\frac x6$ for $0\le x\le2$; $\frac{6-x}{12}$ for $2\le x\le6$. Show that $f$ is a valid pdf.`], [R`$f\ge0$ on $[0,6]$. The graph is a triangle with base 6 and height $f(2)=\frac13$: area $\frac12(6)\left(\frac13\right)=1$ ✓.`]),
    W('k2_3b', '3(b)', 4, [R`Find the CDF.`], [{ m: R`F(x)=\begin{cases}0,&x<0\\ \frac{x^2}{12},&0\le x\le2\\ \frac13+\frac{12x-x^2-20}{24},&2\le x\le6\\1,&x>6\end{cases}` }, R`Checks: $F(2)=\frac13$ from both pieces; $F(6)=\frac13+\frac{72-36-20}{24}=\frac13+\frac23=1$ ✓.`]),
    W('k2_3c', '3(c)', 3, [R`Find the median.`], [R`$F(2)=\frac13<\frac12$, so the median is in $[2,6]$: $\frac13+\frac{12m-m^2-20}{24}=\frac12\Rightarrow m^2-12m+24=0\Rightarrow m=6-\sqrt{12}=2.54$ (the other root, 9.46, is outside).`]),
    W('k2_3d', '3(d)', 2, [R`Find $E(X)$.`], [R`For a triangular distribution with corners 0, 2, 6 the mean is the average of the corners: $\frac{0+2+6}3=\frac83$. By integration: $\int_0^2\frac{x^2}6dx+\int_2^6\frac{x(6-x)}{12}dx=\frac49+\frac{20}9=\frac83$.`])
  ]},
  { t: 'Question 4 (9 marks)', qs: [
    W('k2_4i', '4(i)', 4, [R`Flour bags weigh $N(1000,15^2)$ g; ten bags are packed in a box weighing $N(500,10^2)$ g, all independent. Find P(the full box weighs less than 10.45 kg).`], [R`Total $=B_1+\dots+B_{10}+$ box: mean $10500$, variance $10(225)+100=2350$.`, { m: R`P(T<10450)=\Phi\left(\frac{-50}{48.48}\right)=\Phi(-1.031)=0.151` }]),
    W('k2_4ii', '4(ii)', 5, [R`Machine A: $n=50$, $\bar x=12.4$, $s=1.5$. Machine B: $n=60$, $\bar x=11.8$, $s=1.8$. Test at 5% whether the mean outputs differ.`], [R`$H_0:\mu_A=\mu_B$, $H_1:\mu_A\ne\mu_B$. Large samples, so $s$ replaces $\sigma$:`, { m: R`z=\frac{12.4-11.8}{\sqrt{\frac{1.5^2}{50}+\frac{1.8^2}{60}}}=\frac{0.6}{0.3146}=1.91` }, R`$1.91<1.96$: do not reject $H_0$ (only just: p-value 0.057). No significant difference at 5%.`])
  ]}
]});

T.push({ id: 'mock3', group: 'mock', title: 'Mock final 3', sub: '2 hours · 7 / 13 / 10 / 10 · boxplots, Venn, binomial–normal, a tight test', time: 120, intro,
  secs: [
  { t: 'Question 1 (7 marks)', note: [R`Daily output (units) on 16 days: 12 15 17 18 18 20 21 22 22 22 25 27 30 31 35 48`], qs: [
    W('k3_1i', '1(i)', 2, [R`Find the mean and median.`], [R`$\sum x=383$: $\bar x=23.94$. Median $=\frac{8\text{th}+9\text{th}}2=\frac{22+22}2=22$.`]),
    W('k3_1ii', '1(ii)', 2, [R`Find the quartiles and IQR.`], [R`Positions $\frac{n+1}4=4.25$ and $\frac{3(n+1)}4=12.75$: $Q_1=18+0.25(0)=18$, $Q_3=27+0.75(3)=29.25$; IQR $=11.25$.`]),
    W('k3_1iii', '1(iii)', 3, [R`Draw a boxplot, identifying any outliers, and describe the shape.`], [R`Upper fence $29.25+1.5(11.25)=46.1$, so **48 is an outlier**; lower fence $1.1$. The upper whisker stops at 35.`, { plot: { x: [5, 55], y: [0, 1], step: 5, h: 140, series: [{ box: [12, 18, 22, 29.25, 35], yc: 0.5, hh: 0.22, out: [48] }], title: R`Boxplot of daily output` } }, R`Median closer to $Q_1$, longer right whisker and a high outlier: **right (positive) skew**, also why mean (23.9) > median (22).`])
  ]},
  { t: 'Question 2 (13 marks)', qs: [
    W('k3_2i', '2(i)', 5, [R`Of 100 students, 45 take Maths, 40 Physics, 35 Chemistry; 15 take M and P, 12 P and C, 10 M and C; 5 take all three. Find (a) P(none) (b) P(exactly one) (c) P(Maths | exactly one).`], [R`Centre 5; pairs only: MP 10, PC 7, MC 5; singles: M 25, P 18, C 18; total inside 88.`, R`**(a)** $\frac{12}{100}=0.12$. **(b)** $\frac{25+18+18}{100}=0.61$. **(c)** $\frac{25}{61}=0.410$.`, { sim: 'venn', label: 'Check in the Venn simulator' }]),
    W('k3_2ii', '2(ii)', 4, [R`A committee of 5 is chosen from 6 men and 4 women, with at least 2 women. How many committees?`], [{ m: R`\binom42\binom63+\binom43\binom62+\binom44\binom61=120+60+6=186` }, R`(Or total minus unwanted: $252-\binom65-\binom41\binom64=252-6-60=186$ ✓.)`]),
    W('k3_2iii', '2(iii)', 4, [R`$A$, $B$ independent, $P(A)=0.3$, $P(A\cup B)=0.65$. Find $P(B)$ and $P(A'\cap B')$.`], [R`$0.65=0.3+p-0.3p\Rightarrow0.7p=0.35\Rightarrow P(B)=0.5$. $P(A'\cap B')=1-0.65=0.35$ (also $=0.7\times0.5$ ✓ by independence).`])
  ]},
  { t: 'Question 3 (10 marks)', qs: [
    W('k3_3i', '3(i)', 4, [R`$X\sim\mathrm{Bin}(12,0.25)$. Find $P(X=3)$, $P(X\ge2)$, and the mean and variance.`], [R`$P(X=3)=\binom{12}3(0.25)^3(0.75)^9=0.258$. $P(X\ge2)=1-0.75^{12}-12(0.25)(0.75)^{11}=1-0.0317-0.1267=0.842$. Mean 3, variance 2.25.`]),
    W('k3_3ii', '3(ii)', 3, [R`$Y\sim\mathrm{Bin}(100,0.25)$. Use a normal approximation to estimate $P(Y\le20)$.`], [R`$np=25$, $npq=18.75$ (both conditions hold). With continuity correction: $\Phi\left(\frac{20.5-25}{\sqrt{18.75}}\right)=\Phi(-1.039)=0.149$ (exact binomial: 0.149).`]),
    W('k3_3iii', '3(iii)', 3, [R`$x$: −1, 0, 2 with $P$: 0.3, 0.5, 0.2. Find $\mathrm{Var}(4X-3)$.`], [R`$E(X)=-0.3+0.4=0.1$; $E(X^2)=0.3+0.8=1.1$; $\mathrm{Var}(X)=1.09$; $\mathrm{Var}(4X-3)=16(1.09)=17.44$.`])
  ]},
  { t: 'Question 4 (10 marks)', qs: [
    W('k3_4i', '4(i)', 4, [R`40 batteries: $\sum x=4180$ h, $\sum x^2=438{,}600$. Find unbiased estimates and a 95% CI for the mean life.`], [R`$\bar x=104.5$; $s^2=\frac1{39}\left(438600-\frac{4180^2}{40}\right)=45.90$, $s=6.775$.`, { m: R`104.5\pm1.96\frac{6.775}{\sqrt{40}}=104.5\pm2.10\ \Rightarrow\ (102.4,\ 106.6)\ \text{h}` }]),
    W('k3_4ii', '4(ii)', 6, [R`The manufacturer claims a mean life of 107 h. A consumer group suspects it is less. Test at 1%.`], [R`$H_0:\mu=107$, $H_1:\mu<107$. Large sample:`, { m: R`z=\frac{104.5-107}{6.775/\sqrt{40}}=\frac{-2.5}{1.071}=-2.33` }, R`Critical value $-2.326$. $-2.334<-2.326$: **reject $H_0$**, just. At 1% there is evidence the mean life is less than 107 h.`, { n: R`A borderline case like this is why you keep 4 significant figures until the end: rounding $s$ to 7 gives $z=-2.26$ and the opposite decision.`, k: 'warn', t: 'Rounding matters' }])
  ]}
]});
})();
