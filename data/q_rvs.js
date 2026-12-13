// RVs & Discrete Distributions (Notes 19, 21). Source: CS 70 Fa26 Quiz 9, topic 1.
const CTX_RV = "Pass threshold: 3 of 4 ((c)(i) and (c)(ii) count separately).";
const H_RVA = String.raw`What is the smallest possible count and the largest? Can every value in between actually happen?`;
const H_RVB = String.raw`List every equally likely outcome of the tiny experiment, compute the RV on each, and group.`;
const H_RVC = String.raw`"Repeat until the first success, counting the success" is Geometric($p$). "Count successes in $n$ fixed independent trials" is Binomial($n, p$). Find $p$ for ONE trial first, and check whether "success" here means the good outcome or the bad one.`;
const tbl = (xs, ps) => "\n\n| $x$ | " + xs.join(" | ") + " |\n|" + "---|".repeat(xs.length + 1) + "\n| $P[X=x]$ | " + ps.join(" | ") + " |\n\nFor all other values of $x$, $P[X = x] = 0$.";

// ---- 9am ----
Q("rvs", "Quiz 9 (9am) 1(a)", { ctx: CTX_RV,
  stem: String.raw`Sunny goes to the Crossroads dining hall for 5 days in a row. Each day, independently, the dining hall serves chocolate ice cream with probability $1/3$. Let $C$ be the number of days on which the dining hall serves chocolate ice cream. How many values of $k$ are there such that $P[C = k]$ is nonzero?`,
  hint: H_RVA,
  sol: String.raw`The dining hall can serve chocolate ice cream on anywhere from 0 to 5 of the 5 days, and each of these counts has nonzero probability. So $C$ can take values $\{0, 1, \dots, 5\}$, and there are **6** possible values of $C$.` });
Q("rvs", "Quiz 9 (9am) 1(b)", { ctx: CTX_RV,
  stem: String.raw`During a CS 70 discussion, Andy assigns a student to a group by rolling a fair eight-sided die numbered $1, 2, \dots, 8$. Let $X$ be the group number, defined as the remainder when the roll is divided by 3. What is the distribution of $X$? Specify its possible values and their probabilities.`,
  hint: H_RVB,
  sol: String.raw`The remainders 0, 1, 2 occur for rolls $\{3, 6\}$, $\{1, 4, 7\}$, and $\{2, 5, 8\}$, respectively. Each of the eight faces is equally likely. Thus the distribution is` + tbl(["0","1","2"], ["$\\frac14$","$\\frac38$","$\\frac38$"]) });
Q("rvs", "Quiz 9 (9am) 1(c)", { ctx: CTX_RV,
  stem: String.raw`Sam plays a game in which he rolls a fair 8-sided die numbered 1 through 8. He considers himself lucky if the result is either 1 or 2. He independently rolls the die until he gets lucky for the first time. Let $X$ be the total number of rolls, including the lucky roll.

(i) $X$ follows a famous distribution. Provide its name and parameter(s).

(ii) Find $P[X = 4]$.`,
  hint: H_RVC,
  sol: String.raw`Two of the eight equally likely outcomes are lucky, so the probability of a lucky roll is $2/8 = 1/4$. Since $X$ counts independent rolls up to and including the first lucky roll, $$X \sim \text{Geometric}(1/4).$$ Therefore, $$P[X = 4] = \left(\frac34\right)^3\left(\frac14\right).$$` });

// ---- 10am ----
Q("rvs", "Quiz 9 (10am) 1(a)", { ctx: CTX_RV,
  stem: String.raw`Sunny goes to the Foothill dining hall for 7 days in a row. Each day, independently, the dining hall serves tiramisu with probability $1/4$. Let $T$ be the number of days on which the dining hall serves tiramisu. How many values of $k$ are there such that $P[T = k]$ is nonzero?`,
  hint: H_RVA,
  sol: String.raw`The dining hall can serve tiramisu on anywhere from 0 to 7 of the 7 days, and each of these counts has nonzero probability. So $T$ can take values $\{0, 1, \dots, 7\}$, and there are **8** possible values of $T$.` });
Q("rvs", "Quiz 9 (10am) 1(b)", { ctx: CTX_RV,
  stem: String.raw`Jia Jun rolls a fair six-sided die numbered 1 through 6. Let $R$ be the number rolled, and define $X = \max\{R, 4\}$. What is the distribution of $X$? Specify its possible values and their probabilities.`,
  hint: H_RVB,
  sol: String.raw`$X = 4$ for rolls 1, 2, 3, 4; $X = 5$ only for roll 5; and $X = 6$ only for roll 6. Each roll has probability $1/6$. Thus the distribution is` + tbl(["4","5","6"], ["$\\frac23$","$\\frac16$","$\\frac16$"]) });
Q("rvs", "Quiz 9 (10am) 1(c)", { ctx: CTX_RV,
  stem: String.raw`Joseph designs a simple game in which a player begins at position 0 on a number line. During each round, the player flips two independent fair coins. The player moves one step to the right if both coins show the same face and one step to the left otherwise. Joseph resets the player to position 0 before every round and repeats the experiment independently until the player moves right. Let $X$ be the total number of rounds, including the first round where the player moves right.

(i) $X$ follows a famous distribution. Provide its name and parameter(s).

(ii) Find $P[X = 4]$.`,
  hint: H_RVC,
  sol: String.raw`The equally likely coin outcomes are HH, HT, TH, and TT. Two result in a rightward move, so the probability of a rightward move is $2/4 = 1/2$. Since $X$ counts rounds up to and including the first rightward move, $$X \sim \text{Geometric}(1/2).$$ Therefore, $$P[X = 4] = \left(\frac12\right)^3\left(\frac12\right) = \frac1{16}.$$` });

// ---- 12pm ----
Q("rvs", "Quiz 9 (12pm) 1(a)", { ctx: CTX_RV,
  stem: String.raw`Jia Jun draws 10 cards uniformly at random, without replacement, from a standard 52-card deck. Let $S$ be the number of spades he draws. How many values of $k$ are there such that $P[S = k]$ is nonzero?`,
  hint: H_RVA + String.raw` Without replacement: are there enough spades (13) and enough non-spades (39) for the extremes?`,
  sol: String.raw`Jia Jun can draw anywhere from 0 to 10 spades. Since the deck has 13 spades and 39 non-spades, it is possible for all 10 cards to be spades, and also possible for none of them to be spades. So $S$ can take values $\{0, 1, \dots, 10\}$, and there are **11** possible values of $S$.` });
Q("rvs", "Quiz 9 (12pm) 1(b)", { ctx: CTX_RV,
  stem: String.raw`Sam rolls a fair six-sided die numbered 1 through 6. Let $X$ be the remainder when the number rolled is divided by 3. What is the distribution of $X$? Specify its possible values and their probabilities.`,
  hint: H_RVB,
  sol: String.raw`The possible remainders are 0, 1, 2. They occur for rolls $\{3, 6\}$, $\{1, 4\}$, and $\{2, 5\}$, respectively. Each group has two of the six equally likely faces, so the distribution is` + tbl(["0","1","2"], ["$\\frac13$","$\\frac13$","$\\frac13$"]) });
Q("rvs", "Quiz 9 (12pm) 1(c)", { ctx: CTX_RV,
  stem: String.raw`Ethelyn experiments with a recipe by independently choosing one of 4 sauces and one of 3 toppings, with all choices equally likely. She considers a dish successful if she chooses the mushroom topping, and chooses either the spicy sauce or the garlic sauce. Ethelyn prepares 15 dishes, making independent choices for each dish. Let $X$ be the number of dishes she considers **unsuccessful**.

(i) $X$ is a famous distribution. Provide its name and parameter(s).

(ii) Find $P[X = 12]$.`,
  hint: H_RVC,
  sol: String.raw`There are $4 \cdot 3 = 12$ equally likely sauce-and-topping combinations. Two are successful, so the probability that a dish is unsuccessful is $1 - 2/12 = 5/6$. Since $X$ counts unsuccessful dishes among 15 independent preparations, $$X \sim \text{Binomial}(15, 5/6).$$ Therefore, $$P[X = 12] = \binom{15}{12}\left(\frac56\right)^{12}\left(\frac16\right)^3.$$` });

// ---- 2pm ----
Q("rvs", "Quiz 9 (2pm) 1(a)", { ctx: CTX_RV,
  stem: String.raw`Andy is carrying a carton of 8 eggs, but suddenly drops the whole carton. Assume each egg independently cracks with probability $1/7$. Let $E$ be the number of eggs that crack. How many values of $k$ are there such that $P[E = k]$ is nonzero?`,
  hint: H_RVA,
  sol: String.raw`Anywhere from 0 to 8 of the 8 eggs can crack, and each of these counts has nonzero probability. So $E$ can take values $\{0, 1, \dots, 8\}$, and there are **9** possible values of $E$.` });
Q("rvs", "Quiz 9 (2pm) 1(b)", { ctx: CTX_RV,
  stem: String.raw`A bag contains two cards, numbered 1 and 2. Audrey draws one card uniformly at random, replaces it, and independently draws again in the same way. Let $X$ be the product of the two numbers drawn. What is the distribution of $X$? Specify its possible values and their probabilities.`,
  hint: H_RVB,
  sol: String.raw`The four equally likely ordered pairs are $(1,1), (1,2), (2,1), (2,2)$. Their products are 1, 2, 2, 4, respectively. Thus the distribution is` + tbl(["1","2","4"], ["$\\frac14$","$\\frac12$","$\\frac14$"]) });
Q("rvs", "Quiz 9 (2pm) 1(c)", { ctx: CTX_RV,
  stem: String.raw`Cadence has a collection of 12 books: 5 mysteries, 4 fantasy novels, and 3 science fiction novels. Each evening, she randomly selects one book from her collection, reads a chapter, and returns it to the shelf. She repeats this process independently each evening until she selects a fantasy novel. Let $X$ be the total number of evenings, including the first evening she selects a fantasy novel.

(i) $X$ follows a famous distribution. Provide its name and parameter(s).

(ii) Find $P[X = 5]$.`,
  hint: H_RVC,
  sol: String.raw`There are 4 fantasy novels among 12 books, so the probability of selecting a fantasy novel is $4/12 = 1/3$. Since the book is returned each evening, the selections are independent with the same success probability. Since $X$ includes the first fantasy selection, $$X \sim \text{Geometric}(1/3).$$ Therefore, $$P[X = 5] = \left(\frac23\right)^4\left(\frac13\right).$$` });

// ---- 3pm ----
Q("rvs", "Quiz 9 (3pm) 1(a)", { ctx: CTX_RV,
  stem: String.raw`Sam orders 7 pizzas for CS70 staff. Each pizza independently has pineapple with probability $1/5$. Let $Z$ be the number of pizzas with pineapple. How many values of $k$ are there such that $P[Z = k]$ is nonzero?`,
  hint: H_RVA,
  sol: String.raw`Anywhere from 0 to 7 of the 7 pizzas can have pineapple, and each of these counts has nonzero probability. So $Z$ can take values $\{0, 1, \dots, 7\}$, and there are **8** possible values of $Z$.` });
Q("rvs", "Quiz 9 (3pm) 1(b)", { ctx: CTX_RV,
  stem: String.raw`A spinner has three equal sectors labeled 1, 2, and 3. JQ spins it twice, independently. Let $A$ and $B$ be the two results, and define $X = \max\{A, B\}$. What is the distribution of $X$? Specify its possible values and their probabilities.`,
  hint: H_RVB,
  sol: String.raw`The nine ordered pairs are equally likely. The maximum is 1 only for $(1,1)$; it is 2 for $(1,2), (2,1), (2,2)$; and it is 3 for the remaining five pairs. Thus the distribution is` + tbl(["1","2","3"], ["$\\frac19$","$\\frac13$","$\\frac59$"]) });
Q("rvs", "Quiz 9 (3pm) 1(c)", { ctx: CTX_RV,
  stem: String.raw`Erica has a playlist containing 5 pop songs, 3 jazz songs, and 2 classical songs. She uses an app that randomly selects a song from the playlist, with each song equally likely to be selected. After each song finishes, the app independently makes another selection from the entire playlist. Let $X$ be the number of classical songs played during the first 8 selections.

(i) $X$ follows a famous distribution. Provide its name and parameter(s).

(ii) Find $P[X = 3]$.`,
  hint: H_RVC,
  sol: String.raw`There are 10 songs in the playlist, 2 of which are classical. Thus, each independent selection has probability $2/10 = 1/5$ of being classical. Since $X$ counts classical selections in 8 independent trials, $$X \sim \text{Binomial}(8, 1/5).$$ Therefore, $$P[X = 3] = \binom83\left(\frac15\right)^3\left(\frac45\right)^5.$$` });
