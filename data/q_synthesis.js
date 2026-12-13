// Synthesis questions. Sources: Fa26 mock final, Fa25 final.
const S = "synthesis";

Q([S, "concentration", "ecc"], "Mock Final Fa26, Synthesis: Probabilistic Texting", {
  stem: String.raw`Sam is texting Jia Jun the solutions to this week's quiz. Sam's solutions to the quiz can be represented as twenty points on a polynomial.

Sam's cellphone is old, so it will occasionally corrupt packets that he sends, with a probability of $p = \frac16$. Using the Chebyshev bound, what is the minimum number of packets Sam has to send Jia Jun to have 99% confidence that Jia Jun will be able to recover the original message?`,
  hint: String.raw`Let $Y \sim \text{Bin}(n, \frac16)$ be the corrupted count. Berlekamp-Welch recovers iff $n \ge 20 + 2Y$. Turn failure $Y > \frac{n-20}2$ into a deviation from $\mathbb{E}[Y] = \frac n6$, apply Chebyshev, and solve $\text{bound} \le 0.01$ (a quadratic in $n$).`,
  sol: String.raw`We will represent the number of corrupted packets delivered ($Y$) as a binomial random variable: $Y \sim \text{Binomial}(n, \frac16)$. The expected number of corrupted packets is $\mathbb{E}[Y] = \frac n6$.

The message can be recovered if $n \ge 20 + 2Y$, which we can rewrite as $Y \le \frac{n-20}2$. Jia Jun will not be able to recover the message when $Y > \frac{n-20}2$. That is equivalent to $Y - \frac n6 > \frac{n-20}2 - \frac n6 = \frac n3 - 10$, so
$$P\left[Y > \frac{n-20}2\right] \le P\left[\left|Y - \frac n6\right| \ge \frac n3 - 10\right] \le \frac{\mathrm{Var}(Y)}{\left(\frac n3 - 10\right)^2}.$$
Since $Y$ is binomial, $\mathrm{Var}(Y) = \frac16\cdot\frac56\cdot n = \frac{5n}{36}$, so
$$P\left[\left|Y - \frac n6\right| \ge \frac n3 - 10\right] \le \frac{\frac{5n}{36}}{\left(\frac n3 - 10\right)^2}.$$
This leaves us solving for
$$\frac{\frac{5n}{36}}{\left(\frac n3 - 10\right)^2} \le \frac1{100} \iff 0 \le n^2 - 185n + 900.$$
This quadratic factors as $0 \le (n - 5)(n - 180)$, so $n = 180$. **Sam must send 180 points.**` });

Q([S, "condprob", "rvs"], "Mock Final Fa26, Synthesis: The Hoodie Lottery", {
  stem: String.raw`All $n$ students currently taking CS 70, including you, enter the CS 70ttery for a chance to win a new CS 70 hoodie! Each student has a $p$ probability of winning a hoodie (where $0 < p < 1$), independently from all the other students.

Let $X$ denote the total number of students that win a hoodie. Given that exactly $k$ students win a hoodie, what is the probability that you win a hoodie, for $k = 1, 2, \dots, n$? Show all your work and simplify your answer.`,
  hint: String.raw`Bayes: $P[H \mid X = k] = P[X = k \mid H]P[H]/P[X = k]$. Given you won, $X = k$ means exactly $k-1$ of the other $n-1$ won. Expect a clean answer (sanity check: symmetry).`,
  sol: String.raw`Let $H$ be the event that you win a hoodie. We want to find $P[H \mid X = k]$. Using Bayes' Rule:
$$P[H \mid X = k] = \frac{P[X = k \mid H]\,P[H]}{P[X = k]}.$$
Since each student, including you, has a $p$ probability of winning a hoodie, $P[H] = p$.

We can model $X$ as a binomial distribution: $X \sim \text{Binomial}(n, p)$, so $P[X = k] = \binom nk p^k(1-p)^{n-k}$.

Lastly, for $P[X = k \mid H]$, we are given that you won a hoodie; so in order for $k$ students in total to win a hoodie, we would need exactly $k-1$ of the other $n-1$ students to win a hoodie. This occurs with probability
$$P[X = k \mid H] = \binom{n-1}{k-1}p^{k-1}(1-p)^{(n-1)-(k-1)} = \binom{n-1}{k-1}p^{k-1}(1-p)^{n-k}.$$
Putting it all together,
$$P[H \mid X = k] = \frac{\binom{n-1}{k-1}p^{k-1}(1-p)^{n-k}\cdot p}{\binom nk p^k(1-p)^{n-k}} = \frac{\binom{n-1}{k-1}}{\binom nk} = \frac{\frac{(n-1)!}{(k-1)!(n-k)!}}{\frac{n!}{k!(n-k)!}} = \frac{(n-1)!}{(k-1)!}\cdot\frac{k!}{n!} = \frac kn.$$` });

Q([S, "expectation"], "Mock Final Fa26, Synthesis: Law of Total Expectation", {
  stem: String.raw`Let $X$ and $Y$ be discrete random variables. For any $y$, conditioning on $Y = y$ gives $X$ a new distribution, $P[X = x \mid Y = y]$, so we can think of $X$ given $Y = y$ as a random variable in its own right. Its expectation is the conditional expectation
$$\mathbb{E}[X \mid Y = y] = \sum_x x\cdot P[X = x \mid Y = y].$$
Going one step further, let $\mathbb{E}[X \mid Y]$ be the random variable that maps each outcome $\omega$ to $\mathbb{E}[X \mid Y = Y(\omega)]$. Since $\mathbb{E}[X \mid Y]$ is a random variable, it has an expectation, $\mathbb{E}[\mathbb{E}[X \mid Y]]$.

Prove the law of total expectation: $$\mathbb{E}[\mathbb{E}[X \mid Y]] = \mathbb{E}[X].$$

*Formatting requirement:* Write each derivation as a chain of equalities with a brief justification on every line. Example: if $N = X_1 + X_2$ where $X_i \sim \text{Bernoulli}(p_i)$, write
$$\begin{aligned}\mathbb{E}[N] &= \mathbb{E}[X_1 + X_2] && (\text{substitute } N = X_1 + X_2)\\ &= \mathbb{E}[X_1] + \mathbb{E}[X_2] && (\text{linearity of expectation})\\ &= p_1 + p_2 && (\mathbb{E}[X_i] = p_i \text{ for Bernoulli}(p_i)).\end{aligned}$$`,
  hint: String.raw`Start from the definition of expectation as a sum over outcomes $\omega$. Group outcomes by the value of $Y$, expand $\mathbb{E}[X \mid Y = y]$, turn $P[X=x \mid Y=y]P[Y=y]$ into a joint probability, swap the sums, and marginalize.`,
  sol: String.raw`$$\begin{aligned}
\mathbb{E}[\mathbb{E}[X \mid Y]] &= \sum_{\omega\in\Omega}\mathbb{E}[X \mid Y = Y(\omega)]\cdot P[\omega] && (\text{definition of expectation})\\
&= \sum_y\sum_{\omega: Y(\omega) = y}\mathbb{E}[X \mid Y = y]\cdot P[\omega] && (\text{group outcomes by the value of } Y)\\
&= \sum_y \mathbb{E}[X \mid Y = y]\cdot P[Y = y] && \Big(\textstyle\sum_{\omega: Y(\omega)=y}P[\omega] = P[Y = y]\Big)\\
&= \sum_y\sum_x x\cdot P[X = x \mid Y = y]\cdot P[Y = y] && (\text{definition of } \mathbb{E}[X \mid Y = y])\\
&= \sum_y\sum_x x\cdot P[X = x, Y = y] && (\text{definition of conditional probability})\\
&= \sum_x x\sum_y P[X = x, Y = y] && (\text{swap the order of summation})\\
&= \sum_x x\cdot P[X = x] && (\text{the events } \{Y = y\} \text{ partition } \Omega)\\
&= \mathbb{E}[X] && (\text{definition of expectation}).
\end{aligned}$$` });

Q([S, "ecc", "polys"], "Mock Final Fa26, Synthesis: Reed-Solomon Distance", {
  stem: String.raw`Two distinct messages $m_1$ and $m_2$, each being 5 values of $GF(13)$, are encoded with the Reed-Solomon code as codewords $C_1$ and $C_2$ to handle up to 4 general errors.

The distance between two codewords, $\delta(C_1, C_2)$, is the number of values that $C_1$ and $C_2$ differ on.

What is the minimum possible distance $C_1$ and $C_2$ could have? Justify your answer and give values of $m_1$ and $m_2$ that achieve this minimum.`,
  hint: String.raw`Codeword length is $n + 2k$. Two distinct polynomials of degree $\le 4$ can agree on at most 4 points. For the example, pick messages that agree in 4 places.`,
  sol: String.raw`**Minimum $\delta(C_1, C_2)$: 9.**

To handle $k = 4$ general errors on length $n = 5$ messages, we would use Reed-Solomon codewords of length $n + 2k = 13$. Each RS codeword will be created by interpolating a 5-value message with a unique degree-4 polynomial over $GF(13)$. Since two distinct degree-4 polynomials can agree on at most 4 points (lest they agree on 5 points, which fully determines a degree-4 polynomial and thus would be the same polynomials), this means they must disagree on at least $13 - 4 = 9$ points. The following $m_1$ and $m_2$ agree on 4 points and so their corresponding $C_1$ and $C_2$ must disagree on 9 points and achieve the tight bound of $\delta(C_1, C_2) = 9$:
$$m_1 = 0, 0, 0, 0, 0 \qquad m_2 = 0, 0, 0, 0, 1$$` });

Q([S, "condprob", "independence"], "Fa25 Final Q8", {
  stem: String.raw`In a given town, $\frac34$ of the residents have black hair and $\frac23$ are female. Having black hair and being female are independent. Suppose the mayor selects two people at random from the town with replacement.

The mayor tells Manuel that at least one of the two people is a black haired female.

Manuel is told to guess whether both people have black hair. Given the information from the mayor, what is the probability that both people have black hair? Make sure to show your work.

*Hint: The answer is not $\frac9{16}$.*`,
  hint: String.raw`Let $A$ = "at least one black-haired female", $B$ = "both black-haired". Use Bayes: $P[B \mid A] = P[A \mid B]P[B]/P[A]$. Given $B$, $A$ just needs at least one of the two to be female.`,
  sol: String.raw`**Answer: $\frac23$.** Let $A$ be the event that at least one of the two people is a black haired female. Let $B$ be the event that both people have black hair.

First find the probability that a randomly chosen person has black hair and is female: $P(\text{black haired female}) = \frac34\cdot\frac23 = \frac12$. Then
$$P(A) = 1 - P(\text{neither is a black haired female}) = 1 - \left(1 - \tfrac12\right)^2 = \tfrac34.$$
The probability that both people have black hair is $P(B) = \left(\frac34\right)^2 = \frac9{16}$.

Now compute $P(A \mid B)$. Given that both people have black hair, this becomes the probability that at least one of the two people is female. Each person independently has a $\frac23$ chance of being female, so
$$P(A \mid B) = 1 - \left(1 - \tfrac23\right)^2 = 1 - \left(\tfrac13\right)^2 = \tfrac89.$$
By Bayes' rule, $$P(B \mid A) = \frac{P(A \mid B)\,P(B)}{P(A)} = \frac{\frac89\cdot\frac9{16}}{\frac34} = \frac23.$$` });

const BINGO = String.raw`At the MLK Student Union Open House, every booth in the building is represented by exactly one square on a $5\times5$ bingo card (25 squares total). For each booth, Melody decides independently whether to visit it. She visits any given booth with probability $p$ and skips it with probability $1-p$. A square is marked if Melody visits its booth.

There are 12 possible bingo lines: the 5 rows, the 5 columns, and the 2 diagonals. Let $X$ denote the total number of bingo lines that are completely marked. Note that there is no "free square".`;
Q([S, "expectation", "variance", "inclexcl", "concentration"], "Fa25 Final Q13 (Bingo), parts 1-3", {
  stem: BINGO + String.raw`

**Q13.1** Compute the expectation $\mathbb{E}[X]$.

**Q13.2** Consider two different bingo lines that share exactly one square. What is the probability that both get completely marked?

**Q13.3** Consider two different bingo lines that do not share any squares. What is the probability that both get completely marked?`,
  hint: String.raw`Indicators per line. For pairs, count how many distinct squares the two lines cover together.`,
  sol: String.raw`**Q13.1: $12p^5$.** Let $X_i$ be the indicator r.v. for the event that line $i$ (a row, column, or diagonal) is completely marked. Then $X = \sum_{i=1}^{12} X_i$ and by linearity of expectation, $\mathbb{E}[X] = \sum_{i=1}^{12}\mathbb{E}[X_i] = 12p^5$, since a line has 5 squares and all must be visited.

**Q13.2: $p^9$.** If they share a square, then a total of 9 squares need to be filled between the two of them, each of which has an independent $p$ probability of being filled.

**Q13.3: $p^{10}$.** If they don't share a square, then a total of 10 squares need to be filled between the two of them, each of which has an independent $p$ probability of being filled.` });
Q([S, "variance", "inclexcl", "concentration"], "Fa25 Final Q13 (Bingo), parts 4-6", {
  stem: BINGO + String.raw`

Let $a = \mathbb{E}[X] = 12p^5$, $b = p^9$ (both lines of a pair sharing one square marked), $c = p^{10}$ (both lines of a disjoint pair marked).

**Q13.4** Compute the variance $\mathrm{Var}(X)$. Feel free to leave your answer in terms of $a$, $b$, and/or $c$.

**Q13.5** Students win a sticker if they have at least 1 bingo line. Give an upper bound for the probability that Melody achieves at least one bingo line, i.e. $P[X \ge 1]$, using the union bound.

**Q13.6** Students win a pair of socks if they have at least 2 bingo lines. Give an upper bound for the probability that Melody achieves at least two bingo lines, i.e. $P[X \ge 2]$, using Chebyshev's inequality. Give your answer in terms of $\mathbb{E}[X]$ and $\mathrm{Var}(X)$.`,
  hint: String.raw`Q13.4: $\mathbb{E}[X^2] = \sum\mathbb{E}[X_i] + 2\sum_{i<j}\mathbb{E}[X_iX_j]$. Count pairs that share no square (two rows or two columns) versus the rest. Q13.6: one-sided deviation $X - \mathbb{E}[X] \ge 2 - \mathbb{E}[X]$.`,
  sol: String.raw`**Q13.4: $12p^5 + 2(20p^{10} + 46p^9) - (12p^5)^2$.**

Consider pairs of bingo lines. If they are both rows or both columns, they share no squares: $2\binom52 = 20$ such pairs. Any other pair shares exactly one square, so the number of sharing pairs is $\binom{12}2 - 20 = 46$.

For a fixed line $i$, $\mathbb{E}[X_i] = p^5$. For $i \ne j$, $\mathbb{E}[X_iX_j] = p^{10}$ if lines $i, j$ share no squares, and $\mathbb{E}[X_iX_j] = p^9$ if they share one square. Now expand:
$$\mathbb{E}[X^2] = \mathbb{E}\Big[\Big(\sum_{i=1}^{12}X_i\Big)^2\Big] = \sum_{i=1}^{12}\mathbb{E}[X_i] + 2\sum_{1\le i<j\le12}\mathbb{E}[X_iX_j].$$
Grouping by overlap type gives $\mathbb{E}[X^2] = 12p^5 + 2(20p^{10} + 46p^9)$. Also $\mathbb{E}[X] = 12p^5$, so
$$\mathrm{Var}(X) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2 = 12p^5 + 2(20p^{10} + 46p^9) - (12p^5)^2.$$
In terms of the previous parts, this would be $a + 92b + 40c - a^2$.

**Q13.5: $12p^5$.** Let $L_i$ be the event that line $i$ is completely marked. Then $P[X \ge 1] = P\big(\bigcup_{i=1}^{12} L_i\big) \le \sum_{i=1}^{12}P(L_i) = 12p^5$.

**Q13.6: $\dfrac{\mathrm{Var}(X)}{(2 - \mathbb{E}[X])^2}$.** Apply Chebyshev to the deviation above the mean:
$$P[X \ge 2] = P[X - \mathbb{E}[X] \ge 2 - \mathbb{E}[X]] \le \frac{\mathrm{Var}(X)}{(2 - \mathbb{E}[X])^2},$$
assuming $2 > \mathbb{E}[X]$ (otherwise the bound is trivial).` });

Q([S, "covariance", "condprob"], "Fa25 Final Q14 (Covariance Proof)", {
  stem: String.raw`Consider two events $A, B$ with nonzero probability and indicators $\mathbf{I}_A, \mathbf{I}_B$ for them.

Show that, if $\mathrm{Cov}(\mathbf{I}_A, \mathbf{I}_B) > 0$, then $P(A \mid B) > P(A)$.`,
  hint: String.raw`For indicators, $\mathbb{E}[\mathbf{I}_A\mathbf{I}_B] = P(A \cap B)$ and $\mathbb{E}[\mathbf{I}_A] = P(A)$. Then substitute $P(A \cap B) = P(A \mid B)P(B)$ and factor out $P(B)$.`,
  sol: String.raw`$$\mathrm{Cov}(\mathbf{I}_A, \mathbf{I}_B) = \mathbb{E}[\mathbf{I}_A\mathbf{I}_B] - \mathbb{E}[\mathbf{I}_A]\,\mathbb{E}[\mathbf{I}_B] = P(A \cap B) - P(A)P(B).$$
Also, $P(A \cap B) = P(A \mid B)P(B)$, so
$$\mathrm{Cov}(\mathbf{I}_A, \mathbf{I}_B) = P(A \mid B)P(B) - P(A)P(B) = P(B)\big(P(A \mid B) - P(A)\big).$$
Since $P(B) > 0$ and the covariance is positive, we must have $P(A \mid B) - P(A) > 0$, hence $P(A \mid B) > P(A)$.` });
