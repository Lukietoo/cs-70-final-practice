// Concentration Inequalities & LLN (Note 23). Source: CS 70 Fa26 Quiz 11, topic 1.
const CTX_CN = "Pass threshold: 2 of 3.";
const H_CNA = String.raw`Shift to distance from the mean: $X \ge a$ means $X - \mu \ge a - \mu$, which sits inside $|X - \mu| \ge a - \mu$. Then Chebyshev: $\mathrm{Var}(X)/(a-\mu)^2$.`;
const H_CNB = String.raw`Find $P[\text{one trial counted}]$ as a linear function of $p$ (total probability), so $\mathbb{E}[X] = n(\alpha p + \beta)$. Solve for $p$ and replace $\mathbb{E}[X]$ with $X$. Linearity proves unbiasedness.`;
const H_CNC = String.raw`Polling bound: $P[|\hat p - p| \ge \varepsilon] \le \frac{1}{4n\varepsilon^2}$. Set it equal to $\delta = 0.1$ and solve for $\varepsilon$.`;

Q("concentration", "Quiz 11 (9am) 1(a)", { ctx: CTX_CN,
  stem: String.raw`Let $X$ be a random variable such that $\mathbb{E}[X] = 8$ and $\mathrm{Var}(X) = 4$. Use Chebyshev's Inequality to find the best upper bound you can for $P[X \ge 13]$.`,
  hint: H_CNA,
  sol: String.raw`$$P[X \ge 13] = P[X - 8 \ge 5] \le P[|X - 8| \ge 5] \le \frac{\mathrm{Var}(X)}{5^2} = \frac4{25}.\quad\text{(Chebyshev's Inequality)}$$` });
Q("concentration", "Quiz 11 (9am) 1(b)", { ctx: CTX_CN,
  stem: String.raw`Andy loves swimming. During a workout, he swims 20 laps, and on each lap he swims freestyle with probability $p$ (each lap is independent). If he swims freestyle, his smartwatch always logs the lap as "freestyle." If he swims any other stroke, the watch mislabels the lap as "freestyle" with probability $1/4$.

Let $X$ be the number of laps that the watch logs as "freestyle" during the workout. Construct an unbiased estimator $\hat p$ for $p$ in terms of $X$, and prove that $\mathbb{E}[\hat p] = p$.`,
  hint: H_CNB,
  sol: String.raw`Each lap is logged as freestyle with probability $p + (1-p)\cdot\frac14 = \frac{3p}4 + \frac14$. By Linearity of Expectation over 20 laps,
$$\mathbb{E}[X] = 20\left(\frac{3p}4 + \frac14\right) = 15p + 5.$$
Solving for $p$, we get $$\hat p = \frac{X - 5}{15},\qquad \mathbb{E}[\hat p] = \frac{\mathbb{E}[X] - 5}{15} = p.$$` });
Q("concentration", "Quiz 11 (9am) 1(c)", { ctx: CTX_CN,
  stem: String.raw`You want to know what fraction $p$ of CS70 students want to keep spec grading, so you poll 40 of them at random. 55% of them say yes.

Using the Chebyshev bound we derived in class and used on the homework, select the narrowest range of values that has at least a 90% chance of including $p$. Select exactly one answer.

- $[0.55 - 0.5,\ 0.55 + 0.5]$
- $[0.55 - 0.0625,\ 0.55 + 0.0625]$
- $[0.55 - 0.25,\ 0.55 + 0.25]$
- $[0.55 - \frac1{12},\ 0.55 + \frac1{12}]$
- $[0.55 - 0.1,\ 0.55 + 0.1]$
- $[0.55 - 0.625,\ 0.55 + 0.625]$`,
  hint: H_CNC,
  sol: String.raw`Let $\hat p = 0.55$ be the fraction of the 40 polled students who say yes. Since $\mathrm{Var}(\hat p) = \frac{p(1-p)}n \le \frac1{4n}$, Chebyshev's Inequality gives
$$P[|\hat p - p| \ge \varepsilon] \le \frac1{4n\varepsilon^2},$$
which is the bound $n \ge \frac1{4\varepsilon^2\delta}$ solved for $\varepsilon$. With $n = 40$ and $\delta = 0.1$,
$$\varepsilon = \frac1{\sqrt{4n\delta}} = \frac1{\sqrt{4\cdot40\cdot0.1}} = \frac1{\sqrt{16}} = 0.25,$$
so the range is $[0.55 - 0.25,\ 0.55 + 0.25] = [0.3, 0.8]$.` });

Q("concentration", "Quiz 11 (10am) 1(a)", { ctx: CTX_CN,
  stem: String.raw`Let $X$ be a random variable such that $\mathbb{E}[X] = 2$ and $\mathrm{Var}(X) = 7$. Use Chebyshev's Inequality to find the best upper bound you can for $P[X \ge 6]$.`,
  hint: H_CNA,
  sol: String.raw`$$P[X \ge 6] = P[X - 2 \ge 4] \le P[|X - 2| \ge 4] \le \frac{\mathrm{Var}(X)}{4^2} = \frac7{16}.$$` });
Q("concentration", "Quiz 11 (10am) 1(b)", { ctx: CTX_CN,
  stem: String.raw`Students in CS 70 really don't like walking to office hours in the rain. Every day in the 30 days of November, it rains with probability $p$ (each day is independent). If it is a rainy day, the office hours queue gets long with probability $1/5$. If it is a dry day, the queue gets long with probability $3/5$.

Let $X$ be the number of days in November with a long queue. Construct an unbiased estimator $\hat p$ for $p$ in terms of $X$, and prove that $\mathbb{E}[\hat p] = p$.`,
  hint: H_CNB,
  sol: String.raw`Each day has a long queue with probability $p\cdot\frac15 + (1-p)\cdot\frac35 = \frac35 - \frac{2p}5$. By Linearity of Expectation over 30 days,
$$\mathbb{E}[X] = 30\left(\frac35 - \frac{2p}5\right) = 18 - 12p.$$
Solving for $p$, we get $$\hat p = \frac{18 - X}{12},\qquad \mathbb{E}[\hat p] = \frac{18 - \mathbb{E}[X]}{12} = p.$$` });
Q("concentration", "Quiz 11 (10am) 1(c)", { ctx: CTX_CN,
  stem: String.raw`You want to know what fraction $p$ of CS70 students want to keep spec grading, so you poll 160 of them at random. 60% of them say yes.

Using the Chebyshev bound we derived in class and used on the homework, select the narrowest range of values that has at least a 90% chance of including $p$. Select exactly one answer.

- $[0.6 - \frac1{64},\ 0.6 + \frac1{64}]$
- $[0.6 - 0.1,\ 0.6 + 0.1]$
- $[0.6 - 0.25,\ 0.6 + 0.25]$
- $[0.6 - \frac1{24},\ 0.6 + \frac1{24}]$
- $[0.6 - \frac5{32},\ 0.6 + \frac5{32}]$
- $[0.6 - 0.125,\ 0.6 + 0.125]$`,
  hint: H_CNC,
  sol: String.raw`Let $\hat p = 0.6$. Since $\mathrm{Var}(\hat p) \le \frac1{4n}$, Chebyshev gives $P[|\hat p - p| \ge \varepsilon] \le \frac1{4n\varepsilon^2}$. With $n = 160$ and $\delta = 0.1$,
$$\varepsilon = \frac1{\sqrt{4n\delta}} = \frac1{\sqrt{4\cdot160\cdot0.1}} = \frac1{\sqrt{64}} = 0.125,$$
so the range is $[0.6 - 0.125,\ 0.6 + 0.125] = [0.475, 0.725]$.` });
