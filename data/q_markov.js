// Markov Chains (Notes 26, 27). Sources: Fa26 mock final, past finals.
const H_HIT = String.raw`Hitting time: $\beta(\text{target}) = 0$ and $\beta(i) = 1 + \sum_j P(i,j)\,\beta(j)$. Write one equation per state, then substitute the chain-like ones away.`;
const H_ALPHA = String.raw`"Reach $X$ before $Y$": $\alpha(X) = 1$, $\alpha(Y) = 0$, $\alpha(i) = \sum_j P(i,j)\,\alpha(j)$. No $+1$ here, you are tracking a probability, not time.`;
const MOCK_MC1 = String.raw`There is an unexpected pepper shortage at La Val's Pizza! Five friends (Andy, Gavin, Evelyn, Jay, and Malia) must share a single pepper shaker. At time 0, the shaker is in Evelyn's hands, and its location is thereafter recorded at discrete one-minute intervals. During each minute, the current holder passes it to one of the other four friends, according to fixed transition probabilities. The shaker's movement is modeled as a Markov chain with state space
$$S = \{\text{Andy}, \text{Gavin}, \text{Evelyn}, \text{Jay}, \text{Malia}\}.$$
The transitions are depicted below, where each person chooses uniformly over their outgoing arrows.

![Evelyn to Andy and Jay; Andy to Malia and Jay; Jay to Malia; Malia to Gavin; Gavin to Evelyn](img/mock_mc1.png)`;
const MOCK_MC2 = String.raw`Tom is exploring America using trains. He's attempting to make it from Chicago (CHI) to Miami (MIA). However, America's trains are incredibly unreliable. Whenever Tom boards a train, he does not know its destination. The probability of a train being bound for a station is uniformly distributed among the outgoing routes.

![CHI to SFO, NYC, DC each 1/3; SFO to CHI 1; NYC to CHI 1/2, DC 1/2; DC to SFO, NYC, MIA each 1/3; MIA self-loop 1](img/mock_mc2.png)`;

Q("markov", "Mock Final Fa26, Markov Chains I (a) = Sp25 Final Q21.2(a)", {
  ctx: "Retake slot MC I. Pass threshold: 2 of 2.",
  stem: MOCK_MC1 + String.raw`

**(a)** Compute the expected *hitting time* of Andy, i.e. the expected number of minutes until the shaker first reaches Andy.`,
  hint: H_HIT + String.raw` Start from Evelyn. Notice that Jay, Malia, Gavin each have a single outgoing arrow.`,
  sol: String.raw`**5.** Let each variable denote the expected time to reach Andy from the state with that first letter. The hitting time equations are
$$J = 1 + M,\quad M = 1 + G,\quad G = 1 + E,\quad E = 1 + \tfrac12 J + \tfrac12 A,\quad A = 0.$$
Eliminating $G$, $M$, and $A$ gives $J = 3 + E$ and $E = 1 + \frac12 J$. Substituting, $E = 1 + \frac12(3 + E)$, so $E = 5$.

Alternatively, from Evelyn the shaker reaches Andy in one step with probability $\frac12$; otherwise it takes 4 steps to return to Evelyn. The number of attempts is Geom($\frac12$) with mean 2: one success costing 1 step and, on average, one failure costing 4 steps, for $1 + 4 = 5$.` });
Q("markov", "Mock Final Fa26, Markov Chains I (b) = Sp25 Final Q21.2(b)", {
  ctx: "Retake slot MC I. Pass threshold: 2 of 2.",
  stem: MOCK_MC1 + String.raw`

**(b)** It's Jay's birthday today (May 16), and he is worried that Gavin will use all the pepper. Find the probability that the shaker reaches Jay before it next reaches Gavin.`,
  hint: H_ALPHA + String.raw` Malia only goes to Gavin, so what is Malia's value?`,
  sol: String.raw`$\mathbf{\tfrac34}$. Let each variable denote the probability of reaching Jay before Gavin from that state. Then
$$J = 1,\quad G = 0,\quad M = G,\quad E = \tfrac12 J + \tfrac12 A,\quad A = \tfrac12 M + \tfrac12 J.$$
So $M = 0$, $A = \frac12$, and $E = \frac12 + \frac12\cdot\frac12 = \frac34$.` });
Q("markov", "Mock Final Fa26, Markov Chains II (a) = Fa25 Final Q16.1", {
  ctx: "Retake slot MC II. Pass threshold: 1 of 1.",
  stem: MOCK_MC2 + String.raw`

**(a)** Tom is trying to avoid running into his uncle in New York City (NYC). What is the probability that Tom will make it to Miami from Chicago without visiting NYC?

Write out a system of equations that you could use to find the answer, but do not solve the equations.`,
  hint: H_ALPHA + String.raw` Read the out-arrows of each city carefully off the diagram (SFO has only one).`,
  sol: String.raw`Let $\alpha(x)$ be the probability of reaching MIA before ever visiting NYC, starting from $x$.

Boundary conditions: $\alpha(\text{MIA}) = 1$ and $\alpha(\text{NYC}) = 0$.

Recurrences:
$$\begin{aligned}\alpha(\text{SFO}) &= \alpha(\text{CHI})\\ \alpha(\text{DC}) &= \tfrac13\alpha(\text{MIA}) + \tfrac13\alpha(\text{NYC}) + \tfrac13\alpha(\text{SFO}) = \tfrac13 + \tfrac13\alpha(\text{CHI})\\ \alpha(\text{CHI}) &= \tfrac13\alpha(\text{SFO}) + \tfrac13\alpha(\text{DC}) + \tfrac13\alpha(\text{NYC}).\end{aligned}$$
(Not required.) Substituting, $\alpha(\text{CHI}) = \frac49\alpha(\text{CHI}) + \frac19$, so $\alpha(\text{CHI}) = \frac15$.` });
Q("markov", "Fa25 Final Q16.2", {
  stem: MOCK_MC2 + String.raw`

Tom needs this trip to be over before his finals week; however his uncle doesn't intend to make that easy. Every time Tom ends up in NYC, his uncle will force him to stay there for three days. In all other cities, Tom will spend one day there before moving on to his next destination. Assume train travel is instant and takes zero days.

What is the expected number of days Tom takes to arrive in Miami (starting from CHI and including the initial day spent there)? Write out a system of equations that you could use to find the answer, but do not solve the equations.`,
  hint: String.raw`Same first-step setup as hitting time, but the constant added at each state is the time spent there: $+3$ at NYC, $+1$ elsewhere.`,
  sol: String.raw`Let $\beta(x)$ be the expected number of days until first arrival in MIA, starting from $x$. Set $\beta(\text{MIA}) = 0$.

Recurrences (add the "time spent in the city after arriving"):
$$\begin{aligned}\beta(\text{CHI}) &= 1 + \tfrac13\beta(\text{SFO}) + \tfrac13\beta(\text{DC}) + \tfrac13\beta(\text{NYC})\\ \beta(\text{SFO}) &= 1 + \beta(\text{CHI})\\ \beta(\text{DC}) &= 1 + \tfrac13\beta(\text{MIA}) + \tfrac13\beta(\text{NYC}) = 1 + \tfrac13\beta(\text{NYC})\\ \beta(\text{NYC}) &= 3 + \tfrac12\beta(\text{CHI}) + \tfrac12\beta(\text{DC})\end{aligned}$$

*Site note: the official $\beta(\text{DC})$ line drops the DC $\to$ SFO arrow (probability $\frac13$) shown in the diagram. Following the diagram it should read $\beta(\text{DC}) = 1 + \frac13\beta(\text{MIA}) + \frac13\beta(\text{NYC}) + \frac13\beta(\text{SFO})$.*` });

Q("markov", "Sp25 Final Q21.1", {
  stem: String.raw`Consider the Markov Chain on the elements of $\{0, \dots, 29\} \pmod{30}$ where there are transitions with equal probability from state $i \pmod{30}$ to state $i + 3 \pmod{30}$ and state $i + 5 \pmod{30}$.

(a) Is the chain irreducible?

(b) What is the period of state $0 \pmod{30}$?

(c) True or false: the uniform distribution is invariant.`,
  hint: String.raw`(a) Can $+3$ and $+5$ steps reach every residue? (b) What does each step do to parity? (c) Count in-arrows per state and their weights.`,
  sol: String.raw`**(a)** Yes, since you can get to any other state mod 5 with the $i+5$ transition, and within mod 5, you can get to any other state using the $i+3$ transition since 3 and 5 are coprime.

**(b)** 2. Notice that with the transitions $i \to i+3$ and $i \to i+5$, we can only go between numbers of opposite parity (i.e. even to odd, and odd to even). This means that any cycle must be of an even length.

**(c)** True. Every vertex has two outgoing and two incoming arcs with the same transition probabilities.` });

Q("markov", "Su25 Final Q20", {
  stem: String.raw`Ky is stressed out by exams, and wants to use a Markov chain to improve their study habits. This chain has state space $\mathcal{X} = \{0,1,2,3\}$, which corresponds to what they are doing for one hour, where state 0 means "Locking In," state 1 means "Eating," state 2 means "Chilling," and state 3 means "Sleeping." The transition probabilities for this system are:
$$P = \begin{bmatrix} 1/2 & 1/4 & 1/4 & 0\\ 1/2 & 1/4 & 1/4 & 0\\ 1/2 & 0 & 1/4 & 1/4\\ 0 & 1/4 & 0 & 3/4\end{bmatrix}$$

1. True or false: this Markov chain is irreducible.
2. What is the period of this Markov chain?
3. Justify that the probability converges to a stationary distribution.
4. Let $\pi = [\pi(0)\ \pi(1)\ \pi(2)\ \pi(3)]$ be the stationary distribution. Give a set of equations that could be solved to find the stationary distribution.
5. If Ky is currently locking in, what is the expected number of hours before they sleep?`,
  hint: String.raw`Balance equations read down the **columns** of $P$: $\pi(j) = \sum_i \pi(i)P(i,j)$, plus $\sum \pi = 1$. For part 5, set $\beta(3) = 0$ and use rows of $P$.`,
  sol: String.raw`1. True.
2. 1 (there are self-loops).
3. The Fundamental Theorem of Markov Chains says that every irreducible Markov chain with period 1 converges to a unique stationary distribution.
4. $$\begin{aligned}\pi(0) &= \tfrac12\pi(0) + \tfrac12\pi(1) + \tfrac12\pi(2)\\ \pi(1) &= \tfrac14\pi(0) + \tfrac14\pi(1) + \tfrac14\pi(3)\\ \pi(2) &= \tfrac14\pi(0) + \tfrac14\pi(1) + \tfrac14\pi(2)\\ \pi(3) &= \tfrac14\pi(2) + \tfrac34\pi(3)\end{aligned}$$ You also need the fact that the probabilities sum to 1: $\pi(0) + \pi(1) + \pi(2) + \pi(3) = 1$.
5. **16.** For this we need the first-step equations for hitting time ($\beta(i)$ is the expected time of first visit to state 3 (sleeping) when starting from state $i$): $$\begin{aligned}\beta(0) &= 1 + \tfrac12\beta(0) + \tfrac14\beta(1) + \tfrac14\beta(2)\\ \beta(1) &= 1 + \tfrac12\beta(0) + \tfrac14\beta(1) + \tfrac14\beta(2)\\ \beta(2) &= 1 + \tfrac12\beta(0) + \tfrac14\beta(2) + \tfrac14\beta(3)\\ \beta(3) &= 0\end{aligned}$$ Solving these gives $\beta(0) = 16$, $\beta(1) = 16$, and $\beta(2) = 12$. "Locking in" is state 0, so the answer is $\beta(0) = 16$.` });

Q("markov", "Sp24 Final Q14", {
  stem: String.raw`Consider the following Markov chain with states $1, \dots, 5$.

![1 to 2 w.p. 1; 2 to 3 w.p. 1; 3 to 1 w.p. 1/2 and 3 to 4 w.p. 1/2; 4 to 5 w.p. 1; 5 to 2 w.p. 1](img/sp24_q14.png)

(a) Is this chain irreducible? Briefly explain your answer.

(b) Is this chain aperiodic? Briefly explain your answer.

(c) Let $\pi$ denote the invariant distribution of the chain. Given that $\pi(1) = \pi(5) = \frac17$, compute $\pi(2)$.

(d) For $i = 1, \dots, 5$, let $\beta(i)$ denote the expected number of steps to reach state 1 starting from state $i$. Given that $\beta(3) = 5$, compute $\beta(5)$.

(e) Suppose the transition from state 4 to state 5 is removed and replaced by a self-loop with probability 1 on state 4. What is now the expected number of steps to reach state 1 starting from state 5?`,
  hint: String.raw`(b) Find two cycle lengths through state 2 and take their gcd. (c) Which states flow into 2? (d) Follow the forced single arrows from 5. (e) What happens once you reach an absorbing state?`,
  sol: String.raw`**(a)** Yes: every state is reachable from every other state by a path of transitions. To check this, we can easily see (e.g.) that we can get to state 2 from every other state, and from every other state to state 2.

**(b)** Yes: the gcd of all path lengths from any state to any other state is 1. To see this, note that there are paths of length 3 and 4 from state 2 to itself. Now for any pair of states $i, j$, take a path from $i$ to $j$ via 2; say this path has length $\ell$. By inserting either the path of length 3 or the path of length 4 from 2 back to 2 into this path, we get paths of lengths $\ell + 3$ and $\ell + 4$ from $i$ to $j$. Hence the gcd of these path lengths is 1.

**(c)** $\frac27$. We note from the balance equations that $\pi(2) = \pi(1) + \pi(5) = \frac17 + \frac17 = \frac27$.

**(d)** 7. From the first-step equations, we have $\beta(5) = 1 + \beta(2)$ and $\beta(2) = 1 + \beta(3)$. Therefore, $\beta(5) = 2 + \beta(3) = 7$.

**(e)** Infinite. Note that state 4 is now an absorbing state, so any path that reaches it will never reach state 1. (Formally, we have that $\beta(4) = \infty$.) Starting from state 5, there is a non-zero probability that we reach state 4 (e.g., we get there in 3 steps with probability $\frac12$). Hence the expected time to reach state 1 must be infinite.` });

Q("markov", "Fa24 Final Q20.1", {
  stem: String.raw`Suppose we repeatedly roll a four sided die and wish to track whether our last roll or last two rolls were ones. This process can be modeled by a Markov Chain with three states:

- State 0, where the previous roll was not a one.
- State 1, where the previous roll was a one, but the previous two rolls were not ones.
- State 2, where the previous two rolls were both ones.

We wish to find the expected number of times we roll an even number before rolling two ones in a row. Write the first-step equations for this problem. (Do not solve the system of equations.)`,
  hint: String.raw`You are counting even rolls, not steps. So instead of $+1$ every step, add $1$ only on the branches where the roll is 2 or 4. Split the next roll into its four outcomes.`,
  sol: String.raw`For reference, here is the Markov chain:

![S0 self-loop 3/4, S0 to S1 1/4; S1 to S2 1/4, S1 to S0 3/4; S2 self-loop 1/4, S2 to S0 3/4](img/fa24_q20.png)

Let $\beta(C)$ be the expected number of even numbers we see, given that we are currently at State $C$.
$$\begin{aligned}\beta(0) &= \tfrac14\beta(1) + \tfrac14(1 + \beta(0)) + \tfrac14\beta(0) + \tfrac14(1 + \beta(0))\\ \beta(1) &= \tfrac14\beta(2) + \tfrac14(1 + \beta(0)) + \tfrac14\beta(0) + \tfrac14(1 + \beta(0))\\ \beta(2) &= 0\end{aligned}$$
Solving (which was not asked for) will yield $\beta(0) = 10$. Note that it is fine to leave out the third equation, and just write in the 0 in the second equation. These equations follow the form
$$\begin{aligned}\beta(\text{current}) = {}&P[\text{roll a 1}]\,\beta(\text{current} + 1) + P[\text{roll a 2}](1 + \beta(0))\\ &+ P[\text{roll a 3}]\,\beta(0) + P[\text{roll a 4}](1 + \beta(0)),\end{aligned}$$
and we only add a $+1$ when we roll a 2 or 4.` });
Q("markov", "Fa24 Final Q20.2-3", {
  stem: String.raw`(Same chain as above: a four-sided die; State 0 = previous roll not a one; State 1 = previous roll a one but not the previous two; State 2 = previous two rolls both ones.)

![S0 self-loop 3/4, S0 to S1 1/4; S1 to S2 1/4, S1 to S0 3/4; S2 self-loop 1/4, S2 to S0 3/4](img/fa24_q20.png)

2. Is there a unique stationary distribution $\pi = [\pi(0)\ \pi(1)\ \pi(2)]$?
3. Either argue that there is no unique stationary distribution, or set up a system of equations for finding $\pi$.`,
  hint: String.raw`Irreducible finite chain $\Rightarrow$ unique stationary distribution. Balance: flow into each state equals its probability.`,
  sol: String.raw`**2.** Yes, because the chain is irreducible.

**3.** The balance equations are:
$$\begin{aligned}\pi(0) &= \tfrac34\pi(0) + \tfrac34\pi(1) + \tfrac34\pi(2)\\ \pi(1) &= \tfrac14\pi(0)\\ \pi(2) &= \tfrac14\pi(1) + \tfrac14\pi(2)\\ 1 &= \pi(0) + \pi(1) + \pi(2)\end{aligned}$$
Only 2 out of the first 3 equations are required. The solution to this system (not required for credit) is $\pi = [\frac34\ \ \frac3{16}\ \ \frac1{16}]$.` });

Q("markov", "Fa23 Final Q17.1(a)", {
  stem: String.raw`Consider the following Markov chain:

![0 to 1 w.p. p, 0 self-loop 1-p; 1 to 2 w.p. p, 1 to 0 w.p. 1-p; 2 self-loop p, 2 to 1 w.p. 1-p](img/fa23_q17.png)

Let $X_n$ be the random variable representing the current state of the Markov chain at step $n$. Let $p = \frac13$. Write, but do not solve, a system of linear equations to find the stationary distribution of this Markov chain.`,
  hint: String.raw`For each state, sum (probability of each state that points into it) $\times$ (arrow weight). Add normalization.`,
  sol: String.raw`The stationary distribution of the Markov chain must satisfy:
$$\begin{aligned}\pi(0) &= \tfrac23\pi(0) + \tfrac23\pi(1)\\ \pi(1) &= \tfrac13\pi(0) + \tfrac23\pi(2)\\ \pi(2) &= \tfrac13\pi(1) + \tfrac13\pi(2)\\ 1 &= \pi(0) + \pi(1) + \pi(2)\end{aligned}$$` });
