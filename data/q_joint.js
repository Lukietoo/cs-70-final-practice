// Joint Distributions & Independence of RVs (Notes 19, 20). Source: CS 70 Fa26 Quiz 9, topic 3.
const CTX_JT = "Pass threshold: 3 of 4 ((b)(i)-(iii) count separately).";
const H_JTA = String.raw`Sums of independent RVs: Binomial($n_1,p$) + Binomial($n_2,p$) = Binomial($n_1+n_2, p$) only when $p$ matches. Poisson($\lambda_1$) + Poisson($\lambda_2$) = Poisson($\lambda_1+\lambda_2$).`;
const H_JTB = String.raw`(i) Entries sum to 1. (ii) Marginal = sum of a row or column. (iii) Independent iff $P[X=x, Y=y] = P[X=x]P[Y=y]$ for EVERY pair; one failing cell proves dependence.`;
const jt = (a, b, c, d) => String.raw`

| | $Y=0$ | $Y=1$ |
|---|---|---|
| $X=0$ | $${a}$ | $${b}$ |
| $X=1$ | $${c}$ | $${d}$ |`;

Q("joint", "Quiz 9 (9am) 3(a)", { ctx: CTX_JT,
  stem: String.raw`Let $X \sim \text{Binomial}(60, \frac67)$ and $Y \sim \text{Binomial}(70, \frac67)$, where $X$ and $Y$ are independent. Let $Z = X + Y$.

What famous distribution does $Z$ follow? Provide its name and parameter(s). Or if it does not follow a famous distribution, explain why.`,
  hint: H_JTA,
  sol: String.raw`Since $Z$ is a sum of independent Binomial random variables with the same probability of success, $Z$ is also Binomial with the same $\frac67$ probability of success and the combined number of trials from both $X$ and $Y$. So $Z \sim \text{Binomial}(130, \frac67)$.` });
Q("joint", "Quiz 9 (9am) 3(b)", { ctx: CTX_JT,
  stem: String.raw`Below is a joint distribution table that is missing one entry.` + jt("a", "1/5", "3/10", "1/5") + String.raw`

(i) What must $a$ equal to ensure a valid joint distribution?

(ii) What is $P[Y = 1]$?

(iii) True or False: $X$ and $Y$ are independent. Justify your answer using the definition of independent random variables.`,
  hint: H_JTB,
  sol: String.raw`(i) The probabilities must add up to 1, so $a = 1 - \frac15 - \frac3{10} - \frac15 = \frac3{10}$.

(ii) We can add the two entries for $Y = 1$ without using $a$: $P[Y=1] = \frac15 + \frac15 = \frac25$.

(iii) **True.** We have $P[X=1] = \frac3{10} + \frac15 = \frac12$ and $P[Y=1] = \frac15 + \frac15 = \frac25$. Then
$$P[X=1]\,P[Y=1] = \frac12\cdot\frac25 = \frac15 = P[X=1, Y=1].$$
So the events $X=1$ and $Y=1$ are independent. As shown in HW 9 Q4(a)-(b), taking the complement of either independent event still gives independent events. Because $X$ and $Y$ can only be 0 or 1, taking complements covers the other three pairs of values. Therefore, $X$ and $Y$ are independent.` });

Q("joint", "Quiz 9 (10am) 3(a)", { ctx: CTX_JT,
  stem: String.raw`Let $X \sim \text{Poisson}(36)$ and $Y \sim \text{Poisson}(2)$, where $X$ and $Y$ are independent. Let $Z = X + Y$.

What famous distribution does $Z$ follow? Provide its name and parameter(s). Or if it does not follow a famous distribution, explain why.`,
  hint: H_JTA,
  sol: String.raw`Since $Z$ is a sum of independent Poisson random variables, $Z$ is also Poisson with $\lambda$ being the sum of $X$ and $Y$'s parameters. So $Z \sim \text{Poisson}(38)$.` });
Q("joint", "Quiz 9 (10am) 3(b)", { ctx: CTX_JT,
  stem: String.raw`Below is a joint distribution table that is missing one entry.` + jt("a", "1/5", "3/10", "2/5") + String.raw`

(i) What must $a$ equal to ensure a valid joint distribution?

(ii) What is $P[X = 1]$?

(iii) True or False: $X$ and $Y$ are independent. Justify your answer using the definition of independent random variables.`,
  hint: H_JTB,
  sol: String.raw`(i) $a = 1 - \frac15 - \frac3{10} - \frac25 = \frac1{10}$.

(ii) We can add the two entries for $X = 1$ without using $a$: $P[X=1] = \frac3{10} + \frac25 = \frac7{10}$.

(iii) **False.** We have $P[X=1] = \frac7{10}$ and $P[Y=1] = \frac15 + \frac25 = \frac35$. However,
$$P[X=1]\,P[Y=1] = \frac7{10}\cdot\frac35 = \frac{21}{50} \ne \frac25 = P[X=1, Y=1].$$
Since this pair does not satisfy the definition of independence, $X$ and $Y$ are not independent.` });

Q("joint", "Quiz 9 (2pm) 3(a)", { ctx: CTX_JT,
  stem: String.raw`Let $X \sim \text{Binomial}(7, \frac29)$ and $Y \sim \text{Binomial}(3, \frac29)$, where $X$ and $Y$ are independent. Let $Z = X + Y$.

What famous distribution does $Z$ follow? Provide its name and parameter(s). Or if it does not follow a famous distribution, explain why.`,
  hint: H_JTA,
  sol: String.raw`Since $Z$ is a sum of independent Binomial random variables with the same probability of success, $Z$ is also Binomial with the same $\frac29$ probability of success and the combined number of trials. So $Z \sim \text{Binomial}(10, \frac29)$.` });
Q("joint", "Quiz 9 (2pm) 3(b)", { ctx: CTX_JT,
  stem: String.raw`Below is a joint distribution table that is missing one entry.` + jt("a", "1/20", "2/5", "3/10") + String.raw`

(i) What must $a$ equal to ensure a valid joint distribution?

(ii) What is $P[Y = 1]$?

(iii) True or False: $X$ and $Y$ are independent. Justify your answer using the definition of independent random variables.`,
  hint: H_JTB,
  sol: String.raw`(i) $a = 1 - \frac1{20} - \frac25 - \frac3{10} = \frac14$.

(ii) $P[Y=1] = \frac1{20} + \frac3{10} = \frac7{20}$.

(iii) **False.** $P[X=1] = \frac25 + \frac3{10} = \frac7{10}$ and $P[Y=1] = \frac7{20}$. However,
$$P[X=1]\,P[Y=1] = \frac7{10}\cdot\frac7{20} = \frac{49}{200} \ne \frac3{10} = P[X=1, Y=1].$$
Since this pair does not satisfy the definition of independence, $X$ and $Y$ are not independent.` });
