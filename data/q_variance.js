// Variance (Note 22). Source: CS 70 Fa26 Quiz 10, topic 1.
const CTX_VAR = "Pass threshold: 3 of 4.";
const H_VARA = String.raw`Compute $\mathbb{E}[X]$ and $\mathbb{E}[X^2]$ from the PMF, then $\mathrm{Var}(X) = \mathbb{E}[X^2] - \mathbb{E}[X]^2$.`;
const H_VARB = String.raw`Constants shift but do not spread: drop them. For independent $X, Y$: $\mathrm{Var}(aX + bY) = a^2\mathrm{Var}(X) + b^2\mathrm{Var}(Y)$. Signs get squared away.`;
const H_VARD = String.raw`Standardize: $Z = (X - \mathbb{E}[X])/\sqrt{\mathrm{Var}(X)}$. For Geometric($p$): $\mathbb{E}[X] = 1/p$, $\mathrm{Var}(X) = (1-p)/p^2$.`;
const H_VARC = String.raw`Expand $X^2 = (\sum_i I_i)^2$ into diagonal terms ($I_i^2 = I_i$) and off-diagonal terms $I_iI_j$, $i \ne j$. How many ordered off-diagonal pairs are there?`;
const BOXES = String.raw`$\square\ \mathbb{E}[I_1]\quad \square\ \mathbb{E}[I_1I_2]\quad \square\ \mathbb{E}[I_1I_2I_3]\quad \square\ \mathbb{E}[I_1I_2I_3\cdots I_k]\quad \square\ \binom{k}{2}\quad \square\ \binom{k}{3}\quad \square\ \sum_{n=2}^{k}\binom{k}{n}$`;

// ---- 9am ----
Q("variance", "Quiz 10 (9am) 1(a)", { ctx: CTX_VAR,
  stem: String.raw`Let $X$ be a random variable such that $\mathbb{P}[X=0] = 5/7$, $\mathbb{P}[X=3] = 1/7$ and $\mathbb{P}[X=7] = 1/7$. What is $\mathrm{Var}(X)$?`,
  hint: H_VARA,
  sol: String.raw`We will use $\mathrm{Var}(X) = \mathbb{E}[X^2] - \mathbb{E}[X]^2$. Calculate
$$\mathbb{E}[X] = 0\cdot\tfrac57 + 3\cdot\tfrac17 + 7\cdot\tfrac17 = \tfrac{10}{7},\qquad \mathbb{E}[X^2] = 0^2\cdot\tfrac57 + 3^2\cdot\tfrac17 + 7^2\cdot\tfrac17 = \tfrac{58}{7}$$
$$\implies \mathrm{Var}(X) = \tfrac{58}{7} - \left(\tfrac{10}{7}\right)^2 = \tfrac{58}{7} - \tfrac{100}{49} = \tfrac{306}{49}.$$` });
Q("variance", "Quiz 10 (9am) 1(b)", { ctx: CTX_VAR,
  stem: String.raw`Let $X, Y$ be independent random variables such that $\mathrm{Var}(X) = 4$ and $\mathrm{Var}(Y) = 9$. What is $\mathrm{Var}(2X + 3Y + 5)$?`,
  hint: H_VARB,
  sol: String.raw`$$\begin{aligned}\mathrm{Var}(2X+3Y+5) &= \mathrm{Var}(2X+3Y) = \mathrm{Var}(2X) + \mathrm{Var}(3Y)\\ &= 4\,\mathrm{Var}(X) + 9\,\mathrm{Var}(Y) = 4(4) + 9(9) = 97.\end{aligned}$$` });
Q("variance", "Quiz 10 (9am) 1(c)", { ctx: CTX_VAR,
  stem: String.raw`Suppose we have a random variable that is the sum of potentially dependent indicators, i.e. $X = I_1 + \cdots + I_k$, where the $I_j$ all have the same distribution. Suppose that every pair where $i \ne j$ has the same joint distribution.

Write a formula for $\mathrm{Var}(X)$ in terms of some of the quantities below, including $k$ and constants in the formula if necessary. Shade in the box to the left of the quantities you used.

${BOXES}`,
  hint: H_VARC,
  sol: String.raw`The quantities that are useful for computing $\mathrm{Var}(X)$ are $\mathbb{E}[I_1]$, $\mathbb{E}[I_1I_2]$, and $\binom k2$ (ok if this was not selected and you used $k(k-1)$, which equals $2\binom k2$).

Recall that $\mathrm{Var}(X) = \mathbb{E}[X^2] - \mathbb{E}[X]^2$. To compute $\mathbb{E}[X^2]$:
$$\begin{aligned}
\mathbb{E}[X^2] &= \mathbb{E}[(I_1+\cdots+I_k)^2] = \mathbb{E}[I_1I_1 + I_1I_2 + \cdots + I_kI_k]\\
&= \sum_{i=1}^k\sum_{j=1}^k \mathbb{E}[I_iI_j] && \text{(Linearity of Expectation)}\\
&= \sum_{i=1}^k \mathbb{E}[I_i^2] + \sum_{i\ne j}\mathbb{E}[I_iI_j]\\
&= \sum_{i=1}^k \mathbb{E}[I_i] + \sum_{i\ne j}\mathbb{E}[I_iI_j] && (I_i^2 = I_i \text{ since } I_i \text{ is an indicator})\\
&= k\,\mathbb{E}[I_1] + \sum_{i\ne j}\mathbb{E}[I_iI_j] && (I_i \text{ identically distributed})\\
&= k\,\mathbb{E}[I_1] + 2\binom k2\mathbb{E}[I_1I_2] && \text{(each of the } \tbinom k2 \text{ pairs has the same joint distribution)}
\end{aligned}$$
To compute $\mathbb{E}[X]$: $\mathbb{E}[X] = \mathbb{E}[I_1] + \cdots + \mathbb{E}[I_k] = k\,\mathbb{E}[I_1]$ (linearity, identically distributed).

Putting it all together,
$$\mathrm{Var}(X) = \mathbb{E}[X^2] - \mathbb{E}[X]^2 = k\,\mathbb{E}[I_1] + 2\binom k2\mathbb{E}[I_1I_2] - (k\,\mathbb{E}[I_1])^2.$$` });
Q("variance", "Quiz 10 (9am) 1(d)", { ctx: CTX_VAR,
  stem: String.raw`UC Berkeley's chemistry department develops a powerful chemical that can turn red liquids blue. Let $X \sim \text{Geometric}(1/2)$ be the number of drops added up to and including the drop that first turns the liquid blue.

Define a random variable $Z$ in terms of $X$ such that $\mathbb{E}[Z] = 0$ and $\mathrm{Var}(Z) = 1$.`,
  hint: H_VARD,
  sol: String.raw`For a geometric random variable counting trials through the first success,
$$\mathbb{E}[X] = \frac1p = 2,\qquad \mathrm{Var}(X) = \frac{1-p}{p^2} = 2.$$
Thus one valid choice is $$Z = \frac{X-2}{\sqrt2}.$$` });

// ---- 10am ----
Q("variance", "Quiz 10 (10am) 1(a)", { ctx: CTX_VAR,
  stem: String.raw`Let $X$ be a random variable such that $\mathbb{P}[X=0] = 4/5$, $\mathbb{P}[X=2] = 1/10$ and $\mathbb{P}[X=6] = 1/10$. What is $\mathrm{Var}(X)$?`,
  hint: H_VARA,
  sol: String.raw`$$\mathbb{E}[X] = 0\cdot\tfrac45 + 2\cdot\tfrac1{10} + 6\cdot\tfrac1{10} = \tfrac45,\qquad \mathbb{E}[X^2] = 0^2\cdot\tfrac45 + 2^2\cdot\tfrac1{10} + 6^2\cdot\tfrac1{10} = 4$$
$$\implies \mathrm{Var}(X) = 4 - \left(\tfrac45\right)^2 = 4 - \tfrac{16}{25} = \tfrac{84}{25}.$$` });
Q("variance", "Quiz 10 (10am) 1(b)", { ctx: CTX_VAR,
  stem: String.raw`Let $X, Y$ be independent random variables such that $\mathrm{Var}(X) = 5$ and $\mathrm{Var}(Y) = 7$. What is $\mathrm{Var}(5X + 7Y + 10)$?`,
  hint: H_VARB,
  sol: String.raw`$$\mathrm{Var}(5X+7Y+10) = \mathrm{Var}(5X) + \mathrm{Var}(7Y) = 25\,\mathrm{Var}(X) + 49\,\mathrm{Var}(Y) = 25(5) + 49(7) = 468.$$` });
Q("variance", "Quiz 10 (10am) 1(d)", { ctx: CTX_VAR,
  stem: String.raw`Berkeley plays Stanford in the Big Game every year. A Stanford student attends each year and refuses to graduate until Stanford wins, graduating immediately after its first win. Let $X \sim \text{Geometric}(1/20)$ be the number of years the student stays in school, including the year Stanford finally wins.

Define a random variable $Z$ in terms of $X$ such that $\mathbb{E}[Z] = 0$ and $\mathrm{Var}(Z) = 1$.`,
  hint: H_VARD,
  sol: String.raw`$$\mathbb{E}[X] = \frac1p = 20,\qquad \mathrm{Var}(X) = \frac{1-p}{p^2} = 380.$$
Thus one valid choice is $$Z = \frac{X-20}{\sqrt{380}}.$$` });

// ---- 1pm ----
Q("variance", "Quiz 10 (1pm) 1(a)", { ctx: CTX_VAR,
  stem: String.raw`Let $X$ be a random variable such that $\mathbb{P}[X=0] = 2/3$, $\mathbb{P}[X=3] = 1/6$ and $\mathbb{P}[X=9] = 1/6$. What is $\mathrm{Var}(X)$?`,
  hint: H_VARA,
  sol: String.raw`$$\mathbb{E}[X] = 0\cdot\tfrac23 + 3\cdot\tfrac16 + 9\cdot\tfrac16 = 2,\qquad \mathbb{E}[X^2] = 0^2\cdot\tfrac23 + 3^2\cdot\tfrac16 + 9^2\cdot\tfrac16 = 15$$
$$\implies \mathrm{Var}(X) = 15 - 2^2 = 11.$$` });
Q("variance", "Quiz 10 (1pm) 1(b)", { ctx: CTX_VAR,
  stem: String.raw`Let $X, Y$ be independent random variables such that $\mathrm{Var}(X) = 7$ and $\mathrm{Var}(Y) = 3$. What is $\mathrm{Var}(2X - 4Y + 2)$?`,
  hint: H_VARB,
  sol: String.raw`$$\mathrm{Var}(2X-4Y+2) = \mathrm{Var}(2X) + \mathrm{Var}(-4Y) = 4\,\mathrm{Var}(X) + 16\,\mathrm{Var}(Y) = 4(7) + 16(3) = 76.$$` });
Q("variance", "Quiz 10 (1pm) 1(d)", { ctx: CTX_VAR,
  stem: String.raw`To increase enthusiasm in his CS 70 discussion, Andy holds a weekly lottery with 8 entrants, including you. Let $X \sim \text{Geometric}(1/8)$ be the number of lotteries you enter up to and including your first win.

Define a random variable $Z$ in terms of $X$ such that $\mathbb{E}[Z] = 0$ and $\mathrm{Var}(Z) = 1$.`,
  hint: H_VARD,
  sol: String.raw`$$\mathbb{E}[X] = \frac1p = 8,\qquad \mathrm{Var}(X) = \frac{1-p}{p^2} = 56.$$
Thus one valid choice is $$Z = \frac{X-8}{\sqrt{56}}.$$` });

// ---- 4pm ----
Q("variance", "Quiz 10 (4pm) 1(a)", { ctx: CTX_VAR,
  stem: String.raw`Let $X$ be a random variable such that $\mathbb{P}[X=1] = 1/2$, $\mathbb{P}[X=4] = 1/3$ and $\mathbb{P}[X=7] = 1/6$. What is $\mathrm{Var}(X)$?`,
  hint: H_VARA,
  sol: String.raw`$$\mathbb{E}[X] = 1\cdot\tfrac12 + 4\cdot\tfrac13 + 7\cdot\tfrac16 = 3,\qquad \mathbb{E}[X^2] = 1^2\cdot\tfrac12 + 4^2\cdot\tfrac13 + 7^2\cdot\tfrac16 = 14$$
$$\implies \mathrm{Var}(X) = 14 - 3^2 = 5.$$` });
Q("variance", "Quiz 10 (4pm) 1(b)", { ctx: CTX_VAR,
  stem: String.raw`Let $X, Y$ be independent random variables such that $\mathrm{Var}(X) = 6$ and $\mathrm{Var}(Y) = 2$. What is $\mathrm{Var}(-3X - 5Y + 9)$?`,
  hint: H_VARB,
  sol: String.raw`$$\mathrm{Var}(-3X-5Y+9) = \mathrm{Var}(-3X) + \mathrm{Var}(-5Y) = 9\,\mathrm{Var}(X) + 25\,\mathrm{Var}(Y) = 9(6) + 25(2) = 104.$$` });
Q("variance", "Quiz 10 (4pm) 1(d)", { ctx: CTX_VAR,
  stem: String.raw`Berkeley plays Stanford in the Big Game every year. A Stanford student attends each year and refuses to graduate until Stanford wins, graduating immediately after its first win. Let $X \sim \text{Geometric}(1/25)$ be the number of years the student stays in school, including the year Stanford finally wins.

Define a random variable $Z$ in terms of $X$ such that $\mathbb{E}[Z] = 0$ and $\mathrm{Var}(Z) = 1$.`,
  hint: H_VARD,
  sol: String.raw`$$\mathbb{E}[X] = \frac1p = 25,\qquad \mathrm{Var}(X) = \frac{1-p}{p^2} = 600.$$
Thus one valid choice is $$Z = \frac{X-25}{\sqrt{600}}.$$` });
