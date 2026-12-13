// Covariance & Correlation (Note 22). Source: CS 70 Fa26 Quiz 10, topic 2.
const CTX_CV = "Pass threshold: 2 of 3.";
const H_CVA = String.raw`$\mathrm{cov}(X,Y) = \mathbb{E}[XY] - \mathbb{E}[X]\,\mathbb{E}[Y]$. Get all three expectations from the joint PMF.`;
const H_CVB = String.raw`Bilinearity: $\mathrm{Var}(aX + bY) = a^2\mathrm{Var}(X) + b^2\mathrm{Var}(Y) + 2ab\,\mathrm{cov}(X,Y)$.`;
const H_CVC = String.raw`Zero covariance does NOT imply independence. To show dependence, find one pair $(c,h)$ where the joint probability differs from the product of marginals.`;

Q("covariance", "Quiz 10 (9am) 2(a)", { ctx: CTX_CV,
  stem: String.raw`Let $X, Y$ be random variables where $P[X=0, Y=0] = 1/2$, $P[X=1, Y=2] = 1/6$, and $P[X=-1, Y=2] = 1/3$.

What is $\mathrm{cov}(X,Y)$?`,
  hint: H_CVA,
  sol: String.raw`We will use $\mathrm{cov}(X,Y) = \mathbb{E}[XY] - \mathbb{E}[X]\,\mathbb{E}[Y]$.
$$\begin{aligned}\mathbb{E}[X] &= 0\cdot\tfrac12 + 1\cdot\tfrac16 + (-1)\cdot\tfrac13 = -\tfrac16\\ \mathbb{E}[Y] &= 0\cdot\tfrac12 + 2\cdot\tfrac12 = 1\\ \mathbb{E}[XY] &= 0\cdot0\cdot\tfrac12 + 1\cdot2\cdot\tfrac16 + (-1)\cdot2\cdot\tfrac13 = -\tfrac13\\ \mathrm{cov}(X,Y) &= \left(-\tfrac13\right) - \left(-\tfrac16\right)(1) = -\tfrac16\end{aligned}$$` });
Q("covariance", "Quiz 10 (9am) 2(b)", { ctx: CTX_CV,
  stem: String.raw`Let $X, Y$ be random variables, where $\mathrm{Var}(X) = 4$, $\mathrm{Var}(Y) = 9$, and $\mathrm{cov}(X,Y) = 3$.

What is $\mathrm{Var}(2X + 3Y)$?`,
  hint: H_CVB,
  sol: String.raw`$$\begin{aligned}\mathrm{Var}(2X+3Y) &= \mathrm{cov}(2X+3Y, 2X+3Y)\\ &= \mathrm{cov}(2X,2X) + \mathrm{cov}(2X,3Y) + \mathrm{cov}(3Y,2X) + \mathrm{cov}(3Y,3Y)\\ &= \mathrm{Var}(2X) + \mathrm{Var}(3Y) + 2\,\mathrm{cov}(2X,3Y)\\ &= 2^2\mathrm{Var}(X) + 3^2\mathrm{Var}(Y) + 2\cdot2\cdot3\,\mathrm{cov}(X,Y)\\ &= 4\cdot4 + 9\cdot9 + 12\cdot3 = 133\end{aligned}$$` });
Q("covariance", "Quiz 10 (9am) 2(c)", { ctx: CTX_CV,
  stem: String.raw`Suppose scientists are observing an unknown particle. There is a 1/3 chance that it is revealed to be an evil particle, in which case the scientists reveal one Hi; a 1/3 chance that it is revealed to be a boring particle, in which case the scientists reveal nothing; and a 1/3 chance that it is revealed to be a friendly particle, in which case the scientists reveal one Hi.

Let $C$ be the charge of the particle ($C = -1$ for evil, $C = 0$ for boring, $C = 1$ for friendly), and let $H$ be the number of Hi's that the scientists reveal.

You must answer both subparts correctly to receive credit for this question.

(i) What is $\mathrm{Corr}(C, H)$?

(ii) True or False: $C$ and $H$ are independent. Justify your answer using the definition of independent random variables. Your answer should include a calculation.`,
  hint: H_CVC,
  sol: String.raw`(i) The joint distribution is $P[C=-1, H=1] = \frac13$, $P[C=0, H=0] = \frac13$, $P[C=1, H=1] = \frac13$. We have $\mathbb{E}[C] = \frac13(-1) + \frac13(0) + \frac13(1) = 0$ and $\mathbb{E}[CH] = \frac13(-1) + \frac13(0) + \frac13(1) = 0$. So $\mathrm{cov}(C,H) = \mathbb{E}[CH] - \mathbb{E}[C]\,\mathbb{E}[H] = 0$, and since neither variable is constant, $$\mathrm{Corr}(C,H) = 0.$$

(ii) **False.** Independence requires $P[C=c, H=h] = P[C=c]\,P[H=h]$ for all $c, h$. But a boring particle gets no Hi:
$$P[C=0, H=1] = 0 \ne \frac29 = \frac13\cdot\frac23 = P[C=0]\,P[H=1].$$
(Note that $H = C^2$ here, so $H$ is completely determined by $C$.)` });

Q("covariance", "Quiz 10 (10am) 2(a)", { ctx: CTX_CV,
  stem: String.raw`Let $X, Y$ be random variables where $P[X=0, Y=0] = 1/4$, $P[X=1, Y=2] = 1/2$, and $P[X=-1, Y=2] = 1/4$.

What is $\mathrm{cov}(X,Y)$?`,
  hint: H_CVA,
  sol: String.raw`$$\begin{aligned}\mathbb{E}[X] &= 0\cdot\tfrac14 + 1\cdot\tfrac12 + (-1)\cdot\tfrac14 = \tfrac14\\ \mathbb{E}[Y] &= 0\cdot\tfrac14 + 2\cdot\tfrac34 = \tfrac32\\ \mathbb{E}[XY] &= 0\cdot0\cdot\tfrac14 + 1\cdot2\cdot\tfrac12 + (-1)\cdot2\cdot\tfrac14 = \tfrac12\\ \mathrm{cov}(X,Y) &= \tfrac12 - \tfrac14\cdot\tfrac32 = \tfrac18\end{aligned}$$` });
Q("covariance", "Quiz 10 (10am) 2(b)", { ctx: CTX_CV,
  stem: String.raw`Let $X, Y$ be random variables, where $\mathrm{Var}(X) = 5$, $\mathrm{Var}(Y) = 3$, and $\mathrm{cov}(X,Y) = -2$.

What is $\mathrm{Var}(X + 4Y)$?`,
  hint: H_CVB,
  sol: String.raw`$$\begin{aligned}\mathrm{Var}(X+4Y) &= \mathrm{cov}(X,X) + \mathrm{cov}(X,4Y) + \mathrm{cov}(4Y,X) + \mathrm{cov}(4Y,4Y)\\ &= \mathrm{Var}(X) + 4^2\mathrm{Var}(Y) + 2\cdot1\cdot4\,\mathrm{cov}(X,Y)\\ &= 5 + 16\cdot3 + 8\cdot(-2) = 37\end{aligned}$$` });
Q("covariance", "Quiz 10 (10am) 2(c)", { ctx: CTX_CV,
  stem: String.raw`The Big prize wheel offers Stanford Tree and Oski a chance to win (or lose) money. The prize wheel has a 1/4 chance of giving both Oski and Stanford Tree \$1, a 1/4 chance of giving Oski \$1 and Stanford Tree $-$\$1, a 1/4 chance of giving Oski $-$\$1 and Stanford Tree \$1, and a 1/4 chance of giving both Oski and Stanford Tree $-$\$1.

Let $O$ be the net amount of dollars Oski earned, and let $S$ be the net amount of dollars that Stanford Tree earned.

You must answer both subparts correctly to receive credit for this question.

(i) What is $\mathrm{Corr}(O, S)$?

(ii) True or False: $O$ and $S$ are independent. Justify your answer using the definition of independent random variables. Your answer should include a calculation.`,
  hint: H_CVC + " (Here, check all four pairs.)",
  sol: String.raw`(i) We have $\mathbb{E}[O] = \frac12(1) + \frac12(-1) = 0$, likewise $\mathbb{E}[S] = 0$, and $\mathbb{E}[OS] = \frac14(1 - 1 - 1 + 1) = 0$. So $\mathrm{cov}(O,S) = 0$, and since neither variable is constant, $$\mathrm{Corr}(O,S) = 0.$$

(ii) **True.** Independence requires $P[O=o, S=s] = P[O=o]\,P[S=s]$ for all $o, s$. Here $P[O=1] = P[O=-1] = \frac12$ and $P[S=1] = P[S=-1] = \frac12$, so for each of the four pairs $(o,s)$,
$$P[O=o, S=s] = \frac14 = \frac12\cdot\frac12 = P[O=o]\,P[S=s].$$
Knowing how Oski did tells you nothing about how the Tree did.` });
