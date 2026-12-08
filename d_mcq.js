(() => { const R = String.raw; const M = window.MCQ = [];
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const q = (t, qq, o, sol) => { const u = [o[0]]; for (const x of o.slice(1)) if (!u.includes(x) && u.length < 4) u.push(x); const idx = u.map((_, i) => i).sort(() => rnd() - 0.5); M.push({ t, q: qq, opts: idx.map(i => u[i]), a: idx.indexOf(0), sol }); };
const f = (x, d = 4) => { let s = (+x).toFixed(d); if (/^-0\.?0*$/.test(s)) s = s.slice(1); return s; };
const erf = x => { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; };
const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
const fact = n => n <= 1 ? 1 : n * fact(n - 1);
const D = 'Describing data', CT = 'Counting', P = 'Probability', RV = 'Discrete random variables', ND = 'Binomial, Poisson, geometric', CR = 'Continuous random variables', NO = 'Normal distribution', LC = 'Linear combinations', CI = 'Sampling and confidence intervals', HT = 'Hypothesis testing';

/* ---------- Describing data ---------- */
q(D, R`The number of cars passing a toll booth per minute is…`, ['discrete quantitative', 'continuous quantitative', 'ordinal qualitative', 'nominal qualitative'], R`It is a count, so discrete quantitative.`);
q(D, R`Customer satisfaction rated "poor / fair / good / excellent" is…`, ['ordinal qualitative', 'nominal qualitative', 'discrete quantitative', 'continuous quantitative'], R`Categories with a natural order: ordinal.`);
q(D, R`The mean salary of all engineers in Jamaica is a…`, ['parameter', 'statistic', 'sample', 'variable'], R`It describes the whole population, so it is a parameter (usually unknown).`);
q(D, R`For whole-number data, the class 40–49 has boundaries…`, ['39.5 and 49.5', '40 and 49', '40 and 50', '39 and 50'], R`Halfway to the neighbouring classes, so bars touch: 39.5 to 49.5.`);
q(D, R`A class 30–60 (width 30) has frequency 24. Its frequency density is…`, ['0.8', '24', '30', '1.25'], R`$\frac{24}{30}=0.8$. With unequal widths, histogram heights must be densities.`);
q(D, R`On an ogive, cumulative frequency is plotted against…`, ['the upper class boundary', 'the class midpoint', 'the lower class boundary', 'the class width'], R`Cumulative frequency counts values BELOW a point, i.e. below each upper boundary.`);
q(D, R`In a right-skewed distribution, typically…`, ['mode < median < mean', 'mean < median < mode', 'mean = median = mode', 'median < mode < mean'], R`The long right tail pulls the mean up past the median.`);
q(D, R`Which measure is most resistant to an extreme outlier?`, ['median', 'mean', 'range', 'standard deviation'], R`The median depends only on the middle position(s).`);
q(D, R`The mean of 9 ages is 46; eight of them total 368. The ninth age is…`, ['46', '50', '41', '414'], R`Total $9\times46=414$; $414-368=46$.`);
q(D, R`Data have $Q_1=42$ and $Q_3=78.25$. The upper outlier fence is…`, ['132.625', '114.5', '120.25', '96.375'], R`$IQR=36.25$; $Q_3+1.5\,IQR=78.25+54.375=132.625$.`);
q(D, R`Each value in a data set (mean 6, variance 3) is multiplied by 4. The new variance is…`, ['48', '12', '24', '3'], R`Variance scales by $4^2=16$: $3\times16=48$.`);
q(D, R`5 is added to every value. The standard deviation…`, ['is unchanged', 'increases by 5', 'increases by 25', 'increases by √5'], R`Shifting every value does not change the distances between them.`);
q(D, R`Chebyshev: at least what fraction of any data set lies within 2 standard deviations of the mean?`, ['75%', '95%', '50%', '68%'], R`$1-\frac1{2^2}=\frac34$. (95% is the empirical rule for bell-shaped data only.)`);
[[[2, 4, 4, 5, 7, 8], 'small'], [[10, 12, 15, 15, 18, 20, 22], 'odd'], [[3.4, 2.5, 4.8, 2.9, 3.6], 'paint']].forEach(([d]) => {
  const n = d.length, m = d.reduce((a, b) => a + b) / n, ss = d.reduce((a, b) => a + (b - m) ** 2, 0), s = Math.sqrt(ss / (n - 1)), sp = Math.sqrt(ss / n);
  q(D, R`The sample standard deviation of ${d.join(', ')} is…`, [f(s, 3), f(sp, 3), f(ss / (n - 1), 3), f(s * s / n, 3)], R`$\bar x=${f(m, 3)}$, $\sum(x-\bar x)^2=${f(ss, 3)}$, $s=\sqrt{\frac{${f(ss, 3)}}{${n - 1}}}=${f(s, 3)}$. Divide by $n-1$, not $n$ (that gives ${f(sp, 3)}).`);
});
q(D, R`Grouped data: cumulative frequency 35 up to 49.5, the 50–59 class has frequency 25, $n=100$. The estimated median is…`, ['55.5', '54.5', '50.0', '59.5'], R`$49.5+\frac{50-35}{25}\times10=55.5$.`);

/* ---------- Counting ---------- */
q(CT, R`Number of ways to arrange 6 different books in a row?`, ['720', '36', '120', '6'], R`$6!=720$.`);
q(CT, R`Number of ways to seat 5 people at a round table?`, ['24', '120', '60', '5'], R`$(5-1)!=24$.`);
q(CT, R`Number of 4-letter arrangements of the letters of BOOK?`, ['12', '24', '6', '4'], R`$\frac{4!}{2!}=12$ (O repeated).`);
q(CT, R`Ways to choose a team of 3 from 10 people?`, ['120', '720', '30', '1000'], R`$\binom{10}3=120$; order does not matter.`);
q(CT, R`Ways to choose a president, secretary and treasurer from 10 people?`, ['720', '120', '30', '1000'], R`Distinct roles: order matters, $^{10}P_3=720$.`);
q(CT, R`4-digit PINs from 0–9 with repetition allowed?`, ['10000', '5040', '210', '9000'], R`$10^4$.`);
q(CT, R`Ways to arrange A, B, C, D, E in a line with A and B together?`, ['48', '24', '120', '72'], R`Block AB: $4!\times2!=48$.`);
q(CT, R`Ways to arrange A, B, C, D, E in a line with A and B NOT together?`, ['72', '48', '96', '120'], R`$5!-48=72$.`);
q(CT, R`A committee of 4 from 5 men and 3 women must have exactly 2 women. How many?`, ['30', '70', '15', '60'], R`$\binom32\binom52=3\times10=30$.`);
q(CT, R`If $^nP_r=3024$ and $^nC_r=126$, then $r=$`, ['4', '3', '5', '9'], R`$r!=\frac{3024}{126}=24$, so $r=4$.`);
q(CT, R`Arrangements of the letters of STATISTICS?`, [R`$\frac{10!}{3!\,3!\,2!}$`, R`$10!$`, R`$\frac{10!}{3!\,3!}$`, R`$\frac{10!}{3!\,2!}$`], R`S×3, T×3, I×2.`);
q(CT, R`Each of 20 people shakes hands with every other person once. Number of handshakes?`, ['190', '380', '400', '20'], R`$\binom{20}2=190$ (a handshake has no order; cards sent would be $20\times19$).`);

/* ---------- Probability ---------- */
q(P, R`$P(A)=0.4$, $P(B)=0.5$, $P(A\cap B)=0.2$. $P(A\cup B)=$`, ['0.7', '0.9', '0.2', '0.5'], R`$0.4+0.5-0.2=0.7$.`);
q(P, R`Same events: are $A$ and $B$ independent?`, ['Yes, since 0.4 × 0.5 = 0.2', 'No, since P(A∩B) ≠ 0', 'No, since 0.4 + 0.5 ≠ 1', 'Cannot tell'], R`$P(A)P(B)=0.2=P(A\cap B)$.`);
q(P, R`$P(A)=\frac13$, $P(B)=\frac14$, P(exactly one) $=\frac5{12}$. $P(A\cap B)=$`, ['1/12', '1/6', '5/12', '1/4'], R`$\frac13+\frac14-2x=\frac5{12}\Rightarrow x=\frac1{12}$.`);
q(P, R`$A$, $B$ mutually exclusive, $P(A)=0.3$, $P(B)=0.5$. $P(A\cup B)=$`, ['0.8', '0.65', '0.15', '0.5'], R`No overlap: $0.3+0.5$.`);
q(P, R`$A$, $B$ independent, $P(A)=0.3$, $P(B)=0.5$. $P(A\cup B)=$`, ['0.65', '0.8', '0.15', '0.35'], R`$0.3+0.5-0.15$.`);
q(P, R`$P(A\cap B)=0.06$, $P(B)=0.2$. $P(A|B)=$`, ['0.3', '0.012', '0.06', '0.26'], R`$\frac{0.06}{0.2}$.`);
q(P, R`Two fair dice. P(sum is 7)?`, ['1/6', '7/36', '1/12', '1/36'], R`6 of 36 outcomes.`);
q(P, R`P(at least one six in 4 rolls of a fair die)?`, [f(1 - (5 / 6) ** 4), f(4 / 6), f((1 / 6) ** 4), f((5 / 6) ** 4)], R`$1-\left(\frac56\right)^4=${f(1 - (5 / 6) ** 4)}$.`);
q(P, R`Two cards without replacement from 5 red and 3 green. P(both red)?`, ['5/14', '25/64', '5/8', '10/28 + 1/28'], R`$\frac58\cdot\frac47=\frac{20}{56}=\frac5{14}$.`);
[[[0.5, 0.3, 0.2], [0.02, 0.03, 0.04]], [[0.6, 0.4], [0.03, 0.05]], [[0.45, 0.35, 0.2], [0.01, 0.03, 0.05]], [[0.7, 0.3], [0.02, 0.06]]].forEach(([pr, dr]) => {
  const tot = pr.reduce((a, p, i) => a + p * dr[i], 0), post = pr[0] * dr[0] / tot;
  const desc = pr.map((p, i) => `${'ABC'[i]} makes ${Math.round(p * 100)}% (${Math.round(dr[i] * 100)}% defective)`).join('; ');
  q(P, R`${desc}. P(a random item is defective)?`, [f(tot), f(dr.reduce((a, b) => a + b) / dr.length), f(tot * 2), f(1 - tot)], R`Total probability: $${pr.map((p, i) => p + '(' + dr[i] + ')').join('+')}=${f(tot)}$.`);
  q(P, R`${desc}. An item is defective. P(it came from A)?`, [f(post), f(pr[0] * dr[0]), f(pr[0]), f(dr[0] / tot)], R`Bayes: $\frac{${pr[0]}(${dr[0]})}{${f(tot)}}=${f(post)}$.`);
});
q(P, R`Disease prevalence 1 in 10,000; test sensitivity 98%, false-positive rate 1%. P(disease | positive) is about…`, ['0.0097', '0.98', '0.5', '0.0001'], R`$\frac{0.000098}{0.000098+0.009999}=0.0097$. False positives dominate.`);
q(P, R`If $A$ and $B$ are mutually exclusive with positive probabilities, then they are…`, ['dependent', 'independent', 'complementary', 'equally likely'], R`$P(A\cap B)=0\ne P(A)P(B)$.`);

/* ---------- Discrete random variables ---------- */
q(RV, R`$P(X=x)=kx$ for $x=1,2,3,4$. $k=$`, ['0.1', '0.25', '0.4', '1'], R`$k(1+2+3+4)=1$.`);
q(RV, R`$x$: 1, 2, 3, 4, 5 with $P$: 0.1, 0.3, 0.2, 0.3, 0.1. $E(X)=$`, ['3', '2.5', '3.2', '15'], R`$0.1+0.6+0.6+1.2+0.5=3$.`);
q(RV, R`Same distribution: $\mathrm{Var}(X)=$`, ['1.4', '10.4', '1.18', '9'], R`$E(X^2)=10.4$; $10.4-9=1.4$.`);
q(RV, R`$\mathrm{Var}(X)=1.4$. $\mathrm{Var}(2X-4)=$`, ['5.6', '-1.2', '1.6', '2.8'], R`$2^2(1.4)$; the $-4$ disappears.`);
q(RV, R`$E(X)=3$. $E(2X+3)=$`, ['9', '6', '12', '3'], R`$2(3)+3$.`);
q(RV, R`$\mathrm{Var}(X)=1$. $\mathrm{Var}(2-5X)=$`, ['25', '-3', '5', '-25'], R`$(-5)^2(1)$.`);
q(RV, R`$P(X=x)=a(3/4)^x$ for $x=0,1,2,\dots$ $a=$`, ['1/4', '3/4', '1', '4'], R`Geometric series: $\frac{a}{1-3/4}=4a=1$.`);
q(RV, R`$P(X=x)=a(3-x)$ for $x=0,1,2$; $P(X=3)=b$; $E(X)=1.6$. $(a,b)=$`, ['(0.1, 0.4)', '(0.2, 0.4)', '(0.1, 0.6)', '(0.15, 0.1)'], R`$6a+b=1$, $4a+3b=1.6$.`);
q(RV, R`A CDF jumps by 0.2 at 0, 0.5 at 1 and 0.3 at 3. $E(X)=$`, ['1.4', '1.0', '1.24', '2.0'], R`$0(0.2)+1(0.5)+3(0.3)=1.4$.`);
q(RV, R`For a discrete $X$, $F(3)-F(1)$ equals…`, ['P(X = 2) + P(X = 3)', 'P(X = 1) + P(X = 2) + P(X = 3)', 'P(X = 3) − P(X = 1)', 'P(1 < X < 3)'], R`$P(1<X\le3)$.`);
q(RV, R`$E\left(\frac1X\right)$ for $P(X=1)=P(X=2)=\frac12$?`, ['0.75', '0.667', '1.5', '0.5'], R`$\frac12(1)+\frac12\left(\frac12\right)=0.75$. Not $\frac1{E(X)}=0.667$.`);
q(RV, R`Two socks from 5 brown, 3 green without replacement. $P(X=1)$ where $X$ = brown?`, ['15/28', '15/56', '3/28', '5/14'], R`$\frac{\binom51\binom31}{\binom82}=\frac{15}{28}$.`);

/* ---------- Named discrete ---------- */
[[10, 0.3, 3], [8, 0.5, 4], [15, 0.29, 5], [7, 0.15, 2]].forEach(([n, p, k]) => {
  const v = C(n, k) * p ** k * (1 - p) ** (n - k);
  q(ND, R`$X\sim\mathrm{Bin}(${n},${p})$. $P(X=${k})=$`, [f(v), f(p ** k * (1 - p) ** (n - k)), f(C(n, k) * p ** k), f(1 - v)], R`$\binom{${n}}{${k}}(${p})^{${k}}(${f(1 - p, 2)})^{${n - k}}=${f(v)}$.`);
});
q(ND, R`$X\sim\mathrm{Bin}(7,0.15)$. $P(X\ge2)=$`, [f(1 - 0.85 ** 7 - 7 * 0.15 * 0.85 ** 6), f(0.85 ** 7), f(7 * 0.15 * 0.85 ** 6), f(1 - 0.85 ** 7)], R`$1-P(0)-P(1)$.`);
q(ND, R`Mean and variance of $\mathrm{Bin}(20,0.2)$?`, ['4 and 3.2', '4 and 4', '0.2 and 3.2', '20 and 4'], R`$np=4$; $np(1-p)=3.2$.`);
q(ND, R`Most likely value of $\mathrm{Bin}(75,0.06)$?`, ['4', '5', '4.5', '3'], R`Integer part of $(n+1)p=4.56$.`);
[[2, 3], [6, 5], [4, 2], [3.5, 3]].forEach(([l, k]) => {
  const v = Math.exp(-l) * l ** k / fact(k);
  q(ND, R`$X\sim\mathrm{Po}(${l})$. $P(X=${k})=$`, [f(v), f(Math.exp(-l) * l ** k), f(l ** k / fact(k) / 10), f(1 - v)], R`$e^{-${l}}\frac{${l}^{${k}}}{${k}!}=${f(v)}$.`);
});
q(ND, R`Arrivals average 6 per hour. For a 20-minute period, $\lambda=$`, ['2', '6', '3', '1/3'], R`$6\times\frac{20}{60}$.`);
q(ND, R`$X\sim\mathrm{Po}(2)$. $P(X\ge2)=$`, [f(1 - 3 * Math.exp(-2)), f(1 - Math.exp(-2)), f(2 * Math.exp(-2)), f(3 * Math.exp(-2))], R`$1-e^{-2}(1+2)$.`);
q(ND, R`$X\sim\mathrm{Po}(\lambda)$ with $P(X=0)=0.6$. $\mathrm{Var}(X)=$`, [R`$\ln(5/3)$`, R`$0.6$`, R`$\sqrt{\ln(5/3)}$`, R`$\ln 0.6$`], R`$\lambda=-\ln0.6=\ln\frac53$; variance $=\lambda$.`);
q(ND, R`$X\sim\mathrm{Geo}(0.4)$ (course formula). $P(X=3)=$`, [f(0.6 ** 2 * 0.4), f(0.4 ** 2 * 0.6), f(0.6 ** 3 * 0.4), f(0.4 ** 3)], R`$(1-p)^{2}p=0.36(0.4)$.`);
q(ND, R`$X\sim\mathrm{Geo}(p)$, $P(X=2)=0.24$, $p<0.5$. $P(X=1)=$`, ['0.4', '0.6', '0.24', '0.76'], R`$p(1-p)=0.24\Rightarrow p=0.4$.`);
q(ND, R`$X\sim\mathrm{Geo}(0.25)$. $E(X)$ and $\mathrm{Var}(X)$?`, ['4 and 12', '4 and 3', '0.25 and 12', '4 and 16'], R`$\frac1p=4$; $\frac{1-p}{p^2}=\frac{0.75}{0.0625}=12$.`);
q(ND, R`Which situation is best modelled by a Poisson distribution?`, ['flaws per metre of cable', 'heads in 10 coin tosses', 'tosses until the first head', 'height of a student'], R`Random events at a constant rate in space.`);

/* ---------- Continuous ---------- */
q(CR, R`$f(x)=kx$ on $[0,1]$, $k(2-x)$ on $[1,2]$. $k=$`, ['1', '2', '0.5', '0.25'], R`Triangle, base 2, height $k$: area $k=1$.`);
q(CR, R`For a continuous $X$, $P(X=2)=$`, ['0', 'f(2)', 'F(2)', 'cannot be found'], R`A point has no area.`);
q(CR, R`$f(x)=\frac x3$ on $[0,2]$, $-\frac{2x}3+2$ on $[2,3]$. $F(2)=$`, ['2/3', '1/3', '1', '4/3'], R`$\int_0^2\frac x3dx=\frac46$.`);
q(CR, R`Same pdf: $P(1\le X\le2.5)=$`, ['0.75', '0.5', '0.9167', '0.6667'], R`$F(2.5)-F(1)=0.9167-0.1667$.`);
q(CR, R`Mode of $f(x)=\frac{x(6-x)^2}{108}$ on $[0,6]$?`, ['2', '3', '6', '0'], R`$f'\propto(6-x)(6-3x)$.`);
q(CR, R`Median of $f(x)=\frac{2}{81}(9-x)$ on $[0,9]$?`, ['2.64', '4.5', '3', '6.36'], R`$\frac{18m-m^2}{81}=\frac12\Rightarrow m=9-\sqrt{40.5}$.`);
q(CR, R`$F(t)=1-k(15-t)^2$ on $[0,15)$ is a CDF. $k=$`, ['1/225', '1/15', '1/30', '225'], R`$F(0)=0$.`);
q(CR, R`$f(x)=4(x-x^3)$ on $[0,1]$. Mode?`, [f(1 / Math.sqrt(3), 3), '0.5', '1', f(1 / 3, 3)], R`$1-3x^2=0$.`);
q(CR, R`$X$ exponential with mean 15. $P(X>15)=$`, [f(Math.exp(-1), 3), f(1 - Math.exp(-1), 3), '0.5', f(Math.exp(-15), 3)], R`$e^{-15/15}=e^{-1}$.`);
q(CR, R`Median of an exponential distribution with rate $\lambda$?`, [R`$\frac{\ln2}{\lambda}$`, R`$\frac1\lambda$`, R`$\frac1{2\lambda}$`, R`$\lambda\ln2$`], R`$1-e^{-\lambda m}=\frac12$.`);
q(CR, R`Mean of $U(7,8)$?`, ['7.5', '1', '0.5', '15'], R`$\frac{a+b}2$.`);
q(CR, R`$f(x)=kx$ on $[0,1]$, $k$ on $(1,3]$. $k=$`, ['0.4', '0.5', '1/3', '2.5'], R`$\frac k2+2k=1$.`);

/* ---------- Normal ---------- */
[[20, 4, 25, 'le'], [65, 10, 50, 'le'], [205, 10, 200, 'gt'], [7, 1.5, 10 + 2 / 3, 'gt'], [130, 8, 150, 'le']].forEach(([mu, s, x, k]) => {
  const z = (x - mu) / s, p = k === 'le' ? Phi(z) : 1 - Phi(z);
  q(NO, R`$X\sim N(${mu},${s}^2)$. $P(X${k === 'le' ? '\\le' : '>'}${+x.toFixed(2)})=$`, [f(p), f(1 - p), f(k === 'le' ? Phi((x - mu) / (s * s)) : 1 - Phi((x - mu) / (s * s))), f(Math.abs(Phi(z) - 0.5)), f(Math.min(0.9999, p * 2))], R`$z=\frac{${+x.toFixed(2)}-${mu}}{${s}}=${f(z, 2)}$; ${k === 'le' ? '$\\Phi(z)$' : '$1-\\Phi(z)$'} $=${f(p)}$. Divide by the standard deviation, not the variance.`);
});
q(NO, R`$X\sim N(1550,46225)$. The value with $z=1.3$ is about…`, ['1830', '61643', '1271', '1610'], R`$\sigma=215$; $1550+1.3(215)$.`);
q(NO, R`$X\sim N(20,16)$, $P(X\le c)=0.7$. $c\approx$`, ['22.1', '17.9', '22.8', '20.7'], R`$z=0.524$; $20+4(0.524)$.`);
q(NO, R`$\Phi(-1.5)=$`, ['0.0668', '0.9332', '-0.9332', '0.5'], R`$1-\Phi(1.5)$.`);
q(NO, R`$P(-1.96<Z<1.96)=$`, ['0.95', '0.975', '0.90', '0.68'], R`$2(0.975)-1$.`);
q(NO, R`Continuity correction: $P(X\ge70)$ for binomial $X$ becomes…`, ['P(Y > 69.5)', 'P(Y > 70.5)', 'P(Y > 70)', 'P(Y < 69.5)'], R`70 is included; its bar starts at 69.5.`);
q(NO, R`$\mathrm{Bin}(20,0.2)$: normal approximation to $P(X\le3)$?`, [f(Phi((3.5 - 4) / Math.sqrt(3.2)), 3), f(Phi((3 - 4) / Math.sqrt(3.2)), 3), f(Phi((3.5 - 4) / 3.2), 3), '0.411'], R`$\Phi\left(\frac{3.5-4}{\sqrt{3.2}}\right)$. (0.411 is the exact binomial.)`);
q(NO, R`The normal approximation to $\mathrm{Bin}(n,p)$ is reasonable when…`, ['np > 5 and n(1 − p) > 5', 'n < 30', 'p = 0.5 only', 'np < 5'], R`Course rule.`);
q(NO, R`$X$ normal, mean 100, $P(X<90)=0.228$. $P(90<X<110)=$`, ['0.544', '0.772', '0.228', '0.456'], R`Symmetry: $1-2(0.228)$.`);

/* ---------- Linear combinations ---------- */
q(LC, R`$X$, $Y$ independent: $\mathrm{Var}(X)=4$, $\mathrm{Var}(Y)=9$. $\mathrm{Var}(X-Y)=$`, ['13', '-5', '5', '√13'], R`Variances add.`);
q(LC, R`$E(X)=5$, $E(Y)=-2$. $E(3X-2Y+4)=$`, ['23', '15', '7', '19'], R`$15+4+4$.`);
q(LC, R`$\mathrm{Var}(X)=4$, $\mathrm{Var}(Y)=9$, independent. $\mathrm{Var}(3X-2Y+4)=$`, ['72', '0', '18', '76'], R`$9(4)+4(9)$.`);
q(LC, R`Five independent bags each $N(4.1, 0.12^2)$. Variance of their total?`, ['0.072', '0.36', '0.0144', '0.6'], R`$5(0.0144)$.`);
q(LC, R`One bag $X\sim N(4.1,0.12^2)$. Variance of $5X$?`, ['0.36', '0.072', '0.6', '0.0144'], R`$25(0.0144)$.`);
q(LC, R`$X\sim N(10,4)$, $Y\sim N(8,9)$ independent. The SD of $2X-Y$?`, ['5', '1', '√7', '25'], R`$\sqrt{4(4)+9}$.`);
q(LC, R`Orange $N(205,10^2)$, lemon $N(75,3^2)$. Variance of orange − 3 × lemon?`, ['181', '109', '127', '19'], R`$100+9(9)$.`);
q(LC, R`3 sugar $N(500,20^2)$ + 5 coffee $N(200,12^2)$ + 350 g purse. Mean and variance of the total?`, ['2850 and 1920', '2850 and 2270', '2500 and 1920', '2850 and 26 400'], R`Purse adds to the mean only.`);

/* ---------- Sampling and CIs ---------- */
q(CI, R`$\mu=100$, $\sigma=24$, $n=64$. Standard error of $\bar X$?`, ['3', '24', '0.375', '8'], R`$\frac{24}{8}$.`);
q(CI, R`The CLT says that for large $n$, $\bar X$ is approximately…`, [R`$N(\mu,\sigma^2/n)$`, R`$N(\mu,\sigma^2)$`, R`$N(0,1)$`, 'the same shape as the population'], R`Whatever the population shape.`);
q(CI, R`Why divide by $n-1$ in $s^2$?`, ['to make it unbiased for σ²', 'to make it larger than σ²', 'because the mean is unknown to the sample', 'it is a convention only'], R`$E(S^2)=\sigma^2$ with $n-1$.`);
q(CI, R`$n=20$, $\sum x=232.6$, $\sum x^2=2756.22$. Unbiased $s^2$?`, ['2.689', '2.554', '137.8', '11.63'], R`$\frac{2756.22-2705.138}{19}$.`);
q(CI, R`Critical value for a 90% CI (z)?`, ['1.645', '1.282', '1.96', '2.576'], R`5% in each tail.`);
q(CI, R`Critical value for a 92% CI (z)?`, ['1.751', '1.645', '1.405', '1.96'], R`4% in each tail: $\Phi(z)=0.96$.`);
q(CI, R`$\bar x=11.63$, $\sigma^2=5$, $n=20$. 90% CI?`, ['(10.81, 12.45)', '(10.65, 12.61)', '(11.27, 11.99)', '(9.95, 13.31)'], R`$11.63\pm1.645(0.5)$.`);
q(CI, R`457 of 1000 say yes. 95% CI for $p$?`, ['(0.426, 0.488)', '(0.441, 0.473)', '(0.426, 0.500)', '(0.407, 0.507)'], R`$0.457\pm1.96(0.01575)$.`);
q(CI, R`Twenty independent 95% CIs are computed. Expected number containing the parameter?`, ['19', '20', '1', '18'], R`$20\times0.95$.`);
q(CI, R`To halve the margin of error (same confidence), the sample size must be…`, ['multiplied by 4', 'doubled', 'halved', 'multiplied by 2√2'], R`Margin $\propto\frac1{\sqrt n}$.`);
q(CI, R`Sample size for margin 0.04, 95%, $\hat p=0.28$?`, ['485', '484', '600', '242'], R`$\frac{1.96^2(0.28)(0.72)}{0.04^2}=484.04$; round UP.`);
q(CI, R`Small sample ($n=10$), σ unknown, normal population. The CI uses…`, [R`$t$ with 9 df`, R`$z$`, R`$t$ with 10 df`, 'Chebyshev'], R`$t_{n-1}$ with $s$.`);

/* ---------- Hypothesis testing ---------- */
q(HT, R`"Is there evidence the mean has increased from 50?" $H_1$:`, [R`$\mu>50$`, R`$\mu\ne50$`, R`$\mu<50$`, R`$\mu=50$`], R`"Increased" → one-tailed upper.`);
q(HT, R`The null hypothesis always contains…`, ['an equals sign', 'the sample mean', 'a > sign', 'the p-value'], R`$H_0$: the parameter equals a specific value.`);
q(HT, R`$H_0:p=0.2$, $n=200$, $\hat p=0.11$. Test statistic?`, ['−3.18', '−4.07', '−0.09', '−2.33'], R`$\frac{-0.09}{\sqrt{0.16/200}}$. Use $p_0$, not $\hat p$ (that gives −4.07).`);
q(HT, R`Upper-tail test at 1%: critical z?`, ['2.326', '2.576', '1.645', '1.96'], R`$\Phi(2.326)=0.99$.`);
q(HT, R`Two-tailed test at 5%, $z=1.59$. Decision?`, ['do not reject H0', 'reject H0', 'accept H1', 'need more data'], R`$|z|<1.96$.`);
q(HT, R`$z=2.83$, $H_1:\mu>50$, $\alpha=5\%$. Decision?`, ['reject H0', 'do not reject H0', 'accept H0', 'cannot tell'], R`$2.83>1.645$.`);
q(HT, R`A Type I error is…`, ['rejecting a true H0', 'not rejecting a false H0', 'rejecting a false H0', 'a calculation mistake'], R`Its probability is $\alpha$.`);
q(HT, R`A Type II error is…`, ['not rejecting a false H0', 'rejecting a true H0', 'using the wrong table', 'a p-value above 1'], R`Probability $\beta$; power $=1-\beta$.`);
q(HT, R`p-value 0.016, $\alpha=0.01$. Decision?`, ['do not reject H0', 'reject H0', 'reject H1', 'accept H0 as true'], R`$0.016>0.01$.`);
q(HT, R`26 of 1000 men vs 12 of 1000 women. Pooled proportion?`, ['0.019', '0.038', '0.014', '0.026'], R`$\frac{38}{2000}$.`);
q(HT, R`Scouts (n=100) mean 27.53, guides (n=144) mean 26.81, σ=3.48. z for the difference?`, ['1.59', '0.72', '2.07', '0.21'], R`$\frac{0.72}{3.48\sqrt{1/100+1/144}}$.`);
q(HT, R`Before/after weights for the same 10 people should be analysed with…`, ['a t-test on the differences', 'a two-sample z-test', 'a proportion test', 'a chi-square test'], R`Paired data.`);
q(HT, R`Lowering α from 5% to 1% (same data) makes a Type II error…`, ['more likely', 'less likely', 'impossible', 'unchanged'], R`A stricter test rejects less often, so it misses more false nulls.`);
})();
