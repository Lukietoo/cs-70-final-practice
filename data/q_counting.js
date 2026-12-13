// Counting (Note 15). Source: CS 70 Fa26 Quiz 7, topic 1.
const CTX_COUNT = "Pass threshold: 4 of 5. You may leave answers unsimplified (binomial coefficients, factorials, exponents), but no $\\sum$ or $\\prod$ notation.";

// ---- Version 9am ----
Q("counting", "Quiz 7 (9am) 1(a)", { ctx: CTX_COUNT,
  stem: String.raw`You are compiling a quiz from a problem bank containing 4 first-rule-of-counting problems, 5 second-rule-of-counting problems, and 6 stars-and-bars problems. Your quiz must contain exactly one problem of each type. How many different quizzes can you create?`,
  hint: String.raw`Three independent choices made in sequence. Which rule multiplies the number of options at each stage?`,
  sol: String.raw`There are 4 choices for the first-rule-of-counting problem, 5 choices for the second-rule-of-counting problem, and 6 choices for the stars-and-bars problem. By the First Rule of Counting, the total number of possibilities is $$4 \times 5 \times 6 = 120.$$` });
Q("counting", "Quiz 7 (9am) 1(b)", { ctx: CTX_COUNT,
  stem: String.raw`How many different anagrams of the word "CALIFORNIA" are there?`,
  hint: String.raw`Count arrangements of all letters as if distinct, then divide out the orderings of each repeated letter. Which letters repeat, and how many times?`,
  sol: String.raw`$\dfrac{10!}{2!\,2!}$ different anagrams.

There are 10 letters in "CALIFORNIA", so there are $10!$ ways to rearrange the letters. To account for duplicate A's, we divide by $2!$ since there are $2!$ ways to permute the A's and still yield the same anagram. Similarly, we divide by another factor of $2!$ to account for the duplicate I's.` });
Q("counting", "Quiz 7 (9am) 1(c)", { ctx: CTX_COUNT,
  stem: String.raw`It's election season! This November, 61000 votes will be cast in the election for governor. Each of them will be for exactly one of 7 candidates.

How many ways can the votes be distributed across the 7 candidates? Assume votes are indistinguishable.`,
  hint: String.raw`Identical objects into distinct bins: stars and bars. $k$ stars into $n$ bins needs $n-1$ bars.`,
  sol: String.raw`$$\binom{61{,}006}{6} = \binom{61{,}006}{61{,}000} \text{ ways.}$$
We can treat this as a stars-and-bars problem, with 61,000 stars (the votes) and $(7-1) = 6$ bars separating the 7 candidates. Thus, there are $\binom{61{,}000+6}{6}$ ways to arrange 61,000 stars and 6 bars, and each arrangement corresponds to exactly 1 way of distributing the votes between the candidates.` });
Q("counting", "Quiz 7 (9am) 1(d)", { ctx: CTX_COUNT,
  stem: String.raw`A code is a length-5 string over $\{A, B, C, D\}$. How many codes contain exactly two A's?`,
  hint: String.raw`First pick which positions hold the A's. What can each of the other positions be?`,
  sol: String.raw`Choose the two positions containing A, then fill each remaining position with B, C, or D. Thus there are $\binom{5}{2}3^3$ codes. Skills: choosing positions and the first rule of counting.` });
Q("counting", "Quiz 7 (9am) 1(e)", { ctx: CTX_COUNT,
  stem: String.raw`7 students, including JQ and Ricardo, line up for lunch. How many arrangements are possible if JQ and Ricardo cannot stand next to each other?`,
  hint: String.raw`Count the complement: arrangements where they ARE adjacent. Glue the two into one block, and remember the block has an internal order.`,
  sol: String.raw`There are $7!$ total arrangements. Treating JQ and Ricardo as one block gives $6! \cdot 2$ arrangements where they stand together. Subtracting these from the total, the number of valid arrangements is $$7! - 6! \cdot 2.$$` });

// ---- Version 10am ----
Q("counting", "Quiz 7 (10am) 1(a)", { ctx: CTX_COUNT,
  stem: String.raw`You are compiling a quiz from a problem bank containing 6 first-rule-of-counting problems, 3 second-rule-of-counting problems, and 7 stars-and-bars problems. Your quiz must contain exactly one problem of each type. How many different quizzes can you create?`,
  hint: String.raw`One choice per type, made independently. Multiply.`,
  sol: String.raw`There are 6 choices for the first-rule-of-counting problem, 3 choices for the second-rule-of-counting problem, and 7 choices for the stars-and-bars problem. By the First Rule of Counting, the total number of possibilities is $$6 \times 3 \times 7 = 126.$$` });
Q("counting", "Quiz 7 (10am) 1(b)", { ctx: CTX_COUNT,
  stem: String.raw`How many different anagrams of the word "SASHIMI" are there?`,
  hint: String.raw`7 letters. Which letters appear more than once? Divide by the factorial of each repeat count.`,
  sol: String.raw`$\dfrac{7!}{2!\,2!}$ different anagrams.

There are 7 letters in "SASHIMI", so there are $7!$ ways to rearrange the letters. To account for duplicate S's, we divide by $2!$ since there are $2!$ ways to permute the S's and still yield the same anagram. Similarly, we divide by another factor of $2!$ to account for the duplicate I's.` });
Q("counting", "Quiz 7 (10am) 1(c)", { ctx: CTX_COUNT,
  stem: String.raw`Recent FAA bans on parallel landings have made scheduling SFO landings more challenging. SFO has 65 slots for planes to land, and each slot is indistinguishable from any other slot. These 65 slots must be split up across the 3 runways available.

How many ways are there of distributing the slots across the runways? Assume there are no restrictions on your distribution.`,
  hint: String.raw`Indistinguishable slots, distinguishable runways: stars and bars with 65 stars and 2 bars.`,
  sol: String.raw`$$\binom{67}{2} = \binom{67}{65} \text{ ways.}$$
We can treat this as a stars-and-bars problem, with 65 stars (the plane landing slots) and $(3-1) = 2$ bars separating the 3 runways. Thus, there are $\binom{65+2}{2}$ ways to arrange 65 stars and 2 bars, and each arrangement corresponds to exactly 1 way of distributing the plane landing slots between the runways.` });
Q("counting", "Quiz 7 (10am) 1(d)", { ctx: CTX_COUNT,
  stem: String.raw`A club has 9 distinct members, including Sam and Erica. How many 4-person committees include Sam, Erica, or both? A committee has no assigned roles.`,
  hint: String.raw`"At least one of them" is easiest by complement: all committees minus those with neither.`,
  sol: String.raw`There are $\binom{9}{4}$ committees in total. The $\binom{7}{4}$ committees chosen from the other seven members contain neither Sam nor Erica. Subtracting gives $$\binom{9}{4} - \binom{7}{4}.$$ Skills: combinations and counting a complement.` });
Q("counting", "Quiz 7 (10am) 1(e)", { ctx: CTX_COUNT,
  stem: String.raw`9 friends, including Ylann and Aditya, sit in a row at a movie theater. How many seating arrangements are possible if Ylann and Aditya cannot sit next to each other?`,
  hint: String.raw`Total minus "glued together". The glued pair is one unit with 2 internal orders.`,
  sol: String.raw`There are $9!$ total arrangements. Treating Ylann and Aditya as one block gives $8! \cdot 2$ arrangements where they sit together. Subtracting these from the total, the number of valid arrangements is $$9! - 8! \cdot 2.$$` });

// ---- Version 11am ----
Q("counting", "Quiz 7 (11am) 1(b)", { ctx: CTX_COUNT,
  stem: String.raw`How many different anagrams of the word "BANDANA" are there?`,
  hint: String.raw`Count the A's carefully. Then the N's.`,
  sol: String.raw`$\dfrac{7!}{3!\,2!}$ different anagrams.

There are 7 letters in "BANDANA", so there are $7!$ ways to rearrange the letters. To account for duplicate A's, we divide by $3!$ since there are $3!$ ways to permute the A's and still yield the same anagram. Similarly, we divide by another factor of $2!$ to account for the duplicate N's.` });
Q("counting", "Quiz 7 (11am) 1(c)", { ctx: CTX_COUNT,
  stem: String.raw`A new route to Las Vegas has caused an increase in air travel at Oakland International Airport! OAK has 27 slots for planes to land, and each slot is indistinguishable from any other slot. These 27 slots must be split up across the 4 runways available.

How many ways are there of distributing the slots across the runways? Assume there are no restrictions on your distribution.`,
  hint: String.raw`Stars and bars: 27 stars, $4-1$ bars.`,
  sol: String.raw`$$\binom{30}{3} = \binom{30}{27} \text{ ways.}$$
We can treat this as a stars-and-bars problem, with 27 stars (the plane landing slots) and $(4-1) = 3$ bars separating the 4 runways. Thus, there are $\binom{27+3}{3}$ ways to arrange 27 stars and 3 bars, and each arrangement corresponds to exactly 1 way of distributing the plane landing slots between the runways.` });
Q("counting", "Quiz 7 (11am) 1(d)", { ctx: CTX_COUNT,
  stem: String.raw`Six distinct volunteers are assigned to three stations: setup, check-in, and cleanup. Each station receives exactly two volunteers, and every volunteer is assigned once. Order within each station does not matter. How many assignments are possible?`,
  hint: String.raw`Fill the stations one at a time. The stations are labeled, so you do not divide by $3!$.`,
  sol: String.raw`Choose two volunteers for setup in $\binom{6}{2}$ ways, then two of the remaining four for check-in in $\binom{4}{2}$ ways. The last two go to cleanup. Each assignment determines one setup pair and one check-in pair, so the answer is $$\binom{6}{2}\binom{4}{2}.$$ Skills: successive choices and combinations.` });
Q("counting", "Quiz 7 (11am) 1(e)", { ctx: CTX_COUNT,
  stem: String.raw`6 students, including Aneesh and Cadence, are giving presentations. How many presentation orders are possible if Aneesh and Cadence cannot present consecutively?`,
  hint: String.raw`Same pattern as "cannot sit next to each other": total minus block arrangements.`,
  sol: String.raw`There are $6!$ total arrangements. Treating Aneesh and Cadence as one block gives $5! \cdot 2$ arrangements where they present consecutively. Subtracting these from the total, the number of valid arrangements is $$6! - 5! \cdot 2.$$` });

// ---- Version 1pm ----
Q("counting", "Quiz 7 (1pm) 1(a)", { ctx: CTX_COUNT,
  stem: String.raw`You are choosing an outfit consisting of one shirt, one pair of pants, and one pair of shoes. You have 7 different shirts, 3 different pairs of pants, and 4 different pairs of shoes. How many different outfits can you make?`,
  hint: String.raw`First rule of counting.`,
  sol: String.raw`There are 7 choices for the shirt, 3 choices for the pair of pants, and 4 choices for the pair of shoes. By the First Rule of Counting, the total number of possibilities is $$7 \times 3 \times 4 = 84.$$` });
Q("counting", "Quiz 7 (1pm) 1(b)", { ctx: CTX_COUNT,
  stem: String.raw`How many different anagrams of the word "PROBABILITY" are there?`,
  hint: String.raw`11 letters. Look for every repeated letter (there are two that repeat).`,
  sol: String.raw`$\dfrac{11!}{2!\,2!}$ different anagrams.

There are 11 letters in "PROBABILITY", so there are $11!$ ways to rearrange the letters. To account for duplicate B's, we divide by $2!$ since there are $2!$ ways to permute the B's and still yield the same anagram. Similarly, we divide by another factor of $2!$ to account for the duplicate I's.` });
Q("counting", "Quiz 7 (1pm) 1(c)", { ctx: CTX_COUNT,
  stem: String.raw`Berkeley is building its own Hollywood Walk of Fame. The city has purchased 50 indistinguishable gold stars, and they plan to install them across 5 city blocks on Shattuck Ave, from Cheeseboard to Victory Point Cafe.

If we only care about the final count of stars on each block, how many ways are there of distributing the 50 stars across the 5 city blocks? Assume there are no restrictions on your distribution.`,
  hint: String.raw`50 stars, 4 bars.`,
  sol: String.raw`$$\binom{54}{4} = \binom{54}{50} \text{ ways.}$$
We can treat this as a stars-and-bars problem, with 50 stars (the gold stars) and $(5-1) = 4$ bars separating the 5 city blocks. Thus, there are $\binom{50+4}{4}$ ways to arrange 50 stars and 4 bars, and each arrangement corresponds to exactly 1 way of distributing the gold stars between the city blocks.` });
Q("counting", "Quiz 7 (1pm) 1(d)", { ctx: CTX_COUNT,
  stem: String.raw`A binary string has eight bits. Its first and last bits are 0 and 1, in either order. Among its six middle bits, exactly two are 1. How many such strings are there?`,
  hint: String.raw`Handle the endpoints and the middle as two independent stages and multiply.`,
  sol: String.raw`Choose the endpoint order, $(0,1)$ or $(1,0)$, in 2 ways. Choose the two positions containing 1 among the six middle positions in $\binom{6}{2}$ ways; all other middle bits are 0. Thus there are $$2\binom{6}{2}$$ strings. Skills: choosing positions and multiplying choices.` });
Q("counting", "Quiz 7 (1pm) 1(e)", { ctx: CTX_COUNT,
  stem: String.raw`8 students, including Ethelyn and Gary, give presentations. How many presentation orders are possible if Ethelyn must present after Gary?`,
  hint: String.raw`Pair each order with the one where Ethelyn and Gary swap places. What does that bijection tell you?`,
  sol: String.raw`There are $8!$ total arrangements. By symmetry, half of the arrangements have Ethelyn presenting after Gary, and the other half have Gary presenting after Ethelyn. Thus, the number of valid arrangements is $$\frac{8!}{2}.$$` });
