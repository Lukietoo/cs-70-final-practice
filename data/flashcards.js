// Flashcards: definitions and formulas from Notes 0-27. CARD(topic, front, back)

// ---- Proofs / logic / induction ----
CARD("proofs", "Contrapositive of $P \\Rightarrow Q$", "$\\neg Q \\Rightarrow \\neg P$ (logically equivalent). The converse $Q \\Rightarrow P$ is not.");
CARD("proofs", "Proof by contradiction", "Assume $\\neg P$, derive something false (e.g. $R \\wedge \\neg R$), conclude $P$.");
CARD("proofs", "$d \\mid x$ (definition)", "$x = kd$ for some integer $k$.");
CARD("logic", "$\\neg(\\forall x\\, P(x))$", "$\\exists x\\, \\neg P(x)$");
CARD("logic", "$P \\Rightarrow Q$ is equivalent to", "$\\neg P \\vee Q$");
CARD("logic", "De Morgan's laws", "$\\neg(P \\wedge Q) \\equiv \\neg P \\vee \\neg Q$, and $\\neg(P \\vee Q) \\equiv \\neg P \\wedge \\neg Q$.");
CARD("induction", "Strong induction", "Prove $P(0)$; then show $P(0) \\wedge \\dots \\wedge P(k) \\Rightarrow P(k+1)$. Equivalent in power to simple induction.");
CARD("induction", "Strengthening the induction hypothesis", "If the step fails, prove a stronger statement whose hypothesis gives you more to work with (e.g. $\\sum 1/i^2 \\le 2 - 1/n$).");
CARD("induction", "Well-ordering principle", "Every nonempty subset of $\\mathbb{N}$ has a smallest element.");

// ---- Mod arithmetic, CRT, RSA ----
CARD("modarith", "$a^{-1} \\bmod m$ exists iff", "$\\gcd(a, m) = 1$. Find it with extended Euclid: $ax + my = 1 \\Rightarrow a^{-1} \\equiv x$.");
CARD("modarith", "Euclid's algorithm", "$\\gcd(x, y) = \\gcd(y, x \\bmod y)$, $\\gcd(x, 0) = x$. Runs in $O(n)$ recursive calls for $n$-bit inputs.");
CARD("modarith", "Fermat's Little Theorem", "$p$ prime, $a \\not\\equiv 0 \\pmod p$: $a^{p-1} \\equiv 1 \\pmod p$.");
CARD("modarith", "Repeated squaring", "Compute $x^y \\bmod m$ by squaring $x, x^2, x^4, \\dots$ and multiplying the powers matching the bits of $y$. $O(\\log y)$ multiplications.");
CARD("crt", "Chinese Remainder Theorem", "If $m_1, \\dots, m_k$ are pairwise coprime, $x \\equiv a_i \\pmod{m_i}$ has a unique solution mod $N = \\prod m_i$.");
CARD("crt", "CRT construction", "$x = \\sum a_i b_i$ where $b_i = \\frac{N}{m_i}\\left(\\frac{N}{m_i}\\right)^{-1} \\bmod m_i$, so $b_i \\equiv 1 \\pmod{m_i}$ and $\\equiv 0$ mod the others.");
CARD("rsa", "RSA keys", "$N = pq$, choose $e$ with $\\gcd(e, (p-1)(q-1)) = 1$, $d = e^{-1} \\bmod (p-1)(q-1)$. Public $(N, e)$, private $d$.");
CARD("rsa", "RSA encrypt / decrypt", "$E(x) = x^e \\bmod N$, $D(y) = y^d \\bmod N$. Correct because $x^{ed} \\equiv x \\pmod N$.");

// ---- Polynomials / ECC ----
CARD("polys", "Property 1 of polynomials", "A nonzero polynomial of degree $d$ has at most $d$ roots.");
CARD("polys", "Property 2 of polynomials", "Given $d+1$ pairs $(x_i, y_i)$ with distinct $x_i$, there is a unique polynomial of degree $\\le d$ through them.");
CARD("polys", "Lagrange basis polynomial", "$\\Delta_i(x) = \\prod_{j \\ne i} \\frac{x - x_j}{x_i - x_j}$, so $p(x) = \\sum y_i \\Delta_i(x)$.");
CARD("polys", "Number of degree-$\\le d$ polys over $GF(p)$ through $k \\le d+1$ fixed points", "$p^{d+1-k}$");
CARD("ecc", "Secret sharing ($k$ of $n$)", "Pick a random degree $k-1$ poly with $P(0) = s$; give person $i$ the point $P(i)$. Any $k$ recover $s$; $k-1$ learn nothing.");
CARD("ecc", "Erasure errors: packets to send", "Message of $n$ packets, up to $k$ lost: send $n + k$.");
CARD("ecc", "General errors: packets to send", "Message of $n$ packets, up to $k$ corrupted: send $n + 2k$ (Berlekamp-Welch).");
CARD("ecc", "Berlekamp-Welch setup", "Error locator $E(x)$ of degree $k$, $Q(x) = P(x)E(x)$ of degree $n+k-1$. Solve $Q(i) = r_i E(i)$ for all $i$, then $P = Q/E$.");

// ---- Graphs / stable matching ----
CARD("graphs", "Handshake lemma", "$\\sum_v \\deg(v) = 2|E|$.");
CARD("graphs", "Eulerian tour exists iff", "Connected (ignoring isolated vertices) and every vertex has even degree.");
CARD("graphs", "Tree (equivalent definitions)", "Connected and acyclic; connected with $n-1$ edges; acyclic with $n-1$ edges; removing any edge disconnects; adding any edge creates a cycle.");
CARD("graphs", "Euler's formula (planar)", "$v - e + f = 2$ for a connected planar graph. Consequence: $e \\le 3v - 6$ for $v \\ge 3$.");
CARD("graphs", "Hypercube $Q_n$", "$2^n$ vertices (bit strings), edges between strings differing in one bit, $n2^{n-1}$ edges.");
CARD("graphs", "Complete graph $K_n$ edges", "$\\binom n2 = n(n-1)/2$.");
CARD("graphind", "Graph induction pitfall", "Build-up error: induct by REMOVING a vertex/edge from an arbitrary $(n+1)$-graph, not by adding to an $n$-graph.");
CARD("stable", "Propose-and-reject outcome", "Employer/proposer-optimal and candidate/receiver-pessimal stable matching.");
CARD("stable", "Rogue couple", "A pair who both prefer each other to their current partners. Stable = no rogue couple.");
CARD("stable", "Improvement lemma", "If a job proposes to a candidate on day $k$, every later day the candidate has an offer at least as good.");

// ---- Countability / computability ----
CARD("countability", "Countable", "There is a bijection to a subset of $\\mathbb{N}$ (equivalently an injection into $\\mathbb{N}$).");
CARD("countability", "Countable examples", "$\\mathbb{Z}$, $\\mathbb{N}\\times\\mathbb{N}$, $\\mathbb{Q}$, finite strings over a finite alphabet, polynomials with integer coefficients.");
CARD("countability", "Uncountable examples", "$\\mathbb{R}$, $[0,1]$, infinite binary strings, $\\mathcal{P}(\\mathbb{N})$, functions $\\mathbb{N} \\to \\{0,1\\}$. Proof: diagonalization.");
CARD("countability", "Cantor-Bernstein", "Injections $A \\to B$ and $B \\to A$ imply a bijection.");
CARD("computability", "Halting problem", "No program TestHalt$(P, x)$ decides whether $P$ halts on $x$. Proof: self-reference (Turing).");
CARD("computability", "Reduction to show uncomputable", "Show: if a program for problem $X$ existed, you could use it to solve Halt. So $X$ is uncomputable.");

// ---- Counting ----
CARD("counting", "First rule of counting", "$k$ stages with $n_1, \\dots, n_k$ choices: $n_1 n_2 \\cdots n_k$ outcomes.");
CARD("counting", "Second rule of counting", "Count ordered outcomes, divide by the number of orderings that give the same unordered outcome.");
CARD("counting", "Ordered selection of $k$ from $n$, no replacement", "$\\frac{n!}{(n-k)!}$");
CARD("counting", "Unordered selection of $k$ from $n$", "$\\binom nk = \\frac{n!}{k!(n-k)!}$");
CARD("counting", "Stars and bars", "$k$ identical items into $n$ distinct bins: $\\binom{k+n-1}{n-1}$. Each bin $\\ge 1$: $\\binom{k-1}{n-1}$.");
CARD("counting", "Anagrams with repeats", "$\\frac{n!}{k_1!k_2!\\cdots}$ where $k_i$ = count of each repeated letter.");
CARD("counting", "Adjacent / not adjacent", "Together: glue into a block, $(n-1)!\\cdot2$. Apart: $n! - 2(n-1)!$.");
CARD("counting", "Binomial theorem", "$(a+b)^n = \\sum_{k=0}^n \\binom nk a^k b^{n-k}$");
CARD("counting", "Combinatorial proof", "Count one set two ways; both expressions must be equal.");

// ---- Probability basics ----
CARD("probspaces", "Uniform probability space", "$P[A] = |A| / |\\Omega|$");
CARD("probspaces", "Complement rule", "$P[\\overline A] = 1 - P[A]$");
CARD("condprob", "Conditional probability", "$P[A \\mid B] = \\frac{P[A \\cap B]}{P[B]}$");
CARD("condprob", "Bayes' rule", "$P[B \\mid A] = \\frac{P[A \\mid B]\\,P[B]}{P[A]}$");
CARD("condprob", "Total probability", "$P[A] = \\sum_i P[A \\mid B_i]\\,P[B_i]$ for a partition $B_1, \\dots, B_n$.");
CARD("independence", "Independent events", "$P[A \\cap B] = P[A]\\,P[B]$, equivalently $P[A \\mid B] = P[A]$.");
CARD("independence", "Mutual independence", "$P[\\bigcap_{i\\in I} A_i] = \\prod_{i \\in I} P[A_i]$ for EVERY subset $I$. Pairwise is weaker.");
CARD("independence", "Disjoint vs independent", "Disjoint events with positive probability are never independent: $P[A\\cap B] = 0 \\ne P[A]P[B]$.");
CARD("independence", "Product rule", "$P[A_1 \\cap \\dots \\cap A_n] = P[A_1]P[A_2 \\mid A_1]\\cdots P[A_n \\mid A_1 \\cap \\dots \\cap A_{n-1}]$");
CARD("inclexcl", "Inclusion-exclusion (3 events)", "$P[A\\cup B\\cup C] = \\sum P[A] - \\sum P[A\\cap B] + P[A\\cap B\\cap C]$");
CARD("inclexcl", "Inclusion-exclusion (general)", "$P[\\bigcup A_i] = \\sum_{k=1}^n (-1)^{k-1}\\sum_{|S|=k} P[\\bigcap_{i\\in S} A_i]$");
CARD("inclexcl", "Union bound", "$P[\\bigcup A_i] \\le \\sum P[A_i]$. No independence needed.");
CARD("inclexcl", "$P[\\text{bins } i, j \\text{ both empty}]$, $m$ balls, $n$ bins", "$\\left(\\frac{n-2}{n}\\right)^m$");

// ---- RVs ----
CARD("rvs", "Bernoulli($p$)", "$P[X=1] = p$. $\\mathbb{E} = p$, $\\mathrm{Var} = p(1-p)$.");
CARD("rvs", "Binomial($n,p$)", "$P[X=k] = \\binom nk p^k(1-p)^{n-k}$. $\\mathbb{E} = np$, $\\mathrm{Var} = np(1-p)$.");
CARD("rvs", "Geometric($p$)", "$P[X=k] = (1-p)^{k-1}p$, $k \\ge 1$. $\\mathbb{E} = 1/p$, $\\mathrm{Var} = (1-p)/p^2$, $P[X > k] = (1-p)^k$. Memoryless.");
CARD("rvs", "Poisson($\\lambda$)", "$P[X=k] = e^{-\\lambda}\\lambda^k/k!$. $\\mathbb{E} = \\mathrm{Var} = \\lambda$.");
CARD("rvs", "Uniform$\\{1,\\dots,n\\}$", "$\\mathbb{E} = \\frac{n+1}2$, $\\mathrm{Var} = \\frac{n^2-1}{12}$.");
CARD("rvs", "Hypergeometric($N, K, n$)", "$P[X=k] = \\binom Kk\\binom{N-K}{n-k}/\\binom Nn$. $\\mathbb{E} = nK/N$. Draws without replacement.");
CARD("rvs", "Geometric vs Binomial cue", "\"Until the first success\" $\\to$ Geometric. \"How many successes in $n$ trials\" $\\to$ Binomial.");
CARD("expectation", "Linearity of expectation", "$\\mathbb{E}[aX + bY] = a\\mathbb{E}[X] + b\\mathbb{E}[Y]$, ALWAYS (no independence needed).");
CARD("expectation", "Indicator trick", "Write $X = \\sum I_i$; then $\\mathbb{E}[X] = \\sum P[I_i = 1]$.");
CARD("expectation", "Tail sum formula", "For $X \\in \\{0,1,2,\\dots\\}$: $\\mathbb{E}[X] = \\sum_{k \\ge 1} P[X \\ge k]$.");
CARD("expectation", "Coupon collector", "$\\mathbb{E}[\\text{draws to see all } n] = n H_n \\approx n \\ln n$.");
CARD("expectation", "Total expectation", "$\\mathbb{E}[X] = \\sum_y \\mathbb{E}[X \\mid Y = y]\\,P[Y = y]$");
CARD("joint", "Independent RVs", "$P[X=x, Y=y] = P[X=x]P[Y=y]$ for ALL $x, y$.");
CARD("joint", "Marginal from joint", "$P[X = x] = \\sum_y P[X=x, Y=y]$");
CARD("joint", "Sum of independent Binomials / Poissons", "Bin($n_1,p$) + Bin($n_2,p$) = Bin($n_1+n_2,p$) (same $p$). Pois($\\lambda_1$) + Pois($\\lambda_2$) = Pois($\\lambda_1+\\lambda_2$).");
CARD("joint", "Independent $\\Rightarrow$", "$\\mathbb{E}[XY] = \\mathbb{E}[X]\\mathbb{E}[Y]$ and $\\mathrm{Var}(X+Y) = \\mathrm{Var}X + \\mathrm{Var}Y$.");

// ---- Variance / covariance ----
CARD("variance", "Variance", "$\\mathrm{Var}(X) = \\mathbb{E}[(X-\\mu)^2] = \\mathbb{E}[X^2] - \\mathbb{E}[X]^2$");
CARD("variance", "$\\mathrm{Var}(aX + b)$", "$a^2\\,\\mathrm{Var}(X)$");
CARD("variance", "Variance of a sum of indicators", "$\\mathrm{Var}(\\sum I_i) = \\sum \\mathrm{Var}(I_i) + \\sum_{i\\ne j}\\mathrm{Cov}(I_i, I_j)$. Identical pairs: $\\mathbb{E}[X^2] = k\\mathbb{E}[I_1] + k(k-1)\\mathbb{E}[I_1I_2]$.");
CARD("variance", "Standardize $X$", "$Z = \\frac{X - \\mathbb{E}[X]}{\\sqrt{\\mathrm{Var}(X)}}$ has mean 0, variance 1.");
CARD("covariance", "Covariance", "$\\mathrm{Cov}(X,Y) = \\mathbb{E}[XY] - \\mathbb{E}[X]\\mathbb{E}[Y]$. Bilinear; $\\mathrm{Cov}(X,X) = \\mathrm{Var}(X)$.");
CARD("covariance", "$\\mathrm{Var}(X + Y)$", "$\\mathrm{Var}X + \\mathrm{Var}Y + 2\\,\\mathrm{Cov}(X,Y)$");
CARD("covariance", "Correlation", "$\\mathrm{Corr}(X,Y) = \\frac{\\mathrm{Cov}(X,Y)}{\\sigma_X\\sigma_Y} \\in [-1, 1]$");
CARD("covariance", "Independent vs uncorrelated", "Independent $\\Rightarrow$ Cov $= 0$. Converse FALSE (e.g. $C \\in \\{-1,0,1\\}$, $H = C^2$).");
CARD("covariance", "LLSE", "$L[Y \\mid X] = \\mathbb{E}[Y] + \\frac{\\mathrm{Cov}(X,Y)}{\\mathrm{Var}(X)}(X - \\mathbb{E}[X])$");

// ---- Concentration ----
CARD("concentration", "Markov's inequality", "$X \\ge 0$, $a > 0$: $P[X \\ge a] \\le \\frac{\\mathbb{E}[X]}{a}$");
CARD("concentration", "Chebyshev's inequality", "$P[|X - \\mu| \\ge a] \\le \\frac{\\mathrm{Var}(X)}{a^2}$. One-sided events fit inside the two-sided one.");
CARD("concentration", "Polling sample size", "$P[|\\hat p - p| \\ge \\varepsilon] \\le \\frac1{4n\\varepsilon^2}$, so $n \\ge \\frac1{4\\varepsilon^2\\delta}$ gives confidence $1 - \\delta$.");
CARD("concentration", "Sample mean of $n$ i.i.d.", "$\\mathbb{E}[\\bar X] = \\mu$, $\\mathrm{Var}(\\bar X) = \\sigma^2/n$.");
CARD("concentration", "Weak Law of Large Numbers", "For i.i.d. with finite variance, $P[|\\bar X_n - \\mu| \\ge \\varepsilon] \\to 0$ for every $\\varepsilon > 0$.");
CARD("concentration", "Unbiased estimator", "$\\hat\\theta$ with $\\mathbb{E}[\\hat\\theta] = \\theta$. Recipe: write $\\mathbb{E}[X]$ as a linear function of $\\theta$, invert it.");

// ---- Continuous / Gaussian ----
CARD("continuous", "PDF / CDF relation", "$F(x) = P[X \\le x] = \\int_{-\\infty}^x f(t)\\,dt$, $f = F'$, $\\int f = 1$, $P[X = a] = 0$.");
CARD("continuous", "$\\mathbb{E}$ for continuous", "$\\mathbb{E}[g(X)] = \\int g(x) f(x)\\,dx$. If $X \\ge 0$: $\\mathbb{E}[X] = \\int_0^\\infty P[X > t]\\,dt$.");
CARD("continuous", "Uniform$[a,b]$", "$f = \\frac1{b-a}$. $\\mathbb{E} = \\frac{a+b}2$, $\\mathrm{Var} = \\frac{(b-a)^2}{12}$.");
CARD("continuous", "Exponential($\\lambda$)", "$f = \\lambda e^{-\\lambda x}$, $P[X > t] = e^{-\\lambda t}$. $\\mathbb{E} = 1/\\lambda$, $\\mathrm{Var} = 1/\\lambda^2$. Memoryless.");
CARD("continuous", "Min of independent exponentials", "$\\min(X_1, \\dots, X_n) \\sim \\text{Exp}(\\lambda_1 + \\dots + \\lambda_n)$");
CARD("continuous", "Continuous total probability", "$P[A] = \\int P[A \\mid X = x]\\,f_X(x)\\,dx$");
CARD("continuous", "Joint density facts", "$f_X(x) = \\int f(x,y)\\,dy$. Independent iff $f(x,y) = f_X(x)f_Y(y)$.");
CARD("gaussian", "Normal $N(\\mu, \\sigma^2)$", "$f = \\frac1{\\sqrt{2\\pi\\sigma^2}}e^{-(x-\\mu)^2/(2\\sigma^2)}$. Second parameter is the VARIANCE.");
CARD("gaussian", "Linear combos of normals", "Independent $X \\sim N(\\mu_1,\\sigma_1^2)$, $Y \\sim N(\\mu_2,\\sigma_2^2)$: $aX + bY \\sim N(a\\mu_1 + b\\mu_2,\\ a^2\\sigma_1^2 + b^2\\sigma_2^2)$.");
CARD("gaussian", "Central Limit Theorem", "$\\frac{S_n - n\\mu}{\\sigma\\sqrt n} \\to N(0,1)$, so $P[S_n > s] \\approx 1 - \\Phi\\left(\\frac{s - n\\mu}{\\sigma\\sqrt n}\\right)$.");
CARD("gaussian", "68-95-99.7 rule", "A normal is within $1, 2, 3$ standard deviations of its mean with probability about $0.68, 0.95, 0.997$.");

// ---- Markov chains ----
CARD("markov", "Hitting time equations", "$\\beta(\\text{target}) = 0$, $\\beta(i) = 1 + \\sum_j P(i,j)\\beta(j)$.");
CARD("markov", "Probability of reaching $A$ before $B$", "$\\alpha(A) = 1$, $\\alpha(B) = 0$, $\\alpha(i) = \\sum_j P(i,j)\\alpha(j)$ (no $+1$).");
CARD("markov", "Stationary (invariant) distribution", "$\\pi = \\pi P$ and $\\sum_i \\pi(i) = 1$. Balance: $\\pi(j) = \\sum_i \\pi(i)P(i,j)$ (columns of $P$).");
CARD("markov", "Irreducible", "Every state can reach every other state. Finite irreducible $\\Rightarrow$ unique stationary distribution.");
CARD("markov", "Period of state $i$", "$\\gcd\\{n > 0 : P^n(i,i) > 0\\}$. A self-loop forces period 1.");
CARD("markov", "Fundamental theorem (convergence)", "Finite, irreducible, aperiodic $\\Rightarrow$ $\\pi_n \\to \\pi$ from any start.");
CARD("markov", "Long-run fraction of time in $i$", "Irreducible finite chain: $\\frac1n\\sum_{m<n} 1\\{X_m = i\\} \\to \\pi(i)$ (even if periodic).");
