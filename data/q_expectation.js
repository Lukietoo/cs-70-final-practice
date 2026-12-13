// Expectation & Linearity (Notes 19, 20). Source: CS 70 Fa26 Quiz 9, topic 2.
const CTX_EX = "Pass threshold: 2 of 2.";
const H_EXA = String.raw`Write the count as a sum of indicators, one per "slot" (per person, per window of consecutive trials, per pair). $\mathbb{E}[\text{count}] = (\#\text{slots}) \times P[\text{one slot succeeds}]$. Linearity needs no independence. Count the slots carefully (e.g. $n$ trials have $n-2$ windows of length 3).`;
const H_EXB = String.raw`Linearity: $\mathbb{E}[X+Y] = \mathbb{E}[X] + \mathbb{E}[Y]$ even when $X, Y$ are dependent. Find each expectation separately; use symmetry where you can.`;

Q("expectation", "Quiz 9 (9am) 2(a)", { ctx: CTX_EX,
  stem: String.raw`Now that it's November, it's officially time for the holiday season! The 9 TAs on CS 70 course staff participate in a Secret Santa; each TA is randomly assigned 2 distinct other TAs to give a gift to (with no one assigned themselves). However, each TA secretly has 2 other TAs they actually want to give their gifts to.

What is the expected number of TAs that end up giving their 2 gifts to the exact 2 other TAs they hoped to gift?`,
  hint: H_EXA,
  sol: String.raw`Let $A$ be the random variable that tells how many TAs gift the 2 others they hoped to gift, and let $A_i$ be the indicator variable for the event that the $i$th TA gifts the 2 others they hoped to gift.

Each TA chooses 2 distinct recipients from the other 8 TAs, giving $\binom82$ possible pairs, of which exactly one is the pair they hoped to gift.

By Linearity of Expectation, it does not matter that indicator variables $A_i$ are not necessarily independent. Hence,
$$\mathbb{E}[A] = \mathbb{E}\Big[\sum_{i=1}^9 A_i\Big] = \sum_{i=1}^9 \mathbb{E}[A_i] = \sum_{i=1}^9 P[A_i = 1] = \sum_{i=1}^9 \frac{1}{\binom82} = 9\cdot\frac1{28} = \frac9{28}.$$` });
Q("expectation", "Quiz 9 (9am) 2(b)", { ctx: CTX_EX,
  stem: String.raw`A hat contains 4 slips of paper labeled 1, 2, 3, 4. Alice draws a slip uniformly at random and keeps it, and then Bob draws a slip uniformly at random from the remaining 3.

Let $X$ be the label on Bob's slip, and let $Y$ be the absolute difference between the labels on Alice's and Bob's slips.

What is $\mathbb{E}[X+Y]$?`,
  hint: H_EXB,
  sol: String.raw`First, every ordered pair of distinct labels (Alice's, Bob's) is equally likely, so by symmetry Bob is equally likely to get any label. So $X \sim \text{Uniform}\{1,2,3,4\}$ and $\mathbb{E}[X] = \frac{1+4}{2} = 2.5$.

Second, of the $4\cdot3 = 12$ equally likely ordered pairs, 6 have difference 1, 4 have difference 2, and 2 have difference 3. So $P[Y=1] = \frac6{12}$, $P[Y=2] = \frac4{12}$, $P[Y=3] = \frac2{12}$, and
$$\mathbb{E}[Y] = 1\cdot\tfrac6{12} + 2\cdot\tfrac4{12} + 3\cdot\tfrac2{12} = \tfrac53.$$
Using linearity of expectation, $$\mathbb{E}[X+Y] = \mathbb{E}[X] + \mathbb{E}[Y] = \frac52 + \frac53 = \frac{25}6.$$` });

Q("expectation", "Quiz 9 (10am) 2(a)", { ctx: CTX_EX,
  stem: String.raw`Chloe is teaching Erica how to ice skate at the SF Union Square rink! Unfortunately, despite her long practice session, Erica is very bad at ice skating and always has a $6/7$ chance of falling when attempting a trick, independent of all other tricks. Suppose Erica attempts 700 tricks in a row.

What is the expected number of times Erica will successfully land 3 tricks in a row during her practice session? [Note: longer successes count multiple times toward the 3-in-a-row. For example, if Erica lands 4-in-a-row, this counts as two times she landed 3-in-a-row.]`,
  hint: H_EXA,
  sol: String.raw`Let $X$ be the random variable that tells how many times Erica successfully lands 3 tricks in a row, and let $X_i$ be the indicator variable for the event that Erica successfully lands tricks $i$, $i+1$, and $i+2$.

For each sequence of 3 consecutive tricks, the probability that Erica successfully lands all 3 is $\left(\frac17\right)^3$, since she has a $\frac67$ chance of falling (and thus a $\frac17$ chance of landing a trick) on each attempt, independently.

By linearity of expectation,
$$\mathbb{E}[X] = \mathbb{E}\Big[\sum_{i=1}^{698} X_i\Big] = \sum_{i=1}^{698} P[X_i = 1] = 698\cdot\left(\frac17\right)^3 = \frac{698}{343}.$$` });
Q("expectation", "Quiz 9 (10am) 2(b)", { ctx: CTX_EX,
  stem: String.raw`You roll two fair 6-sided dice. Let $X$ be the number of dice that show a 6, and let $Y$ be the number of distinct values shown (so $Y = 1$ if the dice match and $Y = 2$ otherwise).

What is $\mathbb{E}[X+Y]$?`,
  hint: H_EXB,
  sol: String.raw`First, since $X \sim \text{Binomial}(2, 1/6)$, $\mathbb{E}[X] = 2\cdot\frac16 = \frac13$.

Second, the dice match in 6 of the 36 equally likely outcomes, so $P[Y=1] = \frac6{36} = \frac16$ and $P[Y=2] = \frac{30}{36} = \frac56$. So
$$\mathbb{E}[Y] = 1\cdot\tfrac16 + 2\cdot\tfrac56 = \tfrac{11}6.$$
Using linearity of expectation, $$\mathbb{E}[X+Y] = \frac13 + \frac{11}6 = \frac{13}6.$$` });

Q("expectation", "Quiz 9 (2pm) 2(a)", { ctx: CTX_EX,
  stem: String.raw`Sam commutes to Berkeley every morning via the BART, which has been revamped magically so that 4 of the lines go to Berkeley and are always available for Sam when he leaves home. Every morning, he chooses one of the 4 lines and one of 3 time slots to leave at randomly and uniformly, and independently of other days. Suppose Sam commutes to Berkeley for 365 consecutive days.

What is the expected number of consecutive pairs of days where he chooses to take the same BART line at the same departure time?`,
  hint: H_EXA,
  sol: String.raw`Let $X$ be the random variable that tells how many consecutive pairs of days Sam chooses the same BART line and departure time, and let $X_i$ be the indicator variable for the event that Sam chooses the same BART line and departure time on days $i$ and $i+1$.

For each consecutive pair of days, the probability that Sam chooses the exact same combination is $4\cdot3\cdot\frac1{12}\cdot\frac1{12} = \frac1{12}$, since there are 4 possible lines and 3 possible departure times, and his choices are independent across days.

By linearity of expectation,
$$\mathbb{E}[X] = \sum_{i=1}^{364} P[X_i = 1] = 364\cdot\frac1{12} = \frac{91}3.$$` });
Q("expectation", "Quiz 9 (2pm) 2(b)", { ctx: CTX_EX,
  stem: String.raw`Ten cards labeled $1, 2, \dots, 10$ are shuffled uniformly at random and placed face down in a row. Let $X$ be the position of the card labeled 1 (so $X = 1$ if card 1 is the leftmost card). Let $Y$ be the number of even labels among the first two cards in the row.

What is $\mathbb{E}[X+Y]$?`,
  hint: H_EXB,
  sol: String.raw`First, card 1 is equally likely to be in any of the 10 positions, so $X \sim \text{Uniform}\{1, \dots, 10\}$ and $\mathbb{E}[X] = \frac{1+10}2 = 5.5$.

Second, the first two cards are a uniformly random pair from the $\binom{10}2 = 45$ pairs, and 5 of the 10 labels are even, so
$$P[Y=0] = \frac{\binom52}{45} = \frac{10}{45},\quad P[Y=1] = \frac{5\cdot5}{45} = \frac{25}{45},\quad P[Y=2] = \frac{\binom52}{45} = \frac{10}{45}.$$
So $\mathbb{E}[Y] = 0\cdot\frac{10}{45} + 1\cdot\frac{25}{45} + 2\cdot\frac{10}{45} = 1$. Using linearity of expectation, $$\mathbb{E}[X+Y] = 5.5 + 1 = 6.5.$$` });

Q("expectation", "Quiz 9 (4pm) 2(a)", { ctx: CTX_EX,
  stem: String.raw`Jia Jun is an extremely active member of Cal Band and plays in 700 consecutive football games. Each game, the band chooses 1 out of 7 opening songs to play uniformly and randomly, and independently from other games.

What is the expected number of pairs of games (note: (game $x$, game $y$) is the same pair as (game $y$, game $x$)) where Jia Jun will play the same song?`,
  hint: H_EXA + String.raw` Here the slots are ALL unordered pairs of games, not just consecutive ones.`,
  sol: String.raw`Let $X$ be the random variable that tells how many pairs of games Jia Jun plays the same song, and let $X_{i,j}$ be the indicator variable for the event that the band chooses the same opening song for games $i$ and $j$, where $i < j$.

For each pair of games, the probability that the band chooses the same song is $7\cdot\frac17\cdot\frac17 = \frac17$, since there are 7 possible songs and the choices are independent across games.

By linearity of expectation,
$$\mathbb{E}[X] = \sum_{1\le i<j\le700} P[X_{i,j} = 1] = \binom{700}2\cdot\frac17 = 34{,}950.$$` });
Q("expectation", "Quiz 9 (4pm) 2(b)", { ctx: CTX_EX,
  stem: String.raw`Let $X$ be the result of a fair 10-sided die roll with sides $\{1, 2, \dots, 10\}$. Let $Y$ be $X \bmod 3$.

What is $\mathbb{E}[X+Y]$?`,
  hint: H_EXB,
  sol: String.raw`First, $X \sim \text{Uniform}\{1, \dots, 10\}$, so $\mathbb{E}[X] = \frac{1+10}2 = 5.5$.

Second, $P[Y=0] = \frac3{10}$, $P[Y=1] = \frac4{10}$, $P[Y=2] = \frac3{10}$. So
$$\mathbb{E}[Y] = 0\cdot\tfrac3{10} + 1\cdot\tfrac4{10} + 2\cdot\tfrac3{10} = 1.$$
Using Linearity of Expectation, $\mathbb{E}[X+Y] = 5.5 + 1 = 6.5$.` });
