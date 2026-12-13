// Independence & the Product Rule (Note 17). Source: CS 70 Fa26 Quiz 8, topic 2.
const CTX_IND = "Pass threshold: 3 of 4.";
const H_INDTF = String.raw`Compute $P[A]$, $P[B]$, and $P[A \cap B]$ by counting outcomes, then compare $P[A]P[B]$ with $P[A \cap B]$. Disjoint events with positive probability are never independent.`;
const H_INDM = String.raw`Mutual independence: the probability of the intersection is the product.`;
const H_INDB = String.raw`Each ball independently must avoid the named bins. Multiply the per-ball probability over all balls.`;

Q("independence", "Quiz 8 (9am) 2(a)", { ctx: CTX_IND,
  stem: String.raw`Let $A$, $B$, and $C$ be mutually independent events on the same probability space, where $P[A] = \frac23$, $P[B] = \frac12$, and $P[C] = \frac15$. What is $P[A \cap B \cap C]$?`,
  hint: H_INDM,
  sol: String.raw`Since $A$, $B$, and $C$ are mutually independent, $$P[A \cap B \cap C] = P[A]\cdot P[B]\cdot P[C] = \frac23\cdot\frac12\cdot\frac15 = \frac1{15}.$$` });
Q("independence", "Quiz 8 (9am) 2(b)", { ctx: CTX_IND,
  stem: String.raw`Suppose I throw 10 balls into 5 bins, where each ball is equally likely to land in any of the bins, regardless of how the other balls landed. What is the probability that the first 3 bins are empty?`,
  hint: H_INDB,
  sol: String.raw`$$\begin{aligned}P[\text{first 3 bins empty}] &= P[\text{all 10 balls do not land in first 3 bins}] = P\Big[\bigcap_{i=1}^{10} \text{ball } i \text{ does not land in first 3 bins}\Big]\\ &= \prod_{i=1}^{10} P[\text{ball } i \text{ does not land in first 3 bins}] = \prod_{i=1}^{10}\left(1 - \frac35\right) = \left(\frac25\right)^{10}\end{aligned}$$
where the third equality comes from each ball being independent of the other balls, and the fourth equality comes from each ball having a $\frac15$ chance to land in a given bin.` });
Q("independence", "Quiz 8 (9am) 2(c)", { ctx: CTX_IND,
  stem: String.raw`Suppose I roll 2 fair 6-sided dice whose sides are numbered 1 through 6. Let $A$ be the event that the first die lands on a 1, and let $B$ be the event that the sum of my rolls is 9.

True or False: $A$ and $B$ are independent events. Justify your answer using the definition of independent events. Your justification should include some calculations.`,
  hint: H_INDTF,
  sol: String.raw`**False.**

$P[A] = \frac16$, since 1 out of the 6 equally likely outcomes for the first die roll is a 1.

$P[B] = \frac4{36} = \frac19$, since 4 out of the 36 equally likely outcomes for both dice rolls ($(3,6), (4,5), (5,4)$ and $(6,3)$) have a sum of 9.

However, $P[A \cap B] = 0$, since no outcome has both the first die roll be 1 and the sum of both dice rolls be 9.

Thus, $P[A]\,P[B] \ne P[A \cap B]$, as $\frac16\cdot\frac19 = \frac1{54} \ne 0$.

Note: $A$ and $B$ are mutually exclusive events, since $P[A \cap B] = 0$. "Mutually exclusive" is not the same thing as "independent"!` });
Q("independence", "Quiz 8 (9am) 2(d)", { ctx: CTX_IND,
  stem: String.raw`Suppose I roll 1 fair 4-sided die whose sides are numbered 1 through 4. Let $A$ be the event that the die lands on a perfect square, and let $B$ be the event that the die lands on an even number.

True or False: $A$ and $B$ are independent events. Justify your answer using the definition of independent events. Your justification should include some calculations.`,
  hint: H_INDTF,
  sol: String.raw`**True.**

$P[A] = \frac24 = \frac12$, since 2 out of the 4 equally likely outcomes for the die roll (1 and 4) are perfect squares.

$P[B] = \frac24 = \frac12$, since 2 out of the 4 equally likely outcomes (2 and 4) are even.

$P[A \cap B] = \frac14$, since 1 out of the 4 equally likely outcomes (4) is both a perfect square and even.

Thus, $P[A]\,P[B] = P[A \cap B]$, as $\frac12\cdot\frac12 = \frac14$.` });

Q("independence", "Quiz 8 (10am) 2(a)", { ctx: CTX_IND,
  stem: String.raw`Suppose I roll 2 fair 4-sided dice whose sides are numbered 1 through 4. Let $A$ be the event that the first die lands on a 4, and let $B$ be the event that the sum of my rolls is 4.

True or False: $A$ and $B$ are independent events. Justify your answer using the definition of independent events. Your justification should include some calculations.`,
  hint: H_INDTF,
  sol: String.raw`**False.**

$P[A] = \frac14$, since 1 out of the 4 equally likely outcomes for the first die roll is a 4.

$P[B] = \frac3{16}$, since 3 out of the 16 equally likely outcomes for both dice rolls ($(1,3), (2,2)$, and $(3,1)$) have a sum of 4.

However, $P[A \cap B] = 0$, since no outcome has both the first die roll be 4 and the sum of both dice rolls be 4.

Thus, $P[A]\,P[B] \ne P[A \cap B]$, as $\frac14\cdot\frac3{16} = \frac3{64} \ne 0$.

Note: $A$ and $B$ are mutually exclusive events, since $P[A \cap B] = 0$. "Mutually exclusive" is not the same thing as "independent"!` });
Q("independence", "Quiz 8 (10am) 2(b)", { ctx: CTX_IND,
  stem: String.raw`Suppose I roll 1 fair 6-sided die whose sides are numbered 1 through 6. Let $A$ be the event that the die lands on a perfect square, and let $B$ be the event that the die lands on an even number.

True or False: $A$ and $B$ are independent events. Justify your answer using the definition of independent events. Your justification should include some calculations.`,
  hint: H_INDTF,
  sol: String.raw`**True.**

$P[A] = \frac26 = \frac13$, since $A = \{1, 4\}$. $P[B] = \frac36 = \frac12$, since $B = \{2, 4, 6\}$. $P[A \cap B] = \frac16$, since $A \cap B = \{4\}$.

Thus, $P[A]\,P[B] = \frac13\cdot\frac12 = \frac16 = P[A \cap B]$.` });
Q("independence", "Quiz 8 (10am) 2(c)", { ctx: CTX_IND,
  stem: String.raw`Let $A$, $B$, and $C$ be mutually independent events on the same probability space, where $P[A] = \frac14$, $P[B] = \frac14$, and $P[C] = \frac12$. What is $P[A \cap B \cap C]$?`,
  hint: H_INDM,
  sol: String.raw`$$P[A \cap B \cap C] = P[A]\cdot P[B]\cdot P[C] = \frac14\cdot\frac14\cdot\frac12 = \frac1{32}.$$` });
Q("independence", "Quiz 8 (10am) 2(d)", { ctx: CTX_IND,
  stem: String.raw`Suppose I throw 3 balls into 5 bins, where each ball is equally likely to land in any of the bins, regardless of how the other balls landed. What is the probability that the last 3 bins are empty?`,
  hint: H_INDB,
  sol: String.raw`$$P[\text{last 3 bins empty}] = P\Big[\bigcap_{i=1}^{3} \text{ball } i \text{ does not land in last 3 bins}\Big] = \prod_{i=1}^{3}\left(1 - \frac35\right) = \left(\frac25\right)^3$$
where the product step comes from each ball being independent of the other balls, and $1 - \frac35$ from each ball having a $\frac15$ chance to land in a given bin.` });
