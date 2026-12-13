// Probability Spaces (Note 16). Source: CS 70 Fa26 Quiz 7, topic 2.
const CTX_PS = "Pass threshold: 4 of 5.";
const H_UNI = String.raw`Uniform space: $P[A] = |A| / |\Omega|$. Count favorable outcomes over total.`;
const H_COMP = String.raw`"At least one" is usually easiest through the complement: $1 - P[\text{none}]$.`;
const H_UNFAIR = String.raw`The remaining probability $1 - p$ is split evenly over the other faces. Then add the probabilities of the faces you want.`;
const H_SB = String.raw`Stars and bars for the total count; pre-assign 1 to each variable for the "all positive" count.`;

// ---- 9am ----
Q("probspaces", "Quiz 7 (9am) 2(a)", { ctx: CTX_PS,
  stem: String.raw`Ethelyn has 17 colored balls, of which 14 are red and 3 are blue. Ethelyn puts all the balls into a bag and shuffles them. If she takes the balls out one by one, what is the probability that the 15th ball she takes out is red?`,
  hint: String.raw`Symmetry: is position 15 any different from position 1?`,
  sol: String.raw`Every ordering of the balls is equally likely, so by symmetry the 15th ball is equally likely to be any of the 17 balls, just like the 1st ball. Since 14 of the 17 balls are red, the probability is $\frac{14}{17}$.` });
Q("probspaces", "Quiz 7 (9am) 2(b)", { ctx: CTX_PS,
  stem: String.raw`200 chimpanzees are hosting an election. 10 of them are infantile, 20 of them are working age, and 170 of them are senile. Somehow, each chimpanzee has an equal chance of winning the election. What is the chance that a senile chimpanzee wins the election?`,
  hint: H_UNI,
  sol: String.raw`Each of the 200 chimpanzees wins with probability $\frac1{200}$, so $$P[\text{senile winner}] = \frac{170}{200} = \frac{17}{20}.$$` });
Q("probspaces", "Quiz 7 (9am) 2(c)", { ctx: CTX_PS,
  stem: String.raw`Suppose two integers are chosen independently and uniformly at random from $\{1, 2, \dots, 20\}$. What is the probability that at least one of them is divisible by 4 or 5?`,
  hint: H_COMP + String.raw` First count how many of 1..20 are divisible by 4 or 5 (watch the double count).`,
  sol: String.raw`There are 5 multiples of 4 and 4 multiples of 5 in $\{1, 2, \dots, 20\}$. Since 20 is counted in both groups, there are $5 + 4 - 1 = 8$ integers divisible by 4 or 5. Thus, 12 integers are divisible by neither 4 nor 5.

The complement of the requested event is that neither chosen integer is divisible by 4 or 5. Since the two choices are independent, the probability is $$1 - \left(\frac{12}{20}\right)^2 = 1 - \frac9{25} = \frac{16}{25}.$$` });
Q("probspaces", "Quiz 7 (9am) 2(d)", { ctx: CTX_PS,
  stem: String.raw`Suppose that every nonnegative solution to $x_1 + x_2 + x_3 + x_4 = 10$ is equally likely. What is the probability that $x_1, x_2, x_3, x_4$ are all positive? Leave answers in unsimplified form.`,
  hint: H_SB,
  sol: String.raw`Clarification: every nonnegative *integer* solution.

First, we find the number of nonnegative solutions to this equation. This can be formulated as stars and bars, where we have 10 stars and 3 bars, so there are $\binom{13}{3}$ equally likely solutions.

Next, we find the number of solutions where every $x_i$ is positive. If we pre-assign every variable 1 star, then we already guarantee that every solution is positive. Now, we are left with 6 stars to distribute, so there are $\binom93$ distinct solutions. Thus, the probability is $$\frac{\binom93}{\binom{13}3}.$$` });
Q("probspaces", "Quiz 7 (9am) 2(e)", { ctx: CTX_PS,
  stem: String.raw`Suppose I roll 1 unfair 8-sided dice whose sides are numbered 1 through 8. It has a $\frac1{15}$ chance of landing on a 2, and all the other sides are equally likely. What is the probability that my die lands on an even number?`,
  hint: H_UNFAIR,
  sol: String.raw`There is a $\frac1{15}$ probability of landing on a 2, so there is a $1 - \frac1{15} = \frac{14}{15}$ probability of not landing on a 2. Since each of the 7 other outcomes ($\{1,3,4,5,6,7,8\}$) is equally likely, each has probability $\frac17\cdot\frac{14}{15} = \frac2{15}$.

The probability that my dice lands on an even number is the probability that it lands on a 2, 4, 6, or 8, which is $\frac1{15} + \frac2{15} + \frac2{15} + \frac2{15} = \frac7{15}$.` });

// ---- 10am ----
Q("probspaces", "Quiz 7 (10am) 2(a)", { ctx: CTX_PS,
  stem: String.raw`Gary the Snail and Andy the Ant each roll a fair six-sided die. What is the probability that both of them roll a 1?`,
  hint: H_UNI,
  sol: String.raw`The sample space is the set of all pairs $(a, b)$ with $1 \le a, b \le 6$, which has $6\cdot6 = 36$ equally likely outcomes. The desired outcome $(1,1)$ is exactly one of them, so the probability is $\frac1{6\cdot6} = \frac1{36}$.` });
Q("probspaces", "Quiz 7 (10am) 2(b)", { ctx: CTX_PS,
  stem: String.raw`200 chimpanzees are hosting an election. 10 of them are infantile, 20 of them are working age, and 170 of them are senile. Somehow, each chimpanzee has an equal chance of winning the election. What is the chance that an infant chimpanzee wins the election?`,
  hint: H_UNI,
  sol: String.raw`$$P[\text{infant winner}] = \frac{10}{200} = \frac1{20}.$$` });
Q("probspaces", "Quiz 7 (10am) 2(c)", { ctx: CTX_PS,
  stem: String.raw`Suppose I roll three fair 6-sided dice whose sides are numbered 1 through 6. What is the probability that at least 2 dice show the same number?`,
  hint: H_COMP + String.raw` The complement is "all three different".`,
  sol: String.raw`There are $6^3$ equally likely outcomes. The complement is that all three dice show different numbers. There are 6 choices for the first die, 5 for the second, and 4 for the third, giving $6\cdot5\cdot4$ outcomes with distinct numbers.

Using the complement rule, the probability that at least two dice match is $$1 - \frac{6\cdot5\cdot4}{6^3} = 1 - \frac59 = \frac49.$$` });
Q("probspaces", "Quiz 7 (10am) 2(d)", { ctx: CTX_PS,
  stem: String.raw`Suppose that every nonnegative solution to $x_1 + x_2 + x_3 + x_4 = 20$ is equally likely. What is the probability that $x_1, x_2, x_3, x_4$ are all positive? Leave answers in unsimplified form.`,
  hint: H_SB,
  sol: String.raw`Clarification: every nonnegative *integer* solution.

The number of nonnegative solutions is, by stars and bars with 20 stars and 3 bars, $\binom{23}{3}$. Pre-assigning every variable 1 star leaves 16 stars to distribute, so there are $\binom{19}3$ positive solutions. Thus, the probability is $$\frac{\binom{19}3}{\binom{23}3}.$$` });
Q("probspaces", "Quiz 7 (10am) 2(e)", { ctx: CTX_PS,
  stem: String.raw`Suppose I roll 1 unfair 10-sided dice whose sides are numbered 1 through 10. It has a $\frac4{13}$ chance of landing on a 9, and all the other sides are equally likely. What is the probability that my die lands on a multiple of 3?`,
  hint: H_UNFAIR,
  sol: String.raw`There is a $\frac4{13}$ probability of landing on a 9, so there is a $1 - \frac4{13} = \frac9{13}$ probability of not landing on a 9. Since each of the 9 other outcomes ($\{1,2,3,4,5,6,7,8,10\}$) is equally likely, each has probability $\frac19\cdot\frac9{13} = \frac1{13}$.

The probability that my dice lands on a multiple of 3 is the probability that it lands on a 3, 6, or 9, which is $\frac4{13} + \frac1{13} + \frac1{13} = \frac6{13}$.` });

// ---- 1pm ----
Q("probspaces", "Quiz 7 (1pm) 2(c)", { ctx: CTX_PS,
  stem: String.raw`Suppose 10 cards numbered 1 through 10 are shuffled, and 3 distinct cards are drawn uniformly at random without replacement. What is the probability that at least one selected card has a prime number?`,
  hint: H_COMP + String.raw` Is 1 prime?`,
  sol: String.raw`The prime numbers from 1 through 10 are 2, 3, 5, 7, so there are 4 prime-numbered cards and 6 nonprime-numbered cards. The complement is that all three selected cards are nonprime-numbered.

There are $\binom{10}3$ equally likely sets of three cards, of which $\binom63$ contain no primes. Thus, the probability is $$1 - \frac{\binom63}{\binom{10}3} = 1 - \frac{20}{120} = \frac56.$$` });
Q("probspaces", "Quiz 7 (1pm) 2(d)", { ctx: CTX_PS,
  stem: String.raw`Suppose I roll $d \ge 3$ fair 8-sided dice whose sides are numbered 1 through 8. What is the probability that exactly two of my dice land on a 5?`,
  hint: String.raw`Count outcomes: choose which two dice show 5, then the others avoid 5. Divide by $8^d$.`,
  sol: String.raw`There are $8^d$ equally likely outcomes. To get an outcome where exactly 2 dice land on 5, there are $\binom d2$ ways to choose which dice land on 5, and there are $7^{d-2}$ ways to make the other $d-2$ dice land on a number that isn't 5. Thus, probability of exactly 2 of my dice landing on a 5 is $$\frac{\binom d2 7^{d-2}}{8^d}.$$` });
Q("probspaces", "Quiz 7 (1pm) 2(e)", { ctx: CTX_PS,
  stem: String.raw`Suppose I roll 1 unfair 9-sided dice whose sides are numbered 1 through 9. It has a $\frac3{19}$ chance of landing on a 2, and all the other sides are equally likely. What is the probability that my die lands on a prime number?`,
  hint: H_UNFAIR,
  sol: String.raw`There is a $\frac3{19}$ probability of landing on a 2, so there is a $1 - \frac3{19} = \frac{16}{19}$ probability of not landing on a 2. Since each of the 8 other outcomes ($\{1,3,4,5,6,7,8,9\}$) is equally likely, each has probability $\frac18\cdot\frac{16}{19} = \frac2{19}$.

The probability that my dice lands on a prime number is the probability that it lands on a 2, 3, 5, or 7, which is $\frac3{19} + \frac2{19} + \frac2{19} + \frac2{19} = \frac9{19}$.` });
