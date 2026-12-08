window.ADVICE = (() => { const R = String.raw; return {
  title: R`Test advice: how to sit the paper`,
  lead: R`Knowing the material is only half of it. These habits decide how many of the 40 marks you actually collect in two hours.`,
  tips: [
    { t: R`Prepare for the unexpected`, b: [
      R`The past papers show a clear pattern (data, probability, random variables, inference), but a real paper can reword a familiar question, combine topics, or pull something from an exercise set or problem paper you did not expect.`,
      R`**The marks may not match the work.** A 2-mark part can hide a long calculation (a grouped standard deviation), while a 6-mark Venn-diagram part can be quick. Judge a question by what it asks, not by its marks.`,
      R`Revise every chapter, not only the "favourite" questions, so nothing throws you off balance.`] },
    { t: R`Spend the first 5 minutes reading the whole paper`, b: [
      R`Before writing anything, read **every** question from start to finish.`,
      { l: [R`Mark the parts you can answer confidently.`, R`Note which parts are long (frequency tables, piecewise CDFs, grouped standard deviations) and which are quick (definitions, $E(aX+b)$, a geometric probability).`, R`Spot anything unclear that you may want to ask about.`] },
      R`Then **choose your plan of attack**: the order you will do the questions in and roughly how long each gets. Five minutes of planning saves far more than it costs.`] },
    { t: R`Answer what you know first, and go for the big marks`, b: [
      R`Start with the questions you are confident will earn the most marks. If time runs out, it runs out on the work you were least sure of, not on easy marks you never reached.`,
      R`Do not get stuck: if a part is not working after a few minutes, leave a gap, move on, and come back. Later parts often do not depend on earlier ones (if they do, use a sensible value and say so; method marks are still available).`] },
    { t: R`Ask questions in the first 15 minutes`, b: [
      R`If the lecturer is present, you may ask questions during the first 15 minutes. Use that window if a question is ambiguous (several past papers had typos: a pdf that does not integrate to 1, a missing probability). After 15 minutes you are on your own, so ask early.`] },
    { t: R`Show the method: the formula, then the numbers`, b: [
      R`The paper says "Show ALL WORKING" and "State ALL ASSUMPTIONS". Write the formula, substitute, then compute. Method marks usually outweigh the final number.`,
      { l: [R`Name the distribution: "Let $X\sim\mathrm{Bin}(20,0.2)$".`, R`State assumptions: independence, normality, $n$ large enough for the CLT, $\sigma$ known.`, R`For tests write all five parts, ending with a sentence in context.`, R`Keep 4 significant figures in working; round only the final answer.`] }] },
    { t: R`Use the formula sheet and tables`, b: [
      R`You get the summary-statistic, distribution, estimator, CLT and sample-proportion formulas, plus normal Tables 4 and 5. Know exactly what is there so you do not waste time, and know what is **not** there (CI and test formulas, critical values, continuity correction, linear-combination rules).`,
      R`Practise reading Table 4 backwards (probability → $z$) and Table 5 (percentage points) before the exam.`] },
    { t: R`Use the calculator well`, b: [
      R`Only a non-programmable calculator is allowed. Learn its statistics mode: it gives $\sum x$, $\sum x^2$, $\bar x$ and $s$ (often labelled $s_x$ or $\sigma_{n-1}$) instantly for raw data, which is a perfect check. Be sure you use $s$ (divide by $n-1$), not $\sigma_n$.`] },
    { t: R`Check before you move on`, b: [
      R`Probabilities between 0 and 1; frequencies adding to $n$; a CDF ending at 1; a variance that is positive; a median inside the range; a conclusion that matches the decision. Keep the last 10 minutes for checks.`] },
    { t: R`The night before and on the day`, b: [
      { l: [R`Skim the cheat sheet and formula sheet; redo the flashcards marked "review again".`, R`Bring pens, a pencil, a ruler (histograms, ogives, boxplots) and a calculator with fresh batteries.`, R`Sleep. Arithmetic goes wrong when you are tired.`, R`Arrive early, breathe, and start with your five-minute read-through.`] }] }
  ],
  budget: [
    [R`0–5 min`, R`Read the whole paper; plan your attack`],
    [R`5–15 min`, R`Ask about anything unclear; start your strongest question`],
    [R`Middle`, R`About 2.5 minutes per mark: roughly 15 min for a 6-mark Q1, 35 min for a 14-mark Q2`],
    [R`Last 10 min`, R`Check totals, probabilities, units, and that every part has something written`]
  ],
  links: [
    [R`Walpole, Myers, Myers & Ye, Probability and Statistics for Engineers and Scientists (course text)`, ''],
    [R`Interactive normal and t tables: the simulations tab of this kit`, ''],
    [R`Wolfram Alpha, for checking integrals and binomial sums`, 'https://www.wolframalpha.com/']
  ]
}; })();
