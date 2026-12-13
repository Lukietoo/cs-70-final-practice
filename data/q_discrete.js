// Discrete topics. Sources: CS 70 Fa26 Quizzes 0-6, Fa26 mock final, past finals.

// ================= Countability (Quiz 6 topic 1; mock final) =================
const CTX_CNT = "Determine whether the set is Finite, Countably Infinite, or Uncountably Infinite. Pass threshold: 4 of 5.";
const H_CNT = String.raw`Finite if you could list everything (bounded size, finite alphabet). Countable if each element is described by finitely many items from a countable set ($\mathbb{N}, \mathbb{Z}, \mathbb{Q}$, finite strings). Uncountable if it contains a copy of $\mathbb{R}$ or of infinite 0/1 sequences.`;
const cnt = (src, stem, sol) => Q("countability", src, { ctx: CTX_CNT, stem, hint: H_CNT, sol });

cnt("Quiz 6 (9am) 1(a) = Mock Final", String.raw`The set of complex numbers $\mathbb{C}$.`,
  String.raw`**Uncountably Infinite.** We can write any complex number as $a + bi$, where $a, b \in \mathbb{R}$. Then $a + bi \mapsto (a, b)$ is a bijection from $\mathbb{C}$ to $\mathbb{R}^2$. Since $\mathbb{R}$ is uncountably infinite, so is $\mathbb{R}^2$. Therefore, the set is uncountably infinite.`);
cnt("Quiz 6 (9am) 1(b) = Mock Final", String.raw`The set of acyclic graphs that have at most 200 vertices.`,
  String.raw`**Finite.** As the number of vertices in the graph is finite and limited to 200, it is possible to list out all possible graphs.`);
cnt("Quiz 6 (9am) 1(c) = Mock Final", String.raw`The set of all polynomials of degree 3, where each coefficient is a rational number.`,
  String.raw`**Countably Infinite.** Each polynomial is uniquely determined by 4 rational coefficients. Since the rational numbers are countably infinite, there are countably infinitely many ways to choose these coefficients.`);
cnt("Quiz 6 (9am) 1(d) = Mock Final", String.raw`The set of all functions mapping the natural numbers to the real numbers.`,
  String.raw`**Uncountably Infinite.** For every real number, we can construct a distinct constant function mapping every natural number to that real number. Since the real numbers are uncountably infinite, the set of such functions is uncountably infinite.`);
cnt("Quiz 6 (9am) 1(e) = Mock Final", String.raw`The set of all integers $n$ such that $n \equiv 2 \pmod 9$, $n \equiv 3 \pmod 5$, and $n \equiv 11 \pmod{17}$.`,
  String.raw`**Countably Infinite.** Using CRT, we can find a unique solution, call it $s$, that satisfies these constraints between 0 and $(9\cdot5\cdot17) - 1$. Every other solution can be written as $s + (9\cdot5\cdot17)k$ for some $k \in \mathbb{Z}$. A bijection can be constructed between this set and the integers, mapping $s + (9\cdot5\cdot17)k$ to $k$.`);
cnt("Quiz 6 (10am) 1(a)", String.raw`The set of all planar graphs that have at most 200 vertices.`,
  String.raw`**Finite.** As the number of vertices in the graph is finite and limited to 200, it is possible to list out all possible graphs on at most 200 vertices. Since the planar graphs with at most 200 vertices is a subset of this, that set is also finite.`);
cnt("Quiz 6 (10am) 1(b)", String.raw`The set of polynomials of degree exactly 2 with real coefficients that pass through the points $(0, 1)$ and $(4, 5)$.`,
  String.raw`**Uncountably Infinite.** Let $p(x) = ax^2 + bx + c$ with $a \ne 0$. Then $p(0) = 1$ gives $c = 1$, and $p(4) = 5$ gives $16a + 4b + 1 = 5$, so $b = 1 - 4a$. Thus the set is $\{ax^2 + (1 - 4a)x + 1 : a \in \mathbb{R}, a \ne 0\}$, which is in bijection with the uncountable set $\mathbb{R} \setminus \{0\}$.`);
cnt("Quiz 6 (10am) 1(c)", String.raw`The set of rational numbers between and including 0 and 1.`,
  String.raw`**Countably Infinite.** This set is a subset of the countable set $\mathbb{Q}$ (the set of rational numbers), so it is countable. Additionally, it is also infinite because it contains the infinitely many distinct numbers $\frac11, \frac12, \frac13, \dots$ (reciprocals of the positive natural numbers). Therefore, the set is countably infinite.`);
cnt("Quiz 6 (10am) 1(d)", String.raw`The set of all integers $n$ such that $n \equiv 3 \pmod 5$, $n \equiv 4 \pmod{11}$, and $n \equiv 5 \pmod{68}$.`,
  String.raw`**Countably Infinite.** Using CRT, we can find a unique solution, call it $s$, that satisfies these constraints between 0 and $(5\cdot11\cdot68) - 1$. Every other solution can be written as $s + (5\cdot11\cdot68)k$ for some $k \in \mathbb{Z}$. A bijection can be constructed between this set and the integers, mapping $s + (5\cdot11\cdot68)k$ to $k$.`);
cnt("Quiz 6 (10am) 1(e)", String.raw`The set of all functions mapping the natural numbers $\mathbb{N}$ to $\{0, 1\}$.`,
  String.raw`**Uncountably Infinite.** Consider some function that satisfies this constraint. Any natural number that outputs 1 can be interpreted as being included in the subset, and any natural number that outputs 0 would be excluded. With this view, this set forms a bijection with the set of all subsets of $\mathbb{N}$, which is uncountably infinite.`);

// ================= Computability (Quiz 6 topic 2; mock final) =================
const CTX_CMP = "Pass threshold: 1 of 1.";
const H_CMP = String.raw`Reduce FROM the Halting Problem: assume a decider exists, then write TestHalt(P, x) that builds a program Q which runs P(x) first and only afterwards does the property in question. Q has the property iff P(x) halts. Check both cases (halts / loops).`;

Q("computability", "Mock Final Fa26, Computability (a)", { ctx: CTX_CMP,
  stem: String.raw`Prove that the problem of determining whether a program ever outputs the string CS70 on some input is uncomputable.`,
  hint: H_CMP + " Suppress P's own output so it can't print CS70 by accident.",
  sol: String.raw`Suppose there exists an algorithm OutputsCS70 that determines whether a program ever outputs the string CS70 on any input.

We construct an algorithm TestHalt for the Halting Problem. Given a program $P$ and input $x$, TestHalt constructs a program $Q$ that, on any input $y$, runs $P(x)$ and then outputs CS70 if $P(x)$ halts. Then TestHalt runs OutputsCS70 on $Q$.
` + "```python\ndef TestHalt(P, x):\n    def Q(y):\n        P(x)  # with all output suppressed\n        print(\"CS70\")\n    return OutputsCS70(Q)\n```" + String.raw`
If $P(x)$ halts, then $Q$ eventually outputs CS70. Therefore, OutputsCS70 on $Q$ returns true. If $P(x)$ does not halt, then $Q$ remains stuck running $P(x)$ and never outputs CS70. Therefore, OutputsCS70 on $Q$ returns false.
$$\text{OutputsCS70}(Q) = \text{true} \iff P(x) \text{ halts}.$$
Thus, TestHalt would solve the Halting Problem using OutputsCS70. Since the Halting Problem is uncomputable, such an algorithm OutputsCS70 cannot exist. Therefore, determining whether a program ever outputs CS70 on any input is uncomputable.` });
Q("computability", "Quiz 6 (9am) 2(a)", { ctx: CTX_CMP,
  stem: String.raw`Prove that the problem of determining whether a program halts on the input "banana" is uncomputable.`,
  hint: H_CMP,
  sol: String.raw`We'll prove that this problem is uncomputable by reducing to the Halting Problem. Assume for the sake of contradiction that the problem of determining whether a program halts on the input "banana" is computable. That is, assume there exists a program HaltsOnBanana that when given a program $P$, returns True if $P$ halts on the input "banana" and False otherwise.

Then we can use HaltsOnBanana as a subroutine in the following algorithm TestHalt that solves the Halting Problem:
` + "```python\ndef TestHalt(P, x):\n    def Q(y):\n        P(x)\n    return HaltsOnBanana(Q)\n```" + String.raw`
If program $P$ on input $x$ halts, then program $Q$ on input "banana" will run $P(x)$ and halt, so HaltsOnBanana (and thus TestHalt) will return True. Otherwise, if program $P$ on input $x$ loops, then program $Q$ on input "banana" will run $P(x)$ and loop, so HaltsOnBanana (and thus TestHalt) will return False.

By assuming that the problem of determining whether a program halts on the input "banana" is computable, we were able to solve the Halting Problem. Since the Halting Problem is uncomputable, the problem of determining whether a program halts on the input "banana" is also uncomputable.` });
Q("computability", "Quiz 6 (10am) 2(a)", { ctx: CTX_CMP,
  stem: String.raw`Prove that the problem of determining whether a program does **not** print "GO BEARS" is uncomputable.`,
  hint: H_CMP + " The property is a negation, so TestHalt returns the negated answer.",
  sol: String.raw`We'll prove that this problem is uncomputable by reducing to the Halting Problem. Assume for the sake of contradiction that there exists a program DoesNotPrintGoBears that when given a program $P$, returns True if $P$ does not print "GO BEARS" and False otherwise. Then:
` + "```python\ndef TestHalt(P, x):\n    def Q(y):\n        P(x)  # with all output suppressed\n        print(\"GO BEARS\")\n    return not DoesNotPrintGoBears(Q)\n```" + String.raw`
If program $P$ on input $x$ halts, then program $Q$ will run $P(x)$ and then print "GO BEARS", so DoesNotPrintGoBears will return False (and thus TestHalt will return True). Otherwise, if program $P$ on input $x$ loops, then program $Q$ will run $P(x)$ and loop without ever printing "GO BEARS", so DoesNotPrintGoBears will return True (and thus TestHalt will return False).

By assuming the problem is computable, we were able to solve the Halting Problem. Since the Halting Problem is uncomputable, the problem of determining whether a program does not print "GO BEARS" is also uncomputable.` });
Q("computability", "Quiz 6 (11am) 2(a)", { ctx: CTX_CMP,
  stem: String.raw`Prove that the problem of determining whether a program returns a prime number on the input 0 is uncomputable.`,
  hint: H_CMP,
  sol: String.raw`Suppose for contradiction that a program ReturnsPrime exists that decides whether a program returns a prime number on the input 0. Then we can solve the Halting Problem:
` + "```python\ndef TestHalt(P, x):\n    def Q(y):\n        P(x)\n        return 2\n    return ReturnsPrime(Q)\n```" + String.raw`
$Q(0)$ returns the prime 2 if $P(x)$ halts, and never returns otherwise. Since the Halting Problem is uncomputable, ReturnsPrime cannot exist.` });
Q("computability", "Quiz 6 (1pm) 2(a)", { ctx: CTX_CMP,
  stem: String.raw`Prove that the problem of determining whether a program returns the same output on the inputs CS and 70 is uncomputable.`,
  hint: H_CMP + " Make Q's behavior on one input fixed and its behavior on the other depend on P(x).",
  sol: String.raw`Suppose there exists an algorithm SameOnCSand70 that determines whether a program returns the same output on inputs CS and 70. We construct an algorithm TestHalt for the Halting Problem. Given a program $P$ and input $x$, TestHalt constructs a program $Q$ that behaves as follows:
$$Q(y) = \begin{cases} 0, & y = \text{CS},\\ \text{run } P(x) \text{ and return 0 if } P(x) \text{ halts}, & y = 70,\\ \text{loop forever}, & \text{otherwise.}\end{cases}$$
Then TestHalt runs SameOnCSand70 on $Q$.
` + "```python\ndef TestHalt(P, x):\n    def Q(y):\n        if y == \"CS\":\n            return 0\n        elif y == \"70\":\n            P(x)\n            return 0\n        else:\n            loop forever\n    return SameOnCSand70(Q)\n```" + String.raw`
If $P(x)$ halts, then both $Q(\text{CS})$ and $Q(70)$ return 0. Therefore, SameOnCSand70 on $Q$ returns true. If $P(x)$ does not halt, then $Q(\text{CS})$ returns 0, but $Q(70)$ never returns. Therefore, $Q$ does not return the same output on the two inputs, so SameOnCSand70 on $Q$ returns false.
$$\text{SameOnCSand70}(Q) = \text{true} \iff P(x) \text{ halts}.$$
Thus, TestHalt would solve the Halting Problem using SameOnCSand70. Since the Halting Problem is uncomputable, such an algorithm cannot exist.` });
Q("computability", "Quiz 6 (3pm) 2(a)", { ctx: CTX_CMP,
  stem: String.raw`Prove that the problem of determining whether a program crashes is uncomputable. For this question, a program can crash by running ThrowError().`,
  hint: H_CMP,
  sol: String.raw`Assume for the sake of contradiction that there exists a program Crashes that when given a program $P$, returns True if $P$ crashes and False otherwise. Then:
` + "```python\ndef TestHalt(P, x):\n    def Q(y):\n        P(x)\n        crash()\n    return Crashes(Q)\n```" + String.raw`
If program $P$ on input $x$ halts, then program $Q$ will run $P(x)$ and then crash, so Crashes (and thus TestHalt) will return True. Otherwise, if program $P$ on input $x$ loops, then program $Q$ will run $P(x)$ and loop without ever crashing, so Crashes (and thus TestHalt) will return False.

By assuming that the problem of determining whether a program crashes is computable, we were able to solve the Halting Problem. Since the Halting Problem is uncomputable, the problem of determining whether a program crashes is also uncomputable.` });

// ================= Stable Matching (mock final, past finals) =================
const CTX_SM = "Mock final: pass threshold 4 of 5.";
const SM_TABLE = String.raw`Consider the following preference lists for jobs $A, B, C$ and candidates $1, 2, 3$.

| Job | Preferences | | Candidate | Preferences |
|---|---|---|---|---|
| A | 1 > 3 > 2 | | 1 | B > C > A |
| B | 3 > 2 > 1 | | 2 | A > C > B |
| C | 1 > 2 > 3 | | 3 | B > A > C |`;
const H_ROGUE = String.raw`A rogue couple $(j, c)$: $j$ prefers $c$ to its partner AND $c$ prefers $j$ to its partner. Check each job against every candidate it ranks above its current match.`;

Q("stable", "Mock Final Fa26, Stable Matching (a)", { ctx: CTX_SM,
  stem: SM_TABLE + String.raw`

**(a)** Is the matching $(A, 3), (B, 1), (C, 2)$ stable? If not, then report a rogue couple.`,
  hint: H_ROGUE,
  sol: String.raw`**No.** $(B, 3)$ is a rogue couple.` });
Q("stable", "Mock Final Fa26, Stable Matching (b)", { ctx: CTX_SM,
  stem: SM_TABLE + String.raw`

**(b)** Write a stable matching between jobs and candidates. If the previous question's matching was stable, then list a different matching that is also stable.`,
  hint: String.raw`Run job-proposes propose-and-reject day by day.`,
  sol: String.raw`$(A, 2), (B, 3), (C, 1)$.` });
Q("stable", "Mock Final Fa26, Stable Matching (c)", { ctx: CTX_SM + " True or false.",
  stem: String.raw`Fix a matching $M$. If in $M$ some candidate $c$ is paired with the first job on $c$'s preference list, then $c$ cannot be in a rogue couple.`,
  hint: String.raw`A rogue couple needs BOTH members to prefer each other over their partners.`,
  sol: String.raw`**True.** If $c$ were in a rogue couple, then $c$ prefers some other job to the first job on $c$'s preference list, which is impossible.` });
Q("stable", "Mock Final Fa26, Stable Matching (d)", { ctx: CTX_SM + " True or false.",
  stem: String.raw`There exists $n \in \mathbb{N}$ such that for all stable matching instances with $n$ jobs and $n$ candidates, there is no stable matching in which every job gets its least favorite candidate.`,
  hint: String.raw`Try to build an instance for every $n$ where each job's last choice ranks that job first.`,
  sol: String.raw`**False.** Let $j_1, \dots, j_n$ be the jobs, and let $c_1, \dots, c_n$ be the candidates. For each $\alpha \in \{1, \dots, n\}$, let $j_\alpha$ rank $c_\alpha$ last, and let $c_\alpha$ rank $j_\alpha$ first. Then $\{(j_1, c_1), \dots, (j_n, c_n)\}$ is a stable matching.` });
Q("stable", "Mock Final Fa26, Stable Matching (e)", { ctx: CTX_SM,
  stem: String.raw`Consider jobs $A, B, C$ and candidates $1, 2, 3$ with preference tables below. Solve for jobs $x, y$ so that the resulting stable matching instance has exactly 3 stable matchings.

| Job | Preferences | | Candidate | Preferences |
|---|---|---|---|---|
| A | 1 > 2 > 3 | | 1 | C > B > A |
| B | 1 > 2 > 3 | | 2 | $x$ > C > $y$ |
| C | 3 > 2 > 1 | | 3 | A > C > B |`,
  hint: String.raw`$x, y$ must be the two jobs other than C, so there are only 2 options. Find the job-optimal and candidate-optimal matchings for each and look for one in between.`,
  sol: String.raw`The unique solution is $(x, y) = (B, A)$. The full candidate table is:

| Candidate | Preferences |
|---|---|
| 1 | C > B > A |
| 2 | B > C > A |
| 3 | A > C > B |` });

Q("stable", "Su25 Final Q6", { ctx: "True or false, with justification.",
  stem: String.raw`1. In a stable matching instance with $n \ge 2$, if every candidate lists the same job last in their preference list, then the propose-and-reject algorithm (with jobs proposing) cannot terminate in a single day.
2. If there is objective criteria for ranking candidates, so all jobs use the same ranking, then there is only one stable matching.
3. In a job optimal stable matching, it is impossible for every candidate to get their favorite job.
4. If Job $J$ lists candidate $C$ as their top choice, and candidate $C$ lists job $J$ as their favorite job, then $J$ and $C$ are matched in any stable matching.`,
  hint: String.raw`For "cannot/impossible" claims, look for a tiny counterexample where every job has a different favorite. For 2, induct: the top candidate and her favorite job must be paired.`,
  sol: String.raw`1. **False:** If every job has a different favorite candidate, then the algorithm terminates in one day regardless of candidate orderings.
2. **True.** This can be seen inductively. The base case (one job and one candidate) is trivial. For the induction step, let $C_1$ be the candidate at the top of all job lists, and let $J_1$ be that candidate's top-ranked job. If $J_1$ is not matched to $C_1$ in some matching, then they are a rogue pair (since $J_1$ prefers $C_1$ and $C_1$ prefers $J_1$). Therefore $C_1$ and $J_1$ are matched in any stable matching (this is just a specific instance of the general principle given in question 4 below). Now remove $J_1$ and $C_1$ from the problem, and we're left with an instance of size $n-1$ where every job has the same candidate ranking, so by the induction hypothesis there is only one stable matching for those remaining $n-1$ jobs/candidates.
3. **False:** If job $J_i$'s top candidate is $C_i$ (for all $i$), and candidate $C_i$'s favorite job is $J_i$, then the propose and reject algorithm (which finds the job-optimal stable matching) will match up every pair $(J_i, C_i)$ and every candidate is matched to their favorite job.
4. **True.** If $J$ and $C$ are not matched, then they are a rogue pair and the matching is not stable.` });
Q("stable", "Fa23 Final Q4", { ctx: "True or false, with justification.",
  stem: String.raw`1. If a job is paired to its favorite candidate (the candidate that is first in its preference list) in some stable pairing, it must be matched to its favorite candidate in every stable pairing.
2. Consider a job that is last on every candidate's preference list, then it must be rejected $n - 1$ times in the job-propose matching algorithm (for an $n$ job, $n$ candidate instance).
3. If a job proposes to its least preferred candidate in the job-proposes matching algorithm, then the algorithm finishes on that day.`,
  hint: String.raw`Small 2x2 instances settle 1 and 2. For 3: a job reaching its last choice means it was rejected by everyone else; what does that say about every candidate?`,
  sol: String.raw`1. **False.** Consider a two job, two candidate solution with different job and candidate optimal stable pairings.
2. **False.** Consider the two job, two candidate situation where each job has a separate favorite. The algorithm terminates without any rejections.
3. **True.** Every candidate has been proposed to, and must have a job on the string. Thus, the algorithm terminates.` });
Q("stable", "Fa24 Final Q4", {
  stem: String.raw`1. Consider the following preference lists for a stable matching instance:

| Job | Preferences | | Candidate | Preferences |
|---|---|---|---|---|
| A | 1 > 2 | | 1 | B > A |
| B | 2 > 1 | | 2 | A > B |

(a) Provide a job optimal stable pairing. (b) Provide a candidate optimal stable pairing.

2. Consider the following preference lists for a stable matching instance:

| Job | Preferences | | Candidate | Preferences |
|---|---|---|---|---|
| A | 1 > 2 > 3 > 4 | | 1 | B > A > C > D |
| B | 2 > 1 > 4 > 3 | | 2 | A > B > D > C |
| C | 3 > 4 > 1 > 2 | | 3 | D > C > A > B |
| D | 4 > 3 > 2 > 1 | | 4 | C > D > B > A |

(a) How many stable matchings are there for these preference lists? (b) Provide a stable matching that is neither candidate optimal nor job optimal.`,
  hint: String.raw`Notice the instance splits into two independent 2x2 blocks: {A, B} with {1, 2} and {C, D} with {3, 4}. Each block behaves like part 1.`,
  sol: String.raw`**1(a)** $(A, 1), (B, 2)$. The jobs can't do any better which makes it stable and optimal.

**1(b)** $(A, 2), (B, 1)$. The candidates can't do any better which makes it stable and optimal.

**2(a)** 4. There is no stable matching where jobs $\{A, B\}$ are paired with any of candidates $\{3, 4\}$, and similarly there is no stable matching where jobs $\{C, D\}$ are paired with any of candidates $\{1, 2\}$. That is, jobs $\{A, B\}$ must be paired with one of candidates $\{1, 2\}$, and jobs $\{C, D\}$ must be paired with one of candidates $\{3, 4\}$. As such, there are a total of $2 \times 2 = 4$ stable matchings.

**2(b)** $\{(A, 1), (B, 2), (C, 4), (D, 3)\}$ OR $\{(A, 2), (B, 1), (C, 3), (D, 4)\}$. We can combine the job optimal partners for A and B (i.e. 1 and 2 respectively) and the candidate optimal partners for 3 and 4 (i.e. D and C respectively) to create a stable matching that is neither job optimal nor candidate optimal. Alternatively, we can combine the job optimal partners for C and D (i.e. 3 and 4, respectively) and the candidate optimal partners for 1 and 2 (i.e. B and A, respectively).` });

// ================= Proofs (Quiz 0; Quiz 1 topic 2) =================
const H_DIRECT = String.raw`Unpack the definition (odd: $n = 2k+1$; $a \mid b$: $b = ka$), do algebra, and repack into the same definition.`;
Q("proofs", "Quiz 0 (10am) 1(a)", { ctx: "Prove with a direct proof.",
  stem: String.raw`For every natural number $n$, if $n$ is odd then $5n + 2$ is odd.`, hint: H_DIRECT,
  sol: String.raw`Let $n$ be a natural number. First, we assume $n$ is odd. By the definition of odd, $n = 2k + 1$ for some integer $k$. As such,
$$5n + 2 = 5(2k+1) + 2 = 10k + 7 = (10k + 6) + 1 = 2(5k + 3) + 1.$$
Since $k$ is an integer, $5k + 3$ is also an integer. And by the definition of odd, $5n + 2$ is odd.` });
Q("proofs", "Quiz 0 (10am) 1(b)", { ctx: "Prove with a direct proof.",
  stem: String.raw`For any $a, b, c \in \mathbb{Z}$, if $a \mid b$ and $a \mid c$, then $a \mid (a + b + c)$.`, hint: H_DIRECT,
  sol: String.raw`Let $a, b, c$ be any integers. First, we assume that $a \mid b$ and $a \mid c$. By the definition of divides, there exist integers $k_1, k_2$ such that $b = k_1 a$ and $c = k_2 a$. Then,
$$a + b + c = a + k_1 a + k_2 a = (1 + k_1 + k_2)a.$$
Both $k_1$ and $k_2$ are integers, so $1 + k_1 + k_2$ is also an integer. And by the definition of divides, $a \mid (a + b + c)$.` });
Q("proofs", "Quiz 0 (10am) 1(c)", { ctx: "Prove with a direct proof.",
  stem: String.raw`For all $n \in \mathbb{N}$, if $n$ is divisible by 4, then $(n-1)^2 + 7$ is divisible by 8.`, hint: H_DIRECT,
  sol: String.raw`Let $n$ be a natural number. First, we assume $n$ is divisible by 4. By the definition of divides, $n = 4k$ for some integer $k$. As such,
$$(n-1)^2 + 7 = (4k - 1)^2 + 7 = (16k^2 - 8k + 1) + 7 = 16k^2 - 8k + 8 = 8(2k^2 - k + 1).$$
Since $k$ is an integer, $2k^2 - k + 1$ is also an integer. And by the definition of divides, $(n-1)^2 + 7$ is divisible by 8.` });
Q("proofs", "Quiz 1 (10am) 2(a)", {
  stem: String.raw`Prove the following claim: for all $x, y, z$ in $\mathbb{Z}$, if $x - y < 2z$, then $x < z$ or $y > -z$.`,
  hint: String.raw`An "or" conclusion is awkward directly. Contrapositive: assume $x \ge z$ AND $y \le -z$.`,
  sol: String.raw`We will use a proof by contraposition. First, assume that $x \ge z$ and $y \le -z$. Since $y \le -z$, we can rewrite this as $-y \ge z$. Adding the two inequalities together gives us $x - y \ge 2z$. Thus, by contraposition, if $x - y < 2z$ then $x < z$ or $y > -z$.` });
Q("proofs", "Quiz 1 (10am) 2(b)", {
  stem: String.raw`Let $a, b \in \mathbb{N}$. Prove or disprove the following statement: If $a^2 + b^2$ is odd, then $a + b$ is too.`,
  hint: String.raw`$a^2$ has the same parity as $a$. When is a sum of two numbers odd?`,
  sol: String.raw`We can proceed by a direct proof. $a^2$ is even if and only if $a$ is even, and $a^2$ is odd if and only if $a$ is odd. In order for $a^2 + b^2$ to be odd, one of $a^2$ and $b^2$ must be odd, and the other must be even. Thus, one of $a$ and $b$ will be odd, and the other will be even, so their sum will be an odd number.` });

// ================= Propositional Logic (Quiz 1 topic 1) =================
const H_LOG = String.raw`Use $P \Rightarrow Q \equiv \neg P \vee Q$, De Morgan, and $\neg\forall \equiv \exists\neg$. For "always/either/never" or equivalence, a truth table or a single counterexample assignment settles it.`;
Q("logic", "Quiz 1 (10am) 1(a)", {
  stem: String.raw`Define $S(x)$: student $x$ studies regularly for the CS 70 final exam; $P(x)$: student $x$ passes the exam. Translate the following statement into predicate logic: *Not every student who studies regularly for the CS 70 final exam passes it.*`,
  hint: H_LOG,
  sol: String.raw`The quote "Not every student who studies passes" means that there exists some student who studies and does not pass: $\exists x\,(S(x) \wedge \neg P(x))$. Equivalently, $\neg\forall x\,(S(x) \Rightarrow P(x))$. Using quantifier negation and implication equivalence, $\neg\forall x\,(S(x) \Rightarrow P(x)) \equiv \exists x\,(S(x) \wedge \neg P(x))$. Thus, $$\exists x\,(S(x) \wedge \neg P(x)).$$` });
Q("logic", "Quiz 1 (10am) 1(b)", {
  stem: String.raw`Suppose that $P$ is true, $Q$ is false, and $R$ is true. Determine whether the following proposition is true or false. $$R \Rightarrow (Q \vee (P \wedge \neg Q))$$`,
  hint: H_LOG,
  sol: String.raw`**True.** $P \wedge \neg Q$ is true, since both $P$ and $\neg Q$ are true. This makes the disjunction $(Q \vee (P \wedge \neg Q))$ true as well. The implication has a true hypothesis ($R$) and a true conclusion so it is true.` });
Q("logic", "Quiz 1 (10am) 1(c)", { ctx: "Always True, Always False, or Either?",
  stem: String.raw`$$(\neg P \vee \neg Q) \wedge (\neg Q \Rightarrow P)$$`,
  hint: H_LOG,
  sol: String.raw`**Could be either.** Refer to the truth table:

| $P$ | $Q$ | $\neg P \vee \neg Q$ | $\neg Q \Rightarrow P$ | whole |
|---|---|---|---|---|
| T | T | F | T | F |
| T | F | T | T | T |
| F | T | T | T | T |
| F | F | T | F | F |

The final column contains both T and F, so the proposition could be either true or false depending on the truth values of $P$ and $Q$.` });
Q("logic", "Quiz 1 (10am) 1(d)", { ctx: "Always True, Always False, or Either?",
  stem: String.raw`Let $P(x)$ and $Q(x)$ be predicates over a universe with at least two elements. $$\big(\forall x\,(P(x) \Rightarrow Q(x))\big) \vee \big(\forall x\,(Q(x) \Rightarrow P(x))\big).$$`,
  hint: String.raw`Find one model making it true and one making it false. The universe has at least two elements; use them differently.`,
  sol: String.raw`**Either.** For a true model, take $P(x)$ and $Q(x)$ to have the same truth value for every $x$; then both universal implications are true. For a false model, let the universe be $\{a, b\}$ with $P(a)$ and $Q(b)$ true, and $P(b)$ and $Q(a)$ false. The first implication fails at $a$, while the second fails at $b$.` });
Q("logic", "Quiz 1 (10am) 1(e)", { ctx: "Logically equivalent?",
  stem: String.raw`$$\neg(P \wedge Q) \vee R \quad\text{and}\quad (R \wedge \neg Q) \vee P$$`,
  hint: H_LOG,
  sol: String.raw`**Not Logically Equivalent.** Counterexample: if $P, Q$ are true and $R$ is false, the LHS is false since $\neg(P \wedge Q)$ and $R$ are both false. The RHS is true since $P$ is true.` });
Q("logic", "Quiz 1 (10am) 1(f)", { ctx: "Logically equivalent?",
  stem: String.raw`$$\exists x\,(P(x) \wedge \neg Q(x)) \quad\text{and}\quad \neg\forall x\,(P(x) \Rightarrow Q(x))$$`,
  hint: H_LOG,
  sol: String.raw`**Logically Equivalent.**
$$\exists x\,(P(x) \wedge \neg Q(x)) \equiv \exists x\,\neg(\neg P(x) \vee Q(x)) \equiv \exists x\,\neg(P(x) \Rightarrow Q(x)) \equiv \neg\forall x\,(P(x) \Rightarrow Q(x)).$$` });

// ================= Induction (Quiz 2 topic 1) =================
Q("induction", "Quiz 2 (10am) 1(a)", {
  stem: String.raw`Prove the following claim using induction: for all integers $n \ge 1$, $\left(\frac12\right)^n \le \frac1n$.`,
  hint: String.raw`Multiply the hypothesis by $\frac12$ to get $(\frac12)^{k+1} \le \frac1{2k}$, then show $\frac1{2k} \le \frac1{k+1}$ for $k \ge 1$.`,
  sol: String.raw`*Proof.* We'll prove by induction on $n$.

**Base Case:** $n = 1$. $\left(\frac12\right)^1 \le \frac11$, which simplifies to a true statement $\frac12 \le 1$.

**Induction Hypothesis:** Assume that for some arbitrary $k \ge 1$, $\left(\frac12\right)^k \le \frac1k$.

**Inductive Step:** We want to show that $\left(\frac12\right)^{k+1} \le \frac1{k+1}$ for $k \ge 1$. By our inductive hypothesis, $\left(\frac12\right)^k \le \frac1k$, and multiplying both sides by $\frac12$ preserves the inequality:
$$\left(\tfrac12\right)\left(\tfrac12\right)^k \le \left(\tfrac12\right)\left(\tfrac1k\right) \implies \left(\tfrac12\right)^{k+1} \le \tfrac1{2k}.$$
It is also true that for $k \ge 1$, $\frac1{2k} \le \frac1{k+1}$. Therefore, the inequality $\left(\frac12\right)^{k+1} \le \frac1{2k} \le \frac1{k+1}$ holds true. Thus, we have proved that assuming $\left(\frac12\right)^k \le \frac1k$ implies $\left(\frac12\right)^{k+1} \le \frac1{k+1}$ for $k \ge 1$.` });

// ================= Modular Arithmetic (Quiz 2 topic 2) =================
const CTX_MOD = "When working under arithmetic modulo $N$, give your answers in the range $\\{0, 1, \\dots, N-1\\}$.";
const H_MOD = String.raw`Reduce early: replace each number by a small (possibly negative) representative. For big powers, find a small power that is $\equiv \pm1$.`;
Q("modarith", "Quiz 2 (10am) 2(a)", { ctx: CTX_MOD,
  stem: String.raw`Compute $2^{38} \pmod{31}$.`, hint: H_MOD,
  sol: String.raw`Since $2^5 = 32 \equiv 1 \pmod{31}$ and $38 = 5\cdot7 + 3$, $$2^{38} = (2^5)^7\cdot2^3 \equiv 1\cdot8 = 8 \pmod{31}.$$` });
Q("modarith", "Quiz 2 (10am) 2(b)", { ctx: CTX_MOD,
  stem: String.raw`Compute $(23 \times 15 - 19^2) \pmod{11}$.`, hint: H_MOD,
  sol: String.raw`$23 \equiv 1$, $15 \equiv 4$, $19 \equiv -3 \pmod{11}$. So $23 \times 15 \equiv 4$ and $19^2 \equiv (-3)^2 = 9 \pmod{11}$. Therefore $$23 \times 15 - 19^2 \equiv 4 - 9 = -5 \equiv 6 \pmod{11}.$$` });
Q("modarith", "Quiz 2 (10am) 2(c)", { ctx: CTX_MOD,
  stem: String.raw`True or false: $2^{10} \equiv 0 \pmod 6$. Show your work.`, hint: String.raw`$a \equiv 0 \pmod m \iff m \mid a$.`,
  sol: String.raw`**False.** Since $a \equiv 0 \pmod m \iff m \mid a$, $2^{10} \equiv 0 \pmod 6$ if and only if $6 \mid 2^{10}$. Since $6 = 2\times3$, this would require $3 \mid 2^{10}$. But $2^{10}$ is a power of 2 and has no factor of 3, so $3 \nmid 2^{10}$, and therefore $6 \nmid 2^{10}$. Hence $2^{10} \not\equiv 0 \pmod 6$.` });
Q("modarith", "Quiz 2 (10am) 2(d)", { ctx: CTX_MOD,
  stem: String.raw`Prove $$2x \equiv 10 \pmod{24} \implies x \equiv 5 \pmod{12}.$$`, hint: String.raw`Rewrite the congruence as an equation with an integer $k$, then divide by 2.`,
  sol: String.raw`$$2x \equiv 10 \pmod{24} \implies 2x = 10 + 24k \implies x = 5 + 12k \implies x \equiv 5 \pmod{12}.$$` });
Q("modarith", "Quiz 2 (10am) 2(e)", { ctx: CTX_MOD,
  stem: String.raw`Solve for $x$. Write N/A if $x$ is not unique or does not exist (mod 9). $$12x + 5 \equiv 2 \pmod 9.$$`,
  hint: String.raw`Reduce to $ax \equiv b$. An inverse of $a$ exists only if $\gcd(a, 9) = 1$; otherwise there are either 0 or several solutions.`,
  sol: String.raw`Since $12 \equiv 3 \pmod 9$: $12x + 5 \equiv 2 \Rightarrow 3x + 5 \equiv 2 \Rightarrow 3x \equiv -3 \equiv 6 \pmod 9$. Since $\gcd(3, 9) = 3 \ne 1$, $3^{-1}$ does not exist mod 9, so we cannot cancel the 3 to isolate $x$. Solutions do exist, since 3 divides 6, but there are three of them: $x \equiv 2, 5, 8 \pmod 9$. Since $x$ is not unique mod 9, the answer is **N/A**.` });

// ================= CRT (Quiz 3 topic 1) =================
Q("crt", "Quiz 3 (10am) 1(a)", {
  stem: String.raw`Find the smallest natural number $x$ that satisfies all three of the following congruences:
$$x \equiv 2 \pmod 5,\qquad x \equiv 4 \pmod 7,\qquad x \equiv 1 \pmod 2.$$`,
  hint: String.raw`$N = 70$. Build $u_i = \frac{N}{n_i}\cdot\left(\frac{N}{n_i}\right)^{-1} \bmod n_i$ for each modulus, then $x \equiv \sum a_i u_i \pmod{70}$ and reduce.`,
  sol: String.raw`We have the moduli $n_1 = 5, n_2 = 7, n_3 = 2$, so $N = 70$, and $a_1 = 2, a_2 = 4, a_3 = 1$. By the Chinese Remainder Theorem, $x \equiv a_1u_1 + a_2u_2 + a_3u_3 \pmod N$, where $u_i = \frac{N}{n_i}\left(\left(\frac{N}{n_i}\right)^{-1} \bmod n_i\right)$.
$$\begin{aligned}u_1 &= 14\,(14^{-1} \bmod 5) = 14\,(4^{-1} \bmod 5) = 14\cdot4 = 56\\ u_2 &= 10\,(10^{-1} \bmod 7) = 10\,(3^{-1} \bmod 7) = 10\cdot5 = 50\\ u_3 &= 35\,(35^{-1} \bmod 2) = 35\,(1^{-1} \bmod 2) = 35\cdot1 = 35\end{aligned}$$
Putting it all together: $x = 2\cdot56 + 4\cdot50 + 1\cdot35 = 347 \equiv \mathbf{67} \pmod{70}$.` });

// ================= RSA (Quiz 3 topic 2) =================
const CTX_RSA = "Each subpart should be able to be done independently of the other subparts.";
Q("rsa", "Quiz 3 (10am) 2(a)", { ctx: CTX_RSA,
  stem: String.raw`Alice wants to set up RSA with Bob. She chooses $p = 5$, $q = 17$, and $e = 7$. What is Alice's public key, and what encryption function $E(x)$ does Bob use to send her a message $x$? Both must be correct to receive credit.`,
  hint: String.raw`Public key is $(N, e)$ with $N = pq$.`,
  sol: String.raw`The public key is $(N, e)$, where $N = pq = 5\cdot17 = 85$. Therefore, Alice's public key is $(85, 7)$. Bob encrypts using the public key, so $E(x) \equiv x^7 \pmod{85}$.` });
Q("rsa", "Quiz 3 (10am) 2(b)", { ctx: CTX_RSA,
  stem: String.raw`Alice wants to set up RSA with Bob. She chooses $p = 7$, $q = 19$, and $e = 13$. Find the smallest positive value of $d$ that can serve as the private key.`,
  hint: String.raw`$d = e^{-1} \bmod (p-1)(q-1)$. Run extended Euclid on $(108, 13)$.`,
  sol: String.raw`The private key is $d \equiv e^{-1} \pmod{(p-1)(q-1)} \equiv 13^{-1} \pmod{108}$. Running the extended Euclidean algorithm on 108 and 13:
$$\begin{aligned}(1)\cdot108 + (0)\cdot13 &= 108 && (1)\\ (0)\cdot108 + (1)\cdot13 &= 13 && (2)\\ (1)\cdot108 + (-8)\cdot13 &= 4 && [\text{Eq. 1} - 8\cdot\text{Eq. 2}]\ (3)\\ (-3)\cdot108 + (25)\cdot13 &= 1 && [\text{Eq. 2} - 3\cdot\text{Eq. 3}]\ (4)\end{aligned}$$
Taking the last equation modulo 108 gives $13\cdot25 \equiv 1 \pmod{108}$, so $d \equiv \mathbf{25} \pmod{108}$.` });
Q("rsa", "Quiz 3 (10am) 2(c)", { ctx: CTX_RSA,
  stem: String.raw`Alice sets up RSA with $p = 7$, $q = 17$, $e = 11$, and $d = 35$. Worried that her private key is too small, she changes $d$ to 131 and keeps everything else the same. Is the scheme still correct? Briefly explain in 3 sentences or less.`,
  hint: String.raw`What is $(p-1)(q-1)$? Compare $131 - 35$ to it.`,
  sol: String.raw`**Yes.** Since $(p-1)(q-1) = 6\cdot16 = 96$, the new private exponent is $d' = 131 = d + (p-1)(q-1)$. Therefore, $ed' = ed + e(p-1)(q-1) \equiv ed \equiv 1 \pmod{(p-1)(q-1)}$. Since $ed' \equiv 1$, $d'$ is still the inverse of $e$, so the scheme remains correct.` });

// ================= Polynomials (Quiz 4 topic 1) =================
Q("polys", "Quiz 4 (10am) 1(a)", {
  stem: String.raw`Use Lagrange interpolation to find the unique polynomial $p(x)$ of degree at most 2 over $GF(5)$ that passes through all of the following points: $$(0, 1)\quad (1, 0)\quad (2, 1)$$ Make sure $p(x)$ is of the form $a_2x^2 + a_1x + a_0$, where $a_2, a_1, a_0 \in \{0,1,2,3,4\}$. To help you get started, we've provided $\Delta_1(x)$, which corresponds to the first point given: $$\Delta_1(x) = 3x^2 + x + 1.$$`,
  hint: String.raw`$p = 1\cdot\Delta_1 + 0\cdot\Delta_2 + 1\cdot\Delta_3$, so you only need $\Delta_3(x) = \big((2-0)(2-1)\big)^{-1}x(x-1)$. Inverses mod 5.`,
  sol: String.raw`Each $\Delta_i(x)$ will be 1 when $x$ is the $x$-value of the $i$th point, and 0 at the two other relevant points. Thus $p(x) = \Delta_1(x) + 0\Delta_2(x) + \Delta_3(x)$. (Notice that we do not need to actually compute $\Delta_2(x)$, since it will be multiplied by 0 anyway.)

For completeness, $\Delta_1(x) \equiv \big((0-1)(0-2)\big)^{-1}(x-1)(x-2) \equiv 2^{-1}(x-1)(x-2) \equiv 3(x-1)(x-2) \equiv 3x^2 - 9x + 6 \equiv 3x^2 + x + 1 \pmod 5$.

Similarly, $\Delta_3(x) \equiv \big((2-0)(2-1)\big)^{-1}x(x-1) \equiv 3x(x-1) \equiv 3x^2 + 2x \pmod 5$.

Putting everything together,
$$p(x) \equiv (3x^2 + x + 1) + (3x^2 + 2x) \equiv 6x^2 + 3x + 1 \equiv x^2 + 3x + 1 \pmod 5.$$` });
Q("polys", "Quiz 4 (10am) 1(b)", {
  stem: String.raw`$f(x)$ is a polynomial with degree exactly 6, and $g(x)$ is a polynomial with degree exactly 7. At most how many roots does $f(x)g(x)$ have?`,
  hint: String.raw`Degrees add under multiplication; Property 1 bounds roots by degree.`,
  sol: String.raw`The product $f(x)g(x)$ is a polynomial whose highest degree term is a nonzero coefficient times $x^6\cdot x^7 = x^{13}$, so $f(x)g(x)$ has degree 13. So according to Property 1 of polynomials, $f(x)g(x)$ has at most **13** roots.` });
Q("polys", "Quiz 4 (10am) 1(c)", {
  stem: String.raw`Find a polynomial with degree strictly less than 13 that is equivalent to $f(x) = 3x^{53} + 7x^{39} + 4x^{24}$ over $GF(13)$.`,
  hint: String.raw`FLT form $a^{p} \equiv a$: replace $x^{13}$ with $x$, i.e. subtract 12 from an exponent while it stays $\ge 13$. Do NOT replace $x^{12}$ with 1.`,
  sol: String.raw`We can apply Fermat's Little Theorem in the form $a^p \equiv a \pmod p$ for all $a$ (this holds even for $a \equiv 0$). Since $x^{13} \equiv x \pmod{13}$, we can repeatedly substitute $x^{13}$ with $x$, effectively reducing the exponent by 12, as long as the exponent remains $\ge 13$. We end up with $$g(x) = 3x^5 + 7x^3 + 4x^{12}.$$
[Note: A common misconception is substituting $x^{p-1}$ with 1. In Fall 2026's HW5 Q4, you showed that $f(x) = x^{p-1}$ and $g(x) = 1$ are not equivalent polynomials under $GF(p)$.]` });

// ================= Secret Sharing & ECCs (Quiz 4 topic 2) =================
Q("ecc", "Quiz 4 (10am) 2(a)", {
  stem: String.raw`Ten points on a polynomial of degree at most 4, each at a different input, are sent to Oski. One point is corrupted, but Oski is told exactly which point it is. Up to two other points may be corrupted at unknown locations.

True or False: Oski can guarantee recovery of the original polynomial.`,
  hint: String.raw`A known-bad point is just an erasure: drop it. Then you need $(d+1) + 2k$ points for $k$ unknown errors.`,
  sol: String.raw`**True.** Oski discards the point whose location is known, leaving nine points. A degree-at-most-4 polynomial is determined by five correct points; two unknown corruptions require four extra. Since $5 + 2(2) = 9$, recovery is guaranteed.` });
Q("ecc", "Quiz 4 (10am) 2(b)", {
  stem: String.raw`In Chloe's Berlekamp-Welch decoder, the original polynomial $P(x)$ has degree at most 3, and the decoder accounts for two unknown corruptions. It uses the error-locator polynomial $E(x)$ and $Q(x) = P(x)E(x)$. What is the largest possible degree of $Q(x)$?`,
  hint: String.raw`$\deg E = $ number of errors.`,
  sol: String.raw`$E(x)$ has degree 2, so $Q(x) = P(x)E(x)$ has degree at most $3 + 2 = \mathbf{5}$.` });
Q("ecc", "Quiz 4 (10am) 2(c)", {
  stem: String.raw`Suppose Cal Archery keeps its equipment in a locked cabinet. Its president and four officers split the cabinet's access code, represented by a field element $s$. The code should be recoverable by the president with any one officer, or by any three officers without the president. The president alone and any two officers should learn nothing about it.

Design a secret sharing scheme for this, using a single polynomial of the lowest degree possible over a sufficiently large prime field. (i) What is the degree of your polynomial? (ii) How many points does the president get? (iii) How many points does each officer get?`,
  hint: String.raw`Three officers must suffice, two must not: so the threshold is 3 points. How many points must the president hold so that president + 1 officer reaches 3?`,
  sol: String.raw`Choose a random polynomial $P(x)$ of degree at most 2 with $P(0) = s$. Give the president two points at distinct nonzero inputs and give each officer one point at a different nonzero input. Three distinct points determine $P$ and hence $s$. The president plus one officer has three, as do any three officers. The president alone and any two officers have only two, which leave every possible value of $s$ equally possible.

(i) **2** (ii) **2** (iii) **1**` });
Q("ecc", "Quiz 4 (10am) 2(d)", {
  stem: String.raw`The answer to this question, $s$, is locked in a degree-1 polynomial $P(x)$ over $GF(p)$ with $p = 7$, where $P(0) = s$. However, in a series of (un)fortunate events, 3 of the points on $P(x)$ have been leaked on this quiz. Treat 'True' as 1 and 'False' as 0.

- $P(1)$ = the answer to part (a) (mod $p$)
- $P(2)$ = the answer to part (b) (mod $p$)
- $P(3)$ = the answer to part (c)(i) (mod $p$)

(Parts (a)-(c) are the three questions above: True, 5, 2.)`,
  hint: String.raw`Points $(1, 1), (2, 5), (3, 2)$ mod 7. Find the line through two of them, check the third, evaluate at 0.`,
  sol: String.raw`$P(x) = 4x + 4$ is a degree-1 polynomial over $GF(7)$ that goes through all 3 leaked points. Hence, $s = P(0) = \mathbf{4}$.` });

// ================= Graphs (Quiz 5 topic 1) =================
Q("graphs", "Quiz 5 (10am) 1(a)", { stem: String.raw`True or False: $K_8$ has an Eulerian tour.`,
  hint: String.raw`Eulerian tour iff connected and every degree even.`,
  sol: String.raw`**False.** Since each vertex in $K_8$ is connected to all 7 other vertices, each vertex has degree 7, which is odd. Therefore, $K_8$ cannot have an Eulerian tour.` });
Q("graphs", "Quiz 5 (10am) 1(b)", { stem: String.raw`True or False: A connected planar graph with 5 vertices and 2 faces must have 5 edges.`,
  hint: String.raw`Euler's formula $v - e + f = 2$.`,
  sol: String.raw`**True.** By Euler's formula, a connected planar graph satisfies $v - e + f = 2$. Plugging in $v = 5$ and $f = 2$ gives $5 - e + 2 = 2$, so $e = 5$.` });
Q("graphs", "Quiz 5 (10am) 1(c)", { stem: String.raw`A complete graph $K_n$ has 45 edges. What is $n$?`,
  hint: String.raw`$|E(K_n)| = n(n-1)/2$.`,
  sol: String.raw`Each vertex will have $n-1$ edges to all the other vertices in the graph, and to avoid over counting that count is divided by two since the edges will be counted twice. Then, we have $\frac{n(n-1)}2 = 45$, and solving we get $n = \mathbf{10}$.` });
Q("graphs", "Quiz 5 (10am) 1(d)", { stem: String.raw`How many edges must be removed from a 5 dimension hypercube to obtain a tree?`,
  hint: String.raw`$Q_n$ has $2^n$ vertices and $n2^{n-1}$ edges; a spanning tree keeps $|V| - 1$.`,
  sol: String.raw`There are 32 vertices in a 5 dimension hypercube, and also $\frac{5\cdot32}2 = 80$ edges. A tree on 32 vertices has 31 edges, so we must remove $80 - 31 = \mathbf{49}$ edges.` });
Q("graphs", "Quiz 5 (10am) 1(e)", { stem: String.raw`Let $T$ be a tree with $n$ vertices in which every vertex has degree 1 or degree 3. Prove that $T$ has exactly $\frac{n+2}2$ leaves (vertices of degree 1). (Note: $n$ must be even here.)`,
  hint: String.raw`Let $L$ = number of leaves. Write the degree sum two ways: from the degrees, and as $2|E| = 2(n-1)$.`,
  sol: String.raw`Let $L$ be the number of leaves, so the remaining $n - L$ vertices each have degree 3. Since $T$ is a tree, it has $n-1$ edges, so by the degree-sum formula, $$L\cdot1 + (n - L)\cdot3 = 2|E| = 2(n-1).$$ Solving: $3n - 2L = 2n - 2$, so $L = \frac{n+2}2$.` });

// ================= Graph Induction (Quiz 5 topic 2) =================
Q("graphind", "Quiz 5 (10am) 2(a)", { stem: String.raw`Prove by induction that for all $n \ge 1$, the $n$-dimensional hypercube is connected.`,
  hint: String.raw`$Q_{k+1}$ = a 0-subcube and a 1-subcube (each a copy of $Q_k$) plus matching edges $\{0x, 1x\}$. Handle "same subcube" and "different subcube" separately.`,
  sol: String.raw`We use induction on $n \ge 1$.

**Base case:** When $n = 1$, the hypercube is the single edge $\{0, 1\}$, which is connected.

**Inductive hypothesis:** Fix an arbitrary $k \ge 1$ and assume that the $k$-dimensional hypercube is connected.

**Inductive step:** The $(k+1)$-dimensional hypercube consists of the 0-subcube and the 1-subcube, each a $k$-dimensional hypercube, plus an edge $\{0x, 1x\}$ for every $k$-bit string $x$. Let $u$ and $v$ be any two vertices. If they lie in the same subcube, the inductive hypothesis gives a path between them within that subcube. Otherwise, say $u = 0x$ and $v = 1y$; the inductive hypothesis gives a path from $0x$ to $0y$ in the 0-subcube, and the edge $\{0y, 1y\}$ extends it to $v$.

By induction, the claim holds for all $n \ge 1$.` });
