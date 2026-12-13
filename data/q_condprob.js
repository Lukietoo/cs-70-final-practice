// Conditional Probability & Bayes (Note 17). Source: CS 70 Fa26 Quiz 8, topic 1.
const CTX_CP = "Pass threshold: 2 of 2.";
const H_CPA = String.raw`$P[A \cap B] = P[A \mid B]\,P[B] = P[B \mid A]\,P[A]$. Either pair works; check that both agree. Not every given number is needed.`;
const H_CPB = String.raw`Bayes: $P[J \mid X] = P[X \mid J]\,P[J] / P[X]$ where $X$ = "at least one arrived". What is $P[X \mid J]$? Get $P[X]$ by total probability over $J$ vs. $\overline J$ (or $1 - P[\text{neither}]$).`;

Q("condprob", "Quiz 8 (9am) 1(a)", { ctx: CTX_CP,
  stem: String.raw`Let $A$ and $B$ be events on the same probability space, where $P[A] = \frac{11}{28}$, $P[B] = \frac38$, $P[A \mid B] = \frac8{21}$, and $P[B \mid A] = \frac4{11}$. What is $P[A \cap B]$?`,
  hint: H_CPA,
  sol: String.raw`Applying the definition of conditional probability $P[A \mid B] = \frac{P[A \cap B]}{P[B]}$, we can get
$$P[A \cap B] = P[A \mid B]\,P[B] = \frac8{21}\cdot\frac38 = \frac17.$$
Alternatively, $$P[A \cap B] = P[B \mid A]\,P[A] = \frac4{11}\cdot\frac{11}{28} = \frac17.$$` });
Q("condprob", "Quiz 8 (9am) 1(b)", { ctx: CTX_CP,
  stem: String.raw`Sam and Jia Jun are racing to their EECS183 discussion! They're both taking different BART trains. To make their discussion quiz on time, they must arrive at Downtown Berkeley before 2pm.

Let $S$ be the event that Sam's train arrives before 2pm, and let $J$ be the event that Jia Jun's train arrives before 2pm. $S$ and $J$ are independent events, with $P[S] = \frac12$ and $P[J] = \frac13$.

Given that at least one of them arrived before 2pm, what is the probability that Jia Jun arrived before 2pm? Show your work.`,
  hint: H_CPB,
  sol: String.raw`Let $X$ be the event that at least one of Sam or Jia Jun arrived before 2pm, so $X = J \cup S$. Recall Bayes' rule: $P[Y \mid Z] = \frac{P[Z \mid Y]\,P[Y]}{P[Z]}$. We can represent this problem as:
$$P[J \mid X] = \frac{P[X \mid J]\,P[J]}{P[X]}.$$
Because $X = J \cup S$, we know that $P[X \mid J] = 1$. We also know $P[J] = \frac13$. To find $P[X]$, we can partition the sample space based on whether $J$ happens and use the law of total probability.
$$P[X] = P[X \mid J]\,P[J] + P[X \mid \overline J]\,P[\overline J] = P[J] + P[S]\,P[\overline J] = \frac13 + \frac12\cdot\frac23 = \frac23.$$
Therefore, $$P[J \mid X] = \frac{1\cdot\frac13}{\frac23} = \frac12.$$` });

Q("condprob", "Quiz 8 (10am) 1(a)", { ctx: CTX_CP,
  stem: String.raw`Cadence and Chloe are running late to Trader Joe's! They're both taking different BART trains. To make their grocery-shopping social on time, they must arrive at Downtown Berkeley before 3pm.

Let $C_1$ be the event that Cadence's train arrives before 3pm, and let $C_2$ be the event that Chloe's train arrives before 3pm. $C_1$ and $C_2$ are independent events, with $P[C_1] = \frac15$ and $P[C_2] = \frac34$.

Given that at least one of them arrived before 3pm, what is the probability that Cadence arrived before 3pm? Show your work.`,
  hint: H_CPB,
  sol: String.raw`Let $X$ be the event that at least one of Cadence or Chloe arrived before 3pm, so $X = C_1 \cup C_2$. By Bayes' rule,
$$P[C_1 \mid X] = \frac{P[X \mid C_1]\,P[C_1]}{P[X]}.$$
Because $X = C_1 \cup C_2$, we know that $P[X \mid C_1] = 1$. We also know $P[C_1] = \frac15$. To find $P[X]$, partition on whether $C_1$ happens and use the law of total probability:
$$P[X] = P[X \mid C_1]\,P[C_1] + P[X \mid \overline{C_1}]\,P[\overline{C_1}] = P[C_1] + P[C_2]\,P[\overline{C_1}] = \frac15 + \frac34\cdot\frac45 = \frac45.$$
Therefore, $$P[C_1 \mid X] = \frac{1\cdot\frac15}{\frac45} = \frac14.$$` });
Q("condprob", "Quiz 8 (10am) 1(b)", { ctx: CTX_CP,
  stem: String.raw`Let $A$ and $B$ be events on the same probability space, where $P[A] = \frac3{10}$, $P[B] = \frac4{15}$, $P[A \mid B] = \frac58$, and $P[B \mid A] = \frac59$. What is $P[A \cap B]$?`,
  hint: H_CPA,
  sol: String.raw`$$P[A \cap B] = P[A \mid B]\,P[B] = \frac58\cdot\frac4{15} = \frac16.$$
Alternatively, $$P[A \cap B] = P[B \mid A]\,P[A] = \frac59\cdot\frac3{10} = \frac16.$$` });
