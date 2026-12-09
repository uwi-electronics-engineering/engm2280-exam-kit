window.LECQ = window.LECQ || {};
(() => { const R = String.raw; const L = (n, ch, q, s) => ({ n, ch, q, s }); const Q = window.LECQ;

Q.desc = [
L('Example 1 (ungrouped data)', 1, [
  R`The table shows the examination marks of 18 UWI students on simple linear regression:`,
  { tb: [[R`16`, R`9`, R`10`, R`9`, R`14`, R`3`], [R`11`, R`11`, R`0`, R`7`, R`6`, R`5`], [R`17`, R`18`, R`17`, R`9`, R`5`, R`9`]], nohead: true },
  R`Arrange the raw data into a frequency distribution. How many students gained 10 marks or more?`],
  [R`**Step 1: put the marks in order.** 0, 3, 5, 5, 6, 7, 9, 9, 9, 9, 10, 11, 11, 14, 16, 17, 17, 18. The lowest mark is 0 and the highest is 18.`,
   R`**Step 2: choose classes.** The range is 18, so four classes of width 5 cover it neatly: 0–4, 5–9, 10–14, 15–19.`,
   R`**Step 3: tally.**`,
   { tb: [[R`Mark`, R`0–4`, R`5–9`, R`10–14`, R`15–19`, R`Total`], [R`Frequency`, R`2`, R`8`, R`4`, R`4`, R`18`]] },
   R`**Step 4: answer the question.** Marks of 10 or more are in the last two classes: $4+4=$ **8 students**.`,
   R`This is exactly why raw data are grouped: the question "how many scored 10 or more?" is hard to answer from the jumbled list and easy from the table. Always check the frequencies add back to the total (18).`]),
L('Example 1.4.1', 1, [
  R`The masses (kg) of 100 youngsters are given below. Group the data into a frequency distribution using classes 20–29, 30–39, … , 80–89.`, { tb: [[R`70`, R`38`, R`54`, R`47`, R`68`, R`51`, R`34`, R`45`, R`65`, R`82`], [R`67`, R`22`, R`73`, R`56`, R`74`, R`35`, R`85`, R`52`, R`41`, R`38`], [R`62`, R`57`, R`75`, R`53`, R`44`, R`60`, R`68`, R`59`, R`50`, R`28`], [R`38`, R`40`, R`64`, R`45`, R`77`, R`52`, R`53`, R`47`, R`56`, R`72`], [R`51`, R`80`, R`54`, R`61`, R`69`, R`52`, R`35`, R`79`, R`68`, R`57`], [R`32`, R`51`, R`33`, R`42`, R`73`, R`26`, R`84`, R`40`, R`56`, R`74`], [R`55`, R`45`, R`67`, R`61`, R`58`, R`49`, R`37`, R`60`, R`76`, R`52`], [R`61`, R`34`, R`55`, R`82`, R`36`, R`78`, R`50`, R`48`, R`62`, R`60`], [R`53`, R`65`, R`74`, R`41`, R`62`, R`45`, R`21`, R`76`, R`35`, R`59`], [R`65`, R`88`, R`35`, R`48`, R`63`, R`70`, R`46`, R`55`, R`43`, R`36`]], nohead: true }],
  [R`Go through the table once, putting a tally mark against the class each value falls in (e.g. 70 → 70–79, 38 → 30–39). Then count the tallies.`,
   { tb: [[R`Mass (kg)`, R`20–29`, R`30–39`, R`40–49`, R`50–59`, R`60–69`, R`70–79`, R`80–89`], [R`Frequency`, R`4`, R`14`, R`17`, R`25`, R`20`, R`14`, R`6`]] },
   R`**Check:** $4+14+17+25+20+14+6=100$. ✓`,
   R`**Useful terms from this table:**`,
   { l: [R`**Class limits:** 20 and 29 are the lower and upper limits of the first class.`,
     R`**Class boundaries:** the masses were recorded to the nearest kg, so 20–29 really covers 19.5 to 29.5.`,
     R`**Class width:** $29.5-19.5=10$.`,
     R`**Class mark (midpoint):** $\frac{20+29}{2}=24.5$. This is the value used for the mean of grouped data.`] }]),
L('Histogram with unequal class widths', 1, [
  R`The amount of money collected (in thousands of dollars) from 300 persons involved in a sponsored walk is tabulated below. Draw a histogram to represent these data.`,
  { tb: [[R`Amount (thousands)`, R`1–2`, R`3–4`, R`5–10`, R`11–15`, R`16–25`, R`Total`], [R`Number of children`, R`20`, R`93`, R`90`, R`58`, R`39`, R`300`]] }],
  [R`**Why we can't just plot frequency:** the classes are different widths (5–10 covers six values, 1–2 only two). In a histogram the **area** of each bar must represent the frequency, so the height must be **frequency density**:`,
   { m: R`\text{frequency density}=\frac{\text{frequency}}{\text{class width}}` },
   R`**Step 1: class boundaries.** The amounts are whole numbers with gaps of 1 between classes, so each boundary is halfway: 0.5–2.5, 2.5–4.5, 4.5–10.5, 10.5–15.5, 15.5–25.5.`,
   R`**Step 2: widths and densities.**`,
   { tb: [[R`Class`, R`Boundaries`, R`Width`, R`Frequency`, R`Freq. density`], [R`1–2`, R`0.5–2.5`, R`2`, R`20`, R`10`], [R`3–4`, R`2.5–4.5`, R`2`, R`93`, R`46.5`], [R`5–10`, R`4.5–10.5`, R`6`, R`90`, R`15`], [R`11–15`, R`10.5–15.5`, R`5`, R`58`, R`11.6`], [R`16–25`, R`15.5–25.5`, R`10`, R`39`, R`3.9`]] },
   R`**Step 3: axes.** x-axis: amount (thousands of dollars), marked at the boundaries 0.5, 2.5, 4.5, 10.5, 15.5, 25.5 on an even scale. y-axis: "frequency density", 0 to 50 in steps of 10.`,
   R`**Step 4: draw** each bar from its lower to its upper boundary at its density height, with no gaps.`,
   R`**Check:** height × width gives back each frequency ($46.5\times2=93$, $3.9\times10=39$, …). The modal class is the tallest bar, 2.5–4.5 (3–4 thousand), even though 5–10 has almost the same frequency.`]),
L('Frequency from a histogram', 1, [
  R`The examination marks of a group of second-year statistics students are shown by a histogram with frequency density on the vertical axis. The bars are: −0.5 to 9.5 (height 0.8), 9.5 to 19.5 (height 2.1), 19.5 to 29.5 (height 5.3), 29.5 to 49.5 (height 1.45) and 49.5 to 79.5 (height 0.4). Construct the frequency distribution. How many students sat the examination?`],
  [R`Work backwards from the histogram rule: **frequency = class width × frequency density**.`,
   { tb: [[R`Marks`, R`Boundaries`, R`Width`, R`Freq. density`, R`Frequency`], [R`0–9`, R`−0.5–9.5`, R`10`, R`0.8`, R`8`], [R`10–19`, R`9.5–19.5`, R`10`, R`2.1`, R`21`], [R`20–29`, R`19.5–29.5`, R`10`, R`5.3`, R`53`], [R`30–49`, R`29.5–49.5`, R`20`, R`1.45`, R`29`], [R`50–79`, R`49.5–79.5`, R`30`, R`0.4`, R`12`]] },
   R`Number of students $=8+21+53+29+12=$ **123**.`,
   { n: [R`The heights are read off the graph in the slides, so read them carefully against the grid. A useful check: every frequency must come out as a whole number. If you get 28.7 students, you have misread a height.`], k: 'tip', t: 'Reading tip' }]),
L('Example 1.8.1', 1, [
  R`The compressive strengths (psi) of 80 aluminium–lithium alloy specimens are given below. Construct a stem-and-leaf diagram.`, { tb: [[R`105`, R`221`, R`183`, R`186`, R`121`, R`181`, R`180`, R`143`], [R`97`, R`154`, R`153`, R`174`, R`120`, R`168`, R`167`, R`141`], [R`245`, R`228`, R`174`, R`199`, R`181`, R`158`, R`176`, R`110`], [R`163`, R`131`, R`154`, R`115`, R`160`, R`208`, R`158`, R`133`], [R`207`, R`180`, R`190`, R`193`, R`194`, R`133`, R`156`, R`123`], [R`134`, R`178`, R`76`, R`167`, R`184`, R`135`, R`229`, R`146`], [R`218`, R`157`, R`101`, R`171`, R`165`, R`172`, R`158`, R`169`], [R`199`, R`151`, R`142`, R`163`, R`145`, R`171`, R`148`, R`158`], [R`160`, R`175`, R`149`, R`87`, R`160`, R`237`, R`150`, R`135`], [R`196`, R`201`, R`200`, R`176`, R`150`, R`170`, R`118`, R`149`]], nohead: true }],
  [R`**Step 1: choose the stem and leaf.** The values run from 76 to 245, so use the tens and hundreds as the **stem** and the units digit as the **leaf** (e.g. 183 → stem 18, leaf 3).`,
   R`**Step 2: write the stems 7 to 24 in a column**, then go through the data putting each leaf on its stem. **Step 3: rewrite each row with the leaves in order.**`,
   { out: `Stem | Leaf                 (key: 18 | 3 means 183 psi)
  7  | 6
  8  | 7
  9  | 7
 10  | 1 5
 11  | 0 5 8
 12  | 0 1 3
 13  | 1 3 3 4 5 5
 14  | 1 2 3 5 6 8 9 9
 15  | 0 0 1 3 4 4 6 7 8 8 8 8
 16  | 0 0 0 3 3 5 7 7 8 9
 17  | 0 1 1 2 4 4 5 6 6 8
 18  | 0 0 1 1 3 4 6
 19  | 0 3 4 6 9 9
 20  | 0 1 7 8
 21  | 8
 22  | 1 8 9
 23  | 7
 24  | 5` },
   R`**Check:** count the leaves: 80. ✓ Always include a **key**.`,
   R`**What it shows:** the data are roughly symmetric and bell-shaped, centred around 150–170 psi (the median is 161.5), with a few low values (76, 87, 97) and a few high ones (229, 237, 245). Unlike a histogram, every original value can still be read off.`])
];

Q.centre = [
L('Example 1.6.1', 1, [
  R`The lengths of 40 bean pods were measured to the nearest cm. Find the mean length, giving your answer to 3 significant figures.`,
  { tb: [[R`Length (cm)`, R`4–8`, R`9–13`, R`14–18`, R`19–23`, R`24–28`, R`29–33`], [R`Frequency`, R`2`, R`4`, R`7`, R`14`, R`8`, R`5`]] }],
  [R`For grouped data we don't know the exact values, so each class is represented by its **midpoint** $x$, and we estimate $\bar x=\frac{\sum fx}{\sum f}$.`,
   { tb: [[R`Class`, R`Midpoint $x$`, R`$f$`, R`$fx$`], [R`4–8`, R`6`, R`2`, R`12`], [R`9–13`, R`11`, R`4`, R`44`], [R`14–18`, R`16`, R`7`, R`112`], [R`19–23`, R`21`, R`14`, R`294`], [R`24–28`, R`26`, R`8`, R`208`], [R`29–33`, R`31`, R`5`, R`155`], [R`**Total**`, R``, R`**40**`, R`**825**`]] },
   { m: R`\bar x=\frac{825}{40}=20.625\approx\mathbf{20.6\ cm}` },
   R`Midpoint of 4–8 is $\frac{4+8}{2}=6$. (Using boundaries 3.5–8.5 gives the same midpoint, 6.) The answer is an **estimate** because we've assumed every value sits at its class midpoint.`]),
L('Examples 1.6.2 and 1.6.3', 1, [
  R`Find the median of (a) 4, 3, 4, 5, 8, 6, 8, 10, 8 and (b) 7, 5, 9, 15, 11, 5, 18, 12.`],
  [R`**Always order the data first.**`,
   R`**(a)** 3, 4, 4, 5, **6**, 8, 8, 8, 10. $n=9$ is odd, so the median is the $\frac{n+1}{2}=5$th value: **median = 6**.`,
   R`**(b)** 5, 5, 7, **9, 11**, 12, 15, 18. $n=8$ is even, so the median is halfway between the 4th and 5th values: $\frac{9+11}{2}=$ **10**.`,
   R`Note the median of (b), 10, is not one of the data values. That's fine for an even number of observations.`]),
L('Example 1.6.4', 1, [
  R`Find the mode of each set: (a) 2, 2, 5, 7, 9, 9, 9, 10, 10, 11, 12, 18 (b) 3, 5, 8, 10, 12, 15, 16 (c) 2, 3, 4, 4, 4, 5, 5, 7, 7, 7, 9`],
  [R`The mode is the value that occurs most often.`,
   { l: [R`**(a)** 9 appears three times, more than any other value: **mode = 9**.`,
     R`**(b)** Every value appears once: **there is no mode**.`,
     R`**(c)** 4 and 7 each appear three times: **two modes, 4 and 7** (the data are *bimodal*).`] },
   R`These three cases show the point made on the slide: a mode may not exist, and if it does exist it may not be unique.`])
];

Q.spread = [
L('Example 1.7.1', 1, [R`Find the range of the observations 2, 3, 3, 5, 5, 8, 10 and 12.`],
  [R`Range = largest − smallest $=12-2=$ **10**. The range is quick but uses only the two extreme values, so a single unusual value changes it a lot.`]),
L('Example 1.7.3 (coefficient of variation)', 1, [
  R`Measurements made with one micrometer of the diameter of a ball bearing have a mean of 3.92 mm and a standard deviation of 0.0152 mm, whereas measurements made with another micrometer of the unstretched length of a spring have a mean of 1.54 inches and a standard deviation of 0.0086 inch. Which of these two measuring instruments is relatively more precise?`],
  [R`The two standard deviations can't be compared directly: they are in different units (mm and inches) and measure objects of different sizes. The **coefficient of variation** removes the units by dividing by the mean:`,
   { m: R`CV=\frac{\sigma}{\mu}\times100\%` },
   { l: [R`Micrometer 1: $CV=\frac{0.0152}{3.92}\times100\%=0.39\%$`, R`Micrometer 2: $CV=\frac{0.0086}{1.54}\times100\%=0.56\%$`] },
   R`The first micrometer has the smaller relative spread, so **the first micrometer (the one measuring the ball bearing) is relatively more precise**.`]),
L('Examples 1.7.3 and 1.7.4 (quartiles)', 1, [
  R`(a) Find the lower and upper quartiles and the IQR of 3, 3, 5, 6, 8, 9, 12, 14, 19, 20, 24.`,
  R`(b) Find $Q_1$, $Q_2$, $Q_3$ and the IQR of 20, 23, 23, 26, 27, 28.`],
  [R`The lecture rule (data already in order): $Q_1$ is at position $0.25(n+1)$, $Q_2$ at $0.5(n+1)$ and $Q_3$ at $0.75(n+1)$. If a position is not a whole number, **interpolate** between the two neighbouring values.`,
   R`**(a)** $n=11$. $Q_1$: position $0.25\times12=3$, so $Q_1=5$. $Q_3$: position $0.75\times12=9$, so $Q_3=19$. $IQR=19-5=$ **14**.`,
   R`**(b)** $n=6$.`,
   { l: [R`$Q_1$: position $0.25\times7=1.75$. That is ¾ of the way from the 1st value (20) to the 2nd (23): $20+0.75(23-20)=$ **22.25**.`,
     R`$Q_2$: position 3.5, halfway between 23 and 26: **24.5**.`,
     R`$Q_3$: position 5.25, ¼ of the way from 27 to 28: **27.25**.`,
     R`$IQR=27.25-22.25=$ **5**.`] },
   { n: [R`The slide warns "there are variations to this definition". Some books use $n/4$ instead. On this course's exam, use the $(n+1)$ positions shown here.`], k: 'warn', t: 'Watch out' }]),
L('Example 1.8.2', 1, [R`Construct a box-and-whisker plot for 84, 38, 28, 72, 57, 74, 52, 60, 59, 36.`],
  [R`**Step 1: order.** 28, 36, 38, 52, 57, 59, 60, 72, 74, 84 ($n=10$).`,
   R`**Step 2: five-number summary** using the $(n+1)$ positions:`,
   { l: [R`Minimum 28, maximum 84.`, R`$Q_1$: position 2.75 → $36+0.75(38-36)=37.5$.`, R`Median: position 5.5 → $\frac{57+59}{2}=58$.`, R`$Q_3$: position 8.25 → $72+0.25(74-72)=72.5$.`] },
   R`**Step 3: outlier check.** $IQR=72.5-37.5=35$. Fences: $37.5-1.5(35)=-15$ and $72.5+1.5(35)=125$. Every value is inside, so there are **no outliers** and the whiskers go to 28 and 84.`,
   R`**Step 4: draw** a scaled axis, a box from 37.5 to 72.5 with a line at 58, and whiskers to 28 and 84.`,
   R`**Shape:** the median is slightly right of centre in the box ($58-37.5=20.5$ vs $72.5-58=14.5$), so the middle half has a slight **negative (left) skew**.`]),
L('Example 1.8.3', 1, [
  R`A class of 30 students completed a jigsaw and the times taken were recorded. Draw a boxplot from the summary statistics:`,
  { tb: [[R`Min`, R`Max`, R`$Q_1$`, R`Median`, R`$Q_3$`, R`Mean`], [R`11`, R`144`, R`42`, R`65.5`, R`78.25`, R`64.4`]] }],
  [R`**Step 1: check for outliers.** $IQR=78.25-42=36.25$.`,
   { l: [R`Lower fence $=42-1.5(36.25)=-12.375$: nothing is below it.`, R`Upper fence $=78.25+1.5(36.25)=132.625$: the maximum, **144, is an outlier**.`] },
   R`**Step 2: draw.** Box from 42 to 78.25, median line at 65.5. Left whisker to 11. The right whisker stops at the largest value that is not an outlier. We aren't given that value, so end the whisker at the fence (132.625) and mark 144 separately with a cross.`,
   R`**Step 3: comment on shape.** $Q_2-Q_1=23.5$ is larger than $Q_3-Q_2=12.75$, and the mean (64.4) is below the median (65.5): the times have a **negative skew** in the middle half, apart from one very slow student (144).`,
   { sim: 'desc', label: 'Check a boxplot in the Data lab' }])
];

Q.count = [
L('Example 2.1.1', 2, [R`A community consists of 10 women, each of whom has three children. If one woman and one of her children are to be chosen as mother and child of the year, how many different choices are possible?`],
  [R`Two stages. Choose the woman: 10 ways. For each woman, choose one of *her* children: 3 ways. By the counting principle, multiply: $10\times3=$ **30**.`]),
L('Example 2.1.2', 2, [R`A planning committee has 3 management, 4 social science, 5 sciences and 3 law and humanities students. A subcommittee of 4, consisting of one person from each category, is to be chosen. How many different subcommittees are possible?`],
  [R`Four independent choices, one from each group: $3\times4\times5\times3=$ **180**.`]),
L('Examples 2.1.3 and 2.1.4', 2, [R`How many different 7-place licence plates are possible if the first 3 places are letters and the final 4 are digits? How many if repetition among letters or numbers is prohibited?`],
  [R`**With repetition:** each letter position has 26 choices and each digit position has 10: $26^3\times10^4=$ **175 760 000**.`,
   R`**Without repetition:** the choices shrink by one each time: $26\times25\times24\times10\times9\times8\times7=$ **78 624 000**.`]),
L('Example 2.2.1', 2, [R`(i) Evaluate $\frac{10!}{8!}$. (ii) Express $\frac{9\times8\times7\times6}{4\times3\times2\times1}$ in factorial notation. (iii) Factorise $(n+1)!+n^2(n-1)!$.`],
  [R`**(i)** $\frac{10!}{8!}=\frac{10\times9\times8!}{8!}=10\times9=$ **90**.`,
   R`**(ii)** The top is $9\times8\times7\times6=\frac{9!}{5!}$ and the bottom is $4!$, so the expression is $\frac{9!}{5!\,4!}$ (which is $^9C_4=126$).`,
   R`**(iii)** Take out the smallest factorial, $(n-1)!$, using $(n+1)!=(n+1)n(n-1)!$:`,
   { m: R`(n+1)!+n^2(n-1)!=(n-1)!\big[(n+1)n+n^2\big]=(n-1)!\,(2n^2+n)=n(2n+1)(n-1)!` },
   R`This can also be written as $(2n+1)\,n!$.`]),
L('Examples 2.4.1 to 2.4.3', 2, [
  R`(a) In how many different ways can eight cards be dealt from a pack of 52 playing cards?`,
  R`(b) In how many ways can five girls be chosen from a class of twenty if the class prefect must be included?`,
  R`(c) A bookshelf holds six paperbacks and 12 hardbacks. If four books are taken from the shelf, how many combinations contain at least one paperback?`],
  [R`All three are **combinations**: the order of the cards or people doesn't matter.`,
   R`**(a)** $^{52}C_8=$ **752 538 150**.`,
   R`**(b)** The prefect is already in, so choose the other 4 from the remaining 19: $^{19}C_4=$ **3876**.`,
   R`**(c)** "At least one" is easiest by the complement: all selections minus those with **no** paperbacks.`,
   { m: R`{}^{18}C_4-{}^{12}C_4=3060-495=\mathbf{2565}` }]),
L('Examples 2.5.1 to 2.5.4', 2, [
  R`(a) How many ways can five books be arranged on a shelf?`,
  R`(b) How many different number plates can be formed if each is to contain the three letters A, C and E followed by the three digits 4, 7 and 8?`,
  R`(c) In how many ways can the letters of the word STATISTICS be arranged?`,
  R`(d) Find the number of ways to seat 4 people A, B, C and D at a round table.`],
  [R`**(a)** $5!=$ **120**.`,
   R`**(b)** Arrange the letters (3!) and, independently, the digits (3!): $3!\times3!=$ **36**.`,
   R`**(c)** STATISTICS has 10 letters: S ×3, T ×3, I ×2, A ×1, C ×1. Divide by the repeats:`,
   { m: R`\frac{10!}{3!\,3!\,2!}=\frac{3\,628\,800}{72}=\mathbf{50\,400}` },
   R`**(d)** In a ring only the positions *relative* to each other matter. Fix A in one seat, then arrange B, C, D in the other three: $(4-1)!=3!=$ **6**.`]),
L('Worked Exercise 1', 2, [
  R`1) A team of four is chosen at random from five girls and six boys. In how many ways can the team be chosen if (i) there are no restrictions (ii) there must be more boys than girls?`,
  R`2) A diagonal of a polygon is a line joining any two non-adjacent vertices. How many diagonals are there in a polygon of (a) five sides (b) $n$ sides?`,
  R`3) Four boys and two girls are to sit in a row. The two girls, M and J, insist on sitting together. In how many different ways can the six children be arranged?`,
  R`4) How many arrangements of the letters in the word GROUP start with a vowel?`],
  [R`**1 (i)** Choose 4 from 11: $^{11}C_4=$ **330**.`,
   R`**1 (ii)** "More boys than girls" in a team of 4 means 3 boys + 1 girl, or 4 boys:`,
   { m: R`{}^6C_3\times{}^5C_1+{}^6C_4=20\times5+15=\mathbf{115}` },
   R`**2 (a)** Each pair of vertices gives a line ($^5C_2=10$), but 5 of those lines are the sides: $10-5=$ **5 diagonals**.`,
   R`**2 (b)** $^nC_2-n=\frac{n(n-1)}{2}-n=$ $\mathbf{\frac{n(n-3)}{2}}$. Check: $n=5$ gives 5. ✓`,
   R`**3** Glue M and J into one block. Now arrange 5 items (4 boys + the block): $5!=120$. Inside the block they can sit MJ or JM: ×2. Total $=$ **240**.`,
   R`**4** GROUP has vowels O and U. Choose the first letter: 2 ways. Arrange the other 4 letters: $4!=24$. Total $=2\times24=$ **48**.`,
   { sim: 'count', label: 'Check these in the Counting calculator' }])
];
})();
