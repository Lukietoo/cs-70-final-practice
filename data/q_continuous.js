// Continuous Distributions (Note 24) and Gaussian & CLT (Note 25). Source: CS 70 Fa26 Quiz 11, topics 2 and 3.
const CTX_CT = "Pass threshold: 2 of 3.";
const H_CTA = String.raw`Probability = area under the PDF (or $F(b) - F(a)$ from a CDF). A single point has probability 0 for any continuous RV.`;
const H_CTB = String.raw`$\min > t$ iff every variable $> t$. Multiply the tail probabilities using independence, then recognize the distribution (or use $\mathbb{E}[Y] = \int_0^\infty P[Y > t]\,dt$).`;
const H_CTC = String.raw`Total probability for continuous RVs: condition on the variable with the given density. $P[A] = \int P[A \mid S = x]\, f_S(x)\,dx$, and independence lets you drop the conditioning. Exp($\lambda$) tail: $P[D > x] = e^{-\lambda x}$.`;
const H_GA = String.raw`$N(\mu, \sigma^2)$: the second parameter is the variance. $\mathbb{E}[X^2] = \mathrm{Var}(X) + \mathbb{E}[X]^2$.`;
const H_GB = String.raw`Linear combos of independent normals are normal. Mean: linearity. Variance: coefficients get squared.`;
const H_GC = String.raw`Find mean and variance of ONE term, scale by $n$ for the sum, then standardize: $P[S > s] \approx 1 - \Phi\big((s - n\mu)/(\sigma\sqrt n)\big)$.`;

Q("continuous", "Quiz 11 (9am) 2(a)", { ctx: CTX_CT,
  stem: String.raw`Let $X$ be a continuous random variable with the following PDF $f_X(x)$:

![PDF: a line from (0, 0) up to (4, 0.5), zero elsewhere](img/q11_9am_pdf.png)

You must get both subparts correct to receive credit for this question.

(i) What is $P[1 < X < 2]$?

(ii) What is $P[X = 3]$?`,
  hint: H_CTA,
  sol: String.raw`(i) The area between $x = 1$ and $x = 2$ is a trapezoid of width 1 with heights 0.125 and 0.25. Thus, $$P[1 < X < 2] = \frac{0.125 + 0.25}{2}\cdot 1 = \frac3{16}.$$
(ii) $P[X = 3] = 0$ because $X$ is continuous.` });
Q("continuous", "Quiz 11 (9am) 2(b)", { ctx: CTX_CT,
  stem: String.raw`Let $X$, $Y$, and $Z$ be mutually independent random variables, each with distribution Exp(4). What is $\mathbb{E}[\min(X, Y, Z)]$? (*Hint: First compute $P[\min(X,Y,Z) > t]$ for $t \ge 0$.*)`,
  hint: H_CTB,
  sol: String.raw`The minimum is greater than $t$ when all of the random variables involved are greater than $t$. By independence, for $t \ge 0$,
$$P[\min(X,Y,Z) > t] = P[X > t]\,P[Y > t]\,P[Z > t] = (e^{-4t})^3 = e^{-12t}.$$
Taking the complement gives the CDF of $\min(X,Y,Z)$ for $t \ge 0$: $P[\min(X,Y,Z) \le t] = 1 - e^{-12t}$. This is the CDF of an Exp(12) random variable, so $$\mathbb{E}[\min(X,Y,Z)] = \frac1{12}.$$` });
Q("continuous", "Quiz 11 (9am) 2(c)", { ctx: CTX_CT,
  stem: String.raw`A 1-megabyte file passes through a compression program that retains a fraction $U$ of its input, where $U \sim \text{Uniform}[0, 1]$. The compressed file therefore has size $U$ megabytes. A wireless link can transmit $C \sim \text{Exp}(2)$ megabytes before disconnecting, independently of $U$.

Write, but do not solve, an integral that evaluates to $P[U < C]$, the probability that the entire compressed file is transmitted before the link disconnects.`,
  hint: H_CTC,
  sol: String.raw`We can use total probability to find $P[U < C]$, conditioning on the compressed file's size.
$$\begin{aligned}P[U < C] &= \int_0^1 P[U < C \mid U = u]\, f_U(u)\,du\\ &= \int_0^1 P[u < C \mid U = u]\, f_U(u)\,du && (\text{Plug in } U = u)\\ &= \int_0^1 P[C > u]\, f_U(u)\,du && (C, U \text{ independent})\\ &= \int_0^1 e^{-2u}\,du\end{aligned}$$` });

Q("continuous", "Quiz 11 (10am) 2(a)", { ctx: CTX_CT,
  stem: String.raw`Let $X$ be a continuous random variable with the following **CDF** $F_X(x)$:

![CDF: 0 up to x=0; line to 0.5 at x=2; line to 0.625 at x=4; line to 1 at x=6; 1 after](img/q11_10am_cdf.png)

You must get both subparts correct to receive credit for this question.

(i) What is $P[2 < X < 4]$?

(ii) What is $P[X = 3]$?`,
  hint: H_CTA,
  sol: String.raw`(i) Read $F_X(2) = 0.5$ and $F_X(4) = 0.625$ from the graph. Thus, $$P[2 < X < 4] = F_X(4) - F_X(2) = 0.625 - 0.5 = \frac18.$$
(ii) $P[X = 3] = 0$ because $X$ is continuous.` });
Q("continuous", "Quiz 11 (10am) 2(b)", { ctx: CTX_CT,
  stem: String.raw`Let $X$ and $Y$ be independent random variables, each with distribution Uniform$[0, 1]$. What is $\mathbb{E}[\min(X, Y)]$? (*Hint: First compute $P[\min(X,Y) > t]$ for $0 \le t \le 1$.*)`,
  hint: H_CTB,
  sol: String.raw`The minimum is greater than $t$ when all of the random variables involved are greater than $t$. For $0 \le t \le 1$, each variable exceeds $t$ with probability $1 - t$. By independence,
$$P[\min(X,Y) > t] = P[X > t]\,P[Y > t] = (1-t)^2.$$
Taking the complement gives the CDF of $\min(X,Y)$ on $[0,1]$: $P[\min(X,Y) \le t] = 1 - (1-t)^2$. Since $\min(X,Y)$ is nonnegative, its expectation is the integral of one minus its CDF. Thus
$$\mathbb{E}[\min(X,Y)] = \int_0^1 (1-t)^2\,dt = \frac13.$$` });
Q("continuous", "Quiz 11 (10am) 2(c)", { ctx: CTX_CT,
  stem: String.raw`Cal receiver Ian Strong and a Stanford defender are racing down the field. The distance (in yards) Strong runs has density $f_S(x) = \dfrac{20 - x}{200}$ for $0 \le x \le 20$, and 0 otherwise. The distance the defender runs follows an Exp(1/10) distribution. Assume these distances are independent.

Let $S, D$ be the distances Strong and the defender run, respectively. Write, but do not solve, an integral that evaluates to $P[D > S]$, the probability that the defender runs further than Strong.`,
  hint: H_CTC,
  sol: String.raw`We can use total probability to find $P[D > S]$, conditioning on how far Strong runs.
$$\begin{aligned}P[D > S] &= \int_0^{20} P[D > S \mid S = x]\, f_S(x)\,dx\\ &= \int_0^{20} P[D > x \mid S = x]\, f_S(x)\,dx && (\text{Plug in } S = x)\\ &= \int_0^{20} P[D > x]\, f_S(x)\,dx && (D, S \text{ independent})\\ &= \int_0^{20} e^{-x/10}\,\frac{20 - x}{200}\,dx\end{aligned}$$` });

Q("continuous", "Quiz 11 (2pm) 2(a)", { ctx: CTX_CT,
  stem: String.raw`Let $X$ be a continuous random variable with the following PDF $f_X(x)$:

![PDF: a line from (1, 0.5) down to (5, 0), zero elsewhere](img/q11_2pm_pdf.png)

You must get both subparts correct to receive credit for this question.

(i) What is $P[2 < X < 4]$?

(ii) What is $P[X = 3]$?`,
  hint: H_CTA,
  sol: String.raw`(i) The area between $x = 2$ and $x = 4$ is a trapezoid of width 2 with heights 0.375 and 0.125. Thus, $$P[2 < X < 4] = \frac{0.375 + 0.125}{2}\cdot 2 = \frac12.$$
(ii) $P[X = 3] = 0$ because $X$ is continuous.` });
Q("continuous", "Quiz 11 (2pm) 2(b)", { ctx: CTX_CT,
  stem: String.raw`Let $X \sim \text{Exp}(2)$, $Y \sim \text{Exp}(3)$, and $Z \sim \text{Exp}(4)$ be mutually independent. What is $\mathbb{E}[\min(X, Y, Z)]$? (*Hint: first compute $P[\min(X,Y,Z) > t]$ for $t \ge 0$.*)`,
  hint: H_CTB,
  sol: String.raw`$$\begin{aligned}P[\min(X,Y,Z) > t] &= P[X > t, Y > t, Z > t]\\ &= P[X > t]\,P[Y > t]\,P[Z > t] && \text{(Independence)}\\ &= e^{-2t}e^{-3t}e^{-4t} = e^{-9t}.\end{aligned}$$
Thus, the CDF of $\min(X,Y,Z)$, for $t \ge 0$, is $1 - e^{-9t}$. This is precisely the CDF of an Exp(9) distribution, so $\min(X,Y,Z) \sim \text{Exp}(9)$, and thus $$\mathbb{E}[\min(X,Y,Z)] = \frac19.$$` });
Q("continuous", "Quiz 11 (2pm) 2(c)", { ctx: CTX_CT,
  stem: String.raw`Cal receiver Ian Strong and a Stanford defender are racing down the field. The distance (in yards) Strong runs has density $f_S(x) = \dfrac{30 - x}{450}$ for $0 \le x \le 30$, and 0 otherwise. The distance the defender runs follows an Exp(1/15) distribution. Assume these distances are independent.

Let $S, D$ be the distances Strong and the defender run, respectively. Write, but do not solve, an integral that evaluates to $P[D > S]$, the probability that the defender runs further than Strong.`,
  hint: H_CTC,
  sol: String.raw`Conditioning on how far Strong runs,
$$P[D > S] = \int_0^{30} P[D > x]\, f_S(x)\,dx = \int_0^{30} e^{-x/15}\,\frac{30 - x}{450}\,dx.$$
(Steps: total probability over $S = x$, plug in $S = x$, then drop the conditioning since $D, S$ are independent.)` });

// ---- Gaussian & CLT ----
const CTX_GA = "Pass threshold: 2 of 3.";
Q("gaussian", "Quiz 11 (9am) 3(a)", { ctx: CTX_GA,
  stem: String.raw`Let $X \sim N(5, 7)$. What is $\mathbb{E}[X^2]$? [Recall that $\mathrm{Var}(X) = \mathbb{E}[X^2] - \mathbb{E}[X]^2$.]`,
  hint: H_GA,
  sol: String.raw`Since $X \sim N(5, 7)$, $\mathbb{E}[X] = 5$ and $\mathrm{Var}(X) = 7$. Hence $\mathbb{E}[X^2] = \mathrm{Var}(X) + \mathbb{E}[X]^2 = 7 + 5^2 = 32$.` });
Q("gaussian", "Quiz 11 (9am) 3(b)", { ctx: CTX_GA,
  stem: String.raw`Suppose $X \sim N(16, 10)$ and $Y \sim N(4, 1)$, where $X$ and $Y$ are independent. What is the distribution of $X + 4Y$? Select exactly one answer.

$\bigcirc\ N(32,14)\quad \bigcirc\ N(20,26)\quad \bigcirc\ N(32,26)\quad \bigcirc\ N(32,11)\quad \bigcirc\ N(20,14)\quad \bigcirc\ N(20,11)$`,
  hint: H_GB,
  sol: String.raw`A weighted sum of independent normal random variables is normal.
$$\mathbb{E}[X + 4Y] = \mathbb{E}[X] + 4\,\mathbb{E}[Y] = 16 + 4(4) = 32,\qquad \mathrm{Var}(X + 4Y) = \mathrm{Var}(X) + 4^2\,\mathrm{Var}(Y) = 10 + 16 = 26.$$
Thus, $X + 4Y \sim N(32, 26)$.` });
Q("gaussian", "Quiz 11 (9am) 3(c)", { ctx: CTX_GA,
  stem: String.raw`A group of 400 baby PNPenguins goes fishing one day! The number of fish that each PNPenguin catches in one day follows a Poisson(9) distribution, independent of the fish the other PNPenguins catch.

Let $F$ be the total number of fish the 400 PNPenguins catch in a given day. Using the Central Limit Theorem, approximate $P[F > 4002]$. You may leave your answer in terms of $\Phi$.`,
  hint: H_GC,
  sol: String.raw`$F = \sum_{i=1}^{400} F_i$, where the $F_i$ are i.i.d. Poisson(9). Since $\mathbb{E}[F_i] = 9$, $\mathbb{E}[F] = 400\cdot9 = 3600$ by Linearity of Expectation. Since $\mathrm{Var}(F_i) = 9$, $\mathrm{Var}(F) = 400\cdot9 = 3600$ since the $F_i$ are i.i.d.

By the Central Limit Theorem $F$ is approximately $N(3600, 3600)$, so $\frac{F - 3600}{60}$ is approximately standard normal.
$$P[F > 4002] = P[F - 3600 > 402] = P\left[\frac{F-3600}{60} > 6.7\right] = 1 - P\left[\frac{F-3600}{60} \le 6.7\right] \approx 1 - \Phi(6.7).$$` });

Q("gaussian", "Quiz 11 (10am) 3(a)", { ctx: CTX_GA,
  stem: String.raw`Let $X \sim N(2, 3)$. What is $\mathbb{E}[X^2]$? [Recall that $\mathrm{Var}(X) = \mathbb{E}[X^2] - \mathbb{E}[X]^2$.]`,
  hint: H_GA,
  sol: String.raw`$\mathbb{E}[X] = 2$, $\mathrm{Var}(X) = 3$, so $\mathbb{E}[X^2] = 3 + 2^2 = 7$.` });
Q("gaussian", "Quiz 11 (10am) 3(b)", { ctx: CTX_GA,
  stem: String.raw`Suppose $X \sim N(2, 5)$ and $Y \sim N(3, 1)$, where $X$ and $Y$ are independent. What is the distribution of $X + 5Y$? Select exactly one answer.

$\bigcirc\ N(17,10)\quad \bigcirc\ N(5,6)\quad \bigcirc\ N(5,30)\quad \bigcirc\ N(5,10)\quad \bigcirc\ N(17,30)\quad \bigcirc\ N(17,6)$`,
  hint: H_GB,
  sol: String.raw`A weighted sum of independent normal random variables is normal.
$$\mathbb{E}[X + 5Y] = 2 + 5(3) = 17,\qquad \mathrm{Var}(X + 5Y) = \mathrm{Var}(X) + 5^2\,\mathrm{Var}(Y) = 5 + 25 = 30.$$
Thus, $X + 5Y \sim N(17, 30)$.` });
Q("gaussian", "Quiz 11 (10am) 3(c)", { ctx: CTX_GA,
  stem: String.raw`On a busy day, Oski takes a selfie with each of 200 people. The time (in minutes) spent taking a selfie with each person follows an Exp(5) distribution, independently of the time spent with everyone else.

Let $T$ be the total time, in minutes, that Oski spends taking selfies that day. Using the Central Limit Theorem, approximate $P[T > 42]$. You may leave your answer in terms of $\Phi$.`,
  hint: H_GC,
  sol: String.raw`$T = \sum_{i=1}^{200} T_i$, where the $T_i$ are i.i.d. Exp(5). Since $\mathbb{E}[T_i] = \frac15$, $\mathbb{E}[T] = 200\cdot\frac15 = 40$. Since $\mathrm{Var}(T_i) = \frac1{25}$, $\mathrm{Var}(T) = 200\cdot\frac1{25} = 8$.

By the CLT, approximately $T \sim N(40, 8)$, so $\frac{T - 40}{2\sqrt2}$ is approximately standard normal.
$$P[T > 42] = P[T - 40 > 2] = P\left[\frac{T-40}{2\sqrt2} > \frac1{\sqrt2}\right] \approx 1 - \Phi\left(\frac1{\sqrt2}\right).$$` });

Q("gaussian", "Quiz 11 (2pm) 3(a)", { ctx: CTX_GA,
  stem: String.raw`Let $X \sim N(8, 4)$. What is $\mathbb{E}[X^2]$? [Recall that $\mathrm{Var}(X) = \mathbb{E}[X^2] - \mathbb{E}[X]^2$.]`,
  hint: H_GA,
  sol: String.raw`$\mathbb{E}[X] = 8$, $\mathrm{Var}(X) = 4$, so $\mathbb{E}[X^2] = 4 + 8^2 = 68$.` });
Q("gaussian", "Quiz 11 (2pm) 3(b)", { ctx: CTX_GA,
  stem: String.raw`Suppose $X \sim N(7, 1)$ and $Y \sim N(8, 3)$, where $X$ and $Y$ are independent. What is the distribution of $3X + Y$? Select exactly one answer.

$\bigcirc\ N(29,12)\quad \bigcirc\ N(29,4)\quad \bigcirc\ N(15,6)\quad \bigcirc\ N(29,6)\quad \bigcirc\ N(15,4)\quad \bigcirc\ N(15,12)$`,
  hint: H_GB,
  sol: String.raw`$$\mathbb{E}[3X + Y] = 3(7) + 8 = 29,\qquad \mathrm{Var}(3X + Y) = 3^2(1) + 1^2(3) = 12.$$
Thus, $3X + Y \sim N(29, 12)$.` });
Q("gaussian", "Quiz 11 (2pm) 3(c)", { ctx: CTX_GA,
  stem: String.raw`Jessica eats a sandwich on the glade for 90 days. Each day, a squirrel attempts to snatch Jessica's sandwich until it finally succeeds. Each attempt succeeds with probability $\frac15$, independently of all other attempts.

Let $T$ be the total number of attempts the squirrel makes over all the days. Using the Central Limit Theorem, approximate $P[T > 440]$. You may leave your answer in terms of $\Phi$.`,
  hint: H_GC + String.raw` Each day's attempts are Geometric(1/5).`,
  sol: String.raw`$T = \sum_{i=1}^{90} T_i$, where $T_i$ is the number of attempts the squirrel makes on day $i$, and the $T_i$ are i.i.d. Geometric($\frac15$). Since $\mathbb{E}[T_i] = 5$, $\mathbb{E}[T] = 90\cdot5 = 450$. Since $\mathrm{Var}(T_i) = \frac{4/5}{1/25} = 20$, $\mathrm{Var}(T) = 90\cdot20 = 1800$.

By the CLT, approximately $T \sim N(450, 1800)$, so $\frac{T - 450}{30\sqrt2}$ is approximately standard normal.
$$P[T > 440] = P\left[\frac{T-450}{30\sqrt2} > -\frac1{3\sqrt2}\right] \approx 1 - \Phi\left(-\frac1{3\sqrt2}\right) = \Phi\left(\frac1{3\sqrt2}\right).$$` });
