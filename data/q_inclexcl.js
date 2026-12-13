// Inclusion-Exclusion & Union Bound (Note 18). Source: CS 70 Fa26 Quiz 8, topic 3.
const CTX_IE = "Pass threshold: 2 of 3.";
const H_IE2 = String.raw`Two-event inclusion-exclusion: add the singles, subtract the overlap once.`;
const H_BINS = String.raw`Let $A_i$ = "bin $i$ is empty" for each of the 3 bins named. $P[A_i]$: every ball avoids bin $i$. $P[A_i\cap A_j]$: every ball avoids both. Then apply 3-event inclusion-exclusion.`;
const H_UB = String.raw`Write the bad event as a union of simple events $A_S$ (one per subset or per bin). Compute one $P[A_S]$, then multiply by how many such events there are. The union bound needs no independence.`;

// ---- 9am ----
Q("inclexcl", "Quiz 8 (9am) 3(a)", { ctx: CTX_IE,
  stem: String.raw`Let $A$ and $B$ be events on the same probability space, where $P[A] = \frac13$, $P[B] = \frac12$, and $P[A\cap B] = \frac16$. What is $P[A\cup B]$?`,
  hint: H_IE2,
  sol: String.raw`Using the Principle of Inclusion-Exclusion,
$$P[A\cup B] = P[A] + P[B] - P[A\cap B] = \frac13 + \frac12 - \frac16 = \frac23.$$` });
Q("inclexcl", "Quiz 8 (9am) 3(b)", { ctx: CTX_IE,
  stem: String.raw`Suppose I throw 5 balls into 4 bins, where each ball is equally likely to land in any of the bins, regardless of how the other balls landed. What is the probability that at least 1 of the first 3 bins is empty?`,
  hint: H_BINS,
  sol: String.raw`Let $A_i$ denote the event that bin $i$ is empty, for $i = 1,2,3$. Let $A$ denote the event that at least one of the first 3 bins is empty, so $A = A_1\cup A_2\cup A_3$. We will use the Principle of Inclusion-Exclusion.

- $P[A_i] = (\frac34)^5$, for $i = 1,2,3$. We need all 5 balls to land in one of the 3 other bins.
- $P[A_i\cap A_j] = (\frac24)^5$, for $i,j = 1,2,3$ and $i<j$. We need all 5 balls to land in either of the 2 bins that aren't $i$ or $j$.
- $P[A_1\cap A_2\cap A_3] = (\frac14)^5$. We need all 5 balls to land in bin 4.

Using the Principle of Inclusion-Exclusion,
$$\begin{aligned}P[A_1\cup A_2\cup A_3] &= P[A_1]+P[A_2]+P[A_3] - P[A_1\cap A_2] - P[A_1\cap A_3] - P[A_2\cap A_3] + P[A_1\cap A_2\cap A_3]\\ &= 3\left(\tfrac34\right)^5 - 3\left(\tfrac24\right)^5 + \left(\tfrac14\right)^5.\end{aligned}$$` });
Q("inclexcl", "Quiz 8 (9am) 3(c)", { ctx: CTX_IE,
  stem: String.raw`Each of 24 CS 70 staff members adds their birth month to a shared calendar. Assume that each person's birth month can be seen as sampled uniformly at random from the 12 months. Using the union bound, find an upper bound for the probability that at least six staff members have the same birth month. Show your work. You may leave your answer as an unevaluated expression.`,
  hint: H_UB + String.raw` Here the events are indexed by 6-person subsets $S$.`,
  sol: String.raw`For each 6-person subset $S$ of the 24 staff members, let $A_S$ be the event that everyone in $S$ has the same birth month. There are $\binom{24}{6}$ such subsets.

The first staff member's month can be arbitrary, while the other five must each match it, so $$P[A_S] = \left(\frac{1}{12}\right)^5.$$
Let $E$ be the event that at least six staff members share a birth month. Then $E = \bigcup_{|S|=6} A_S$. By the union bound,
$$P[E] \le \sum_{|S|=6} P[A_S] = \binom{24}{6}\left(\frac{1}{12}\right)^5.$$` });

// ---- 10am ----
Q("inclexcl", "Quiz 8 (10am) 3(a)", { ctx: CTX_IE,
  stem: String.raw`Each of 24 CS 70 staff members adds their birthday to a shared calendar. Assume that each person's birthday can be seen as sampled uniformly at random from the 365 days in a year. Using the union bound, find an upper bound for the probability that at least two staff members share the same birthday. Show your work. You may leave your answer as an unevaluated expression.`,
  hint: H_UB + String.raw` Index by pairs.`,
  sol: String.raw`Let $A_S$ be the event that the two staff members in a particular 2-person subset $S$ share a birthday. There are $\binom{24}{2}$ such subsets.

One birthday can be arbitrary, and the other must match. Thus, for any fixed pair $S$, $$P[A_S] = \frac{1}{365}.$$
Let $E$ denote the event that some staff members share a birthday. Then $E$ is the union of the $\binom{24}{2}$ events described above. By the union bound,
$$P[E] \le \sum_{|S|=2} P[A_S] = \binom{24}{2}\cdot\frac{1}{365}.$$` });
Q("inclexcl", "Quiz 8 (10am) 3(b)", { ctx: CTX_IE,
  stem: String.raw`Let $A$ and $B$ be events on the same probability space, where $P[A] = \frac25$, $P[B] = \frac35$, and $P[A\cap B] = \frac15$. What is $P[A\cup B]$?`,
  hint: H_IE2,
  sol: String.raw`Using the Principle of Inclusion-Exclusion,
$$P[A\cup B] = P[A] + P[B] - P[A\cap B] = \frac25 + \frac35 - \frac15 = \frac45.$$` });
Q("inclexcl", "Quiz 8 (10am) 3(c)", { ctx: CTX_IE,
  stem: String.raw`Suppose I throw 8 balls into 7 bins, where each ball is equally likely to land in any of the bins, regardless of how the other balls landed. What is the probability that at least 1 of the last 3 bins is empty?`,
  hint: H_BINS,
  sol: String.raw`Let $A_i$ denote the event that bin $i$ is empty, for $i = 5,6,7$. Let $A$ denote the event that at least one of the last 3 bins is empty, so $A = A_5\cup A_6\cup A_7$. We will use the Principle of Inclusion-Exclusion.

- $P[A_i] = (\frac67)^8$, for $i = 5,6,7$. We need all 8 balls to land in one of the 6 other bins.
- $P[A_i\cap A_j] = (\frac57)^8$, for $i,j = 5,6,7$ and $i<j$. We need all 8 balls to land in the 5 bins that aren't $i$ or $j$.
- $P[A_5\cap A_6\cap A_7] = (\frac47)^8$. We need all 8 balls to land within bins 1 through 4.

Using the Principle of Inclusion-Exclusion,
$$\begin{aligned}P[A_5\cup A_6\cup A_7] &= P[A_5]+P[A_6]+P[A_7] - P[A_5\cap A_6] - P[A_5\cap A_7] - P[A_6\cap A_7] + P[A_5\cap A_6\cap A_7]\\ &= 3\left(\tfrac67\right)^8 - 3\left(\tfrac57\right)^8 + \left(\tfrac47\right)^8.\end{aligned}$$` });

// ---- 1pm ----
Q("inclexcl", "Quiz 8 (1pm) 3(a)", { ctx: CTX_IE,
  stem: String.raw`Suppose I throw 6 balls into 7 bins, where each ball is equally likely to land in any of the bins, regardless of how the other balls landed. What is the probability that at least 1 of the last 3 bins is empty?`,
  hint: H_BINS,
  sol: String.raw`Let $A_i$ denote the event that bin $i$ is empty, for $i = 5,6,7$, so the event we want is $A_5\cup A_6\cup A_7$.

- $P[A_i] = (\frac67)^6$: all 6 balls land in one of the 6 other bins.
- $P[A_i\cap A_j] = (\frac57)^6$ for $i<j$: all 6 balls land in the 5 bins that aren't $i$ or $j$.
- $P[A_5\cap A_6\cap A_7] = (\frac47)^6$: all 6 balls land within bins 1 through 4.

By Inclusion-Exclusion,
$$P[A_5\cup A_6\cup A_7] = 3\left(\tfrac67\right)^6 - 3\left(\tfrac57\right)^6 + \left(\tfrac47\right)^6.$$` });
Q("inclexcl", "Quiz 8 (1pm) 3(b)", { ctx: CTX_IE,
  stem: String.raw`Let $A$ and $B$ be events on the same probability space, where $P[A] = \frac38$, $P[B] = \frac12$, and $P[A\cap B] = \frac18$. What is $P[A\cup B]$?`,
  hint: H_IE2,
  sol: String.raw`$$P[A\cup B] = P[A] + P[B] - P[A\cap B] = \frac38 + \frac12 - \frac18 = \frac34.$$` });
Q("inclexcl", "Quiz 8 (1pm) 3(c)", { ctx: CTX_IE,
  stem: String.raw`Aarush throws 40 balls into 7 bins, and each ball lands in one of the 7 bins uniformly at random. Using the union bound, find an upper bound for the probability that at least one bin has exactly 2 balls. Show your work. You may leave your answer as an unevaluated expression.`,
  hint: H_UB + String.raw` Here index by bin. For one bin: which 2 balls land in it, and what must every other ball do?`,
  sol: String.raw`Let $A_i$ be the event that bin $i$ contains exactly 2 balls, for $i = 1,\dots,7$. Choose which two balls land in this bin; all other balls must avoid it. Therefore, for each bin $i$,
$$P[A_i] = \binom{40}{2}\left(\frac17\right)^2\left(\frac67\right)^{38}.$$
Let $E$ denote the event that at least one bin contains exactly 2 balls. Then $E$ is the union of the 7 events described above. By the union bound,
$$P[E] \le \sum_{i=1}^{7} P[A_i] = 7\binom{40}{2}\left(\frac17\right)^2\left(\frac67\right)^{38}.$$` });

// ---- 3pm ----
Q("inclexcl", "Quiz 8 (3pm) 3(a)", { ctx: CTX_IE,
  stem: String.raw`Let $A$ and $B$ be events on the same probability space, where $P[A] = \frac14$, $P[B] = \frac38$, and $P[A\cap B] = \frac1{16}$. What is $P[A\cup B]$?`,
  hint: H_IE2,
  sol: String.raw`$$P[A\cup B] = P[A] + P[B] - P[A\cap B] = \frac14 + \frac38 - \frac1{16} = \frac9{16}.$$` });
Q("inclexcl", "Quiz 8 (3pm) 3(b)", { ctx: CTX_IE,
  stem: String.raw`Suppose I throw 6 balls into 4 bins, where each ball is equally likely to land in any of the bins, regardless of how the other balls landed. What is the probability that at least 1 of the first 3 bins is empty?`,
  hint: H_BINS,
  sol: String.raw`Let $A_i$ denote the event that bin $i$ is empty, for $i = 1,2,3$.

- $P[A_i] = (\frac34)^6$: all 6 balls land in one of the 3 other bins.
- $P[A_i\cap A_j] = (\frac24)^6$ for $i<j$: all 6 balls land in the 2 bins that aren't $i$ or $j$.
- $P[A_1\cap A_2\cap A_3] = (\frac14)^6$: all 6 balls land in bin 4.

By Inclusion-Exclusion,
$$P[A_1\cup A_2\cup A_3] = 3\left(\tfrac34\right)^6 - 3\left(\tfrac24\right)^6 + \left(\tfrac14\right)^6.$$` });
Q("inclexcl", "Quiz 8 (3pm) 3(c)", { ctx: CTX_IE,
  stem: String.raw`Each of 5 students in a CS 70 office hours adds their birth month to a shared calendar. Assume that each person's birth month can be seen as sampled uniformly at random from the 12 months. Using the union bound, find an upper bound for the probability that at least two students have the same birth month. Show your work. You may leave your answer as an unevaluated expression.`,
  hint: H_UB + String.raw` Index by pairs of students.`,
  sol: String.raw`For each pair $S$ of students, let $A_S$ denote the event that the two students in $S$ have the same birth month. There are $\binom52$ pairs.

One student's month is arbitrary, and the other must match it, so $P[A_S] = 1/12$.

Let $E$ denote the event that at least two students share a birth month. By the union bound,
$$P[E] = P\Big[\bigcup_{|S|=2} A_S\Big] \le \sum_{|S|=2} P[A_S] = \binom52\cdot\frac1{12}.$$` });
