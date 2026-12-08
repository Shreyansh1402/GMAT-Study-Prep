/* ================= LESSONS ================= */
Object.assign(LESSONS,{
'number-properties':`
<h3>What the GMAT tests</h3><p>Number properties questions are about whole numbers: what divides what, what is left over, and how even, odd, prime and composite numbers behave. You rarely need long arithmetic. You need a few rules and the habit of breaking numbers into primes.</p>
<h3>Core ideas</h3>
<ul><li><b>Factor and multiple.</b> 3 is a factor of 12; 12 is a multiple of 3. Factors are few and small; multiples are many and large.</li>
<li><b>Prime number.</b> A number greater than 1 whose only factors are 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 … Note that 1 is not prime and 2 is the only even prime.</li>
<li><b>Prime factorization.</b> Every integer greater than 1 is a product of primes in exactly one way: 360 = 2³ × 3² × 5. This is the single most useful tool in the topic.</li>
<li><b>GCD and LCM.</b> The GCD takes the <i>lowest</i> power of each shared prime; the LCM takes the <i>highest</i> power of every prime that appears. Also GCD × LCM = product of the two numbers.</li>
<li><b>Number of factors.</b> If n = p<sup>a</sup> × q<sup>b</sup> × r<sup>c</sup>, it has (a + 1)(b + 1)(c + 1) positive factors.</li>
<li><b>Even and odd.</b> even ± even = even; odd ± odd = even; even ± odd = odd. A product is even if <i>any</i> factor is even, and odd only if <i>every</i> factor is odd.</li>
<li><b>Remainders.</b> "n leaves remainder r when divided by d" means n = dq + r with 0 ≤ r &lt; d. Remainders can be added and multiplied, then reduced again.</li>
<li><b>Units digits</b> of powers repeat in cycles of at most 4. Find the cycle, then divide the exponent by the cycle length.</li>
<li><b>Factorials.</b> The number of times a prime p divides n! is ⌊n/p⌋ + ⌊n/p²⌋ + ⌊n/p³⌋ + … Trailing zeros of n! = the count of 5s.</li></ul>
<h3>Divisibility shortcuts</h3>
<table class="mini"><tr><th>By</th><th>Test</th></tr><tr><td>2</td><td>last digit even</td></tr><tr><td>3</td><td>digit sum divisible by 3</td></tr><tr><td>4</td><td>last two digits divisible by 4</td></tr><tr><td>5</td><td>last digit 0 or 5</td></tr><tr><td>6</td><td>divisible by 2 and by 3</td></tr><tr><td>8</td><td>last three digits divisible by 8</td></tr><tr><td>9</td><td>digit sum divisible by 9</td></tr></table>
<h3>Worked example</h3><div class="ex"><p><b>If n is a positive integer and n² is divisible by 72, what is the largest integer that must divide n?</b></p><p>72 = 2³ × 3². In a perfect square every prime has an even exponent, so n² must contain at least 2⁴ × 3². Therefore n contains at least 2² × 3 = 12. The answer is 12, not 72 and not 6.</p></div>
<h3>Common traps</h3><ul><li>Treating 1 as prime, or forgetting that 2 is prime.</li><li>Forgetting 0 is even, and that 0 is a multiple of every integer.</li><li>Counting "between a and b inclusive" without the + 1.</li><li>Assuming "divisible by a and by b" means "divisible by a × b". It means divisible by the LCM.</li></ul>`,
'percents':`
<h3>What the GMAT tests</h3><p>Percent questions are really questions about <b>which number is the base</b>. Almost every wrong answer comes from taking a percent of the wrong quantity.</p>
<h3>Core ideas</h3>
<ul><li><b>Percent means "per hundred".</b> 35% = 35/100 = 0.35. "Of" means multiply.</li>
<li><b>Multipliers.</b> Increase by 20% → multiply by 1.20. Decrease by 20% → multiply by 0.80. Learn to think in multipliers; they make chains of changes easy.</li>
<li><b>Percent change</b> = (new − old) ÷ <u>old</u> × 100.</li>
<li><b>Successive changes multiply.</b> +20% then −20% is 1.2 × 0.8 = 0.96, a 4% decrease, not zero.</li>
<li><b>Reverse percent.</b> If a price after a 25% increase is $250, the original is 250 ÷ 1.25 = $200. Never subtract 25% of 250.</li>
<li><b>Percent greater vs percent less.</b> If A is 25% more than B, then B is 20% less than A, because the base changed from B to A.</li>
<li><b>Fractions of a remainder.</b> "Spends 1/3, then 1/4 of what is left" leaves (2/3)(3/4) = 1/2.</li></ul>
<h3>Fraction–percent equivalents to memorize</h3>
<table class="mini"><tr><td>1/2 = 50%</td><td>1/3 ≈ 33.3%</td><td>1/4 = 25%</td><td>1/5 = 20%</td></tr><tr><td>1/6 ≈ 16.7%</td><td>1/8 = 12.5%</td><td>1/9 ≈ 11.1%</td><td>1/10 = 10%</td></tr><tr><td>2/3 ≈ 66.7%</td><td>3/4 = 75%</td><td>3/8 = 37.5%</td><td>5/8 = 62.5%</td></tr></table>
<h3>Method</h3><ol><li>When no actual amounts are given, <b>pick 100</b> as the starting value.</li><li>Write every change as a multiplier.</li><li>Before answering, ask: "percent <i>of what</i>?"</li></ol>
<h3>Worked example</h3><div class="ex"><p><b>A shirt's price is raised 25% and the new price is then reduced 20%. How does the final price compare with the original?</b></p><p>1.25 × 0.80 = 1.00. The final price equals the original. (Check with $100: up to $125, then 20% of 125 = $25 off.)</p></div>`,
'ratios':`
<h3>What the GMAT tests</h3><p>A ratio compares parts. It tells you relative sizes, not actual amounts, until one real number is supplied.</p>
<h3>Core ideas</h3>
<ul><li><b>The unknown multiplier.</b> A ratio of 3:5 means the quantities are 3x and 5x. Almost every ratio problem is solved by finding x.</li>
<li><b>Part to whole.</b> If boys:girls = 3:5, boys are 3/8 of the group, not 3/5.</li>
<li><b>Combining ratios.</b> To join A:B and B:C, make the B terms equal first.</li>
<li><b>Direct proportion.</b> y/x stays constant (cost and quantity). <b>Inverse proportion.</b> x × y stays constant (workers and days, speed and time for a fixed distance).</li>
<li><b>Mixtures.</b> Track the amount of the pure ingredient: concentration × volume. Amounts add; percents do not.</li>
<li><b>Weighted average (alligation).</b> When two solutions are mixed, the quantities are in the inverse ratio of the distances of their concentrations from the final concentration.</li></ul>
<h3>Worked example</h3><div class="ex"><p><b>A 20% solution is mixed with a 50% solution to give a 30% solution. In what ratio were they mixed?</b></p><p>Distances from 30: the weak one is 10 away, the strong one is 20 away. Quantities are in the opposite ratio: weak : strong = 20 : 10 = 2 : 1.</p></div>
<h3>Common traps</h3><ul><li>Adding or subtracting the same number to both terms of a ratio and assuming the ratio is unchanged. It is not; only multiplying keeps a ratio.</li><li>Averaging two concentrations when the volumes differ.</li><li>Using direct proportion when more of one thing means less of the other.</li></ul>`,
'exponents':`
<h3>Rules of exponents</h3>
<table class="mini"><tr><th>Rule</th><th>Example</th></tr><tr><td>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></td><td>2³ × 2⁴ = 2⁷</td></tr><tr><td>a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup></td><td>5⁶ ÷ 5² = 5⁴</td></tr><tr><td>(a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup></td><td>(3²)⁴ = 3⁸</td></tr><tr><td>(ab)<sup>n</sup> = a<sup>n</sup>b<sup>n</sup></td><td>6³ = 2³ × 3³</td></tr><tr><td>a⁰ = 1 (a ≠ 0)</td><td>7⁰ = 1</td></tr><tr><td>a<sup>−n</sup> = 1/a<sup>n</sup></td><td>2<sup>−3</sup> = 1/8</td></tr><tr><td>a<sup>m/n</sup> = (ⁿ√a)<sup>m</sup></td><td>8<sup>2/3</sup> = 2² = 4</td></tr></table>
<h3>Key habits</h3>
<ul><li><b>Make the bases match.</b> To solve 4<sup>x</sup> = 8, write both as powers of 2: 2<sup>2x</sup> = 2³, so x = 3/2.</li>
<li><b>You cannot add exponents when adding powers.</b> 2⁵ + 2⁵ is not 2¹⁰. It is 2 × 2⁵ = 2⁶. With sums, factor out the smallest power.</li>
<li><b>Roots.</b> √(ab) = √a × √b, but √(a + b) is <u>not</u> √a + √b. Simplify by pulling out perfect squares: √72 = √36 × √2 = 6√2.</li>
<li><b>√x means the non-negative root.</b> √9 = 3 only. But the equation x² = 9 has two solutions, 3 and −3.</li>
<li><b>Signs.</b> A negative base to an even power is positive; to an odd power, negative. (−2)⁴ = 16 but −2⁴ = −16.</li>
<li><b>Between 0 and 1</b> powers shrink: (1/2)² = 1/4, and roots grow: √(1/4) = 1/2.</li></ul>
<h3>Worked example</h3><div class="ex"><p><b>If 3<sup>x</sup> + 3<sup>x+2</sup> = 270, what is x?</b></p><p>Factor out 3<sup>x</sup>: 3<sup>x</sup>(1 + 9) = 270, so 3<sup>x</sup> = 27 and x = 3.</p></div>
<h3>Powers worth knowing</h3><p>2¹⁰ = 1,024; 3⁴ = 81; 3⁵ = 243; 5³ = 125; 5⁴ = 625; squares up to 20² = 400; √2 ≈ 1.41; √3 ≈ 1.73.</p>`,
'algebra':`
<h3>Linear equations</h3><p>Do the same thing to both sides until the variable stands alone. With two unknowns you need two <i>different</i> equations. Use <b>substitution</b> (solve one equation for a variable and plug it into the other) or <b>elimination</b> (add or subtract the equations so a variable disappears).</p>
<p>Often the GMAT asks for a combination such as x + y. Look first for a way to get it directly by adding or subtracting the equations.</p>
<h3>Inequalities</h3>
<ul><li>Treat them like equations with one extra rule: <b>multiplying or dividing by a negative number reverses the sign.</b></li>
<li>Never multiply or divide an inequality by a variable unless you know its sign.</li>
<li>You may add two inequalities that point the same way. You may not subtract them.</li></ul>
<h3>Absolute value</h3>
<ul><li>|x − a| is the <b>distance</b> between x and a on the number line.</li>
<li>|x − a| = b → x = a + b or x = a − b.</li>
<li>|x − a| &lt; b → a − b &lt; x &lt; a + b (within b of a).</li>
<li>|x − a| &gt; b → x &lt; a − b or x &gt; a + b (farther than b from a).</li></ul>
<h3>Translating words</h3>
<table class="mini"><tr><th>Words</th><th>Algebra</th></tr><tr><td>5 more than x</td><td>x + 5</td></tr><tr><td>5 less than x</td><td>x − 5 (not 5 − x)</td></tr><tr><td>twice as many A as B</td><td>A = 2B</td></tr><tr><td>x is 30% of y</td><td>x = 0.3y</td></tr><tr><td>consecutive integers</td><td>n, n + 1, n + 2</td></tr><tr><td>two-digit number with digits t, u</td><td>10t + u</td></tr></table>
<h3>Two test-day strategies</h3>
<ul><li><b>Backsolving.</b> When the answer choices are numbers, plug them into the problem. Start with the middle value.</li>
<li><b>Picking numbers.</b> When the choices contain variables, choose simple values (2, 3, 5), compute the target, and see which choice matches.</li></ul>
<h3>Worked example</h3><div class="ex"><p><b>If 3x + 2y = 19 and 2x + 3y = 21, what is x + y?</b></p><p>Add the equations: 5x + 5y = 40, so x + y = 8. No need to find x and y separately.</p></div>`,
'quadratics':`
<h3>Quadratics</h3>
<ul><li><b>Factoring.</b> For x² + bx + c = 0, find two numbers that multiply to c and add to b. x² − 7x + 12 = (x − 3)(x − 4), so x = 3 or 4.</li>
<li><b>Three identities to recognize instantly:</b> (a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; a² − b² = (a + b)(a − b).</li>
<li><b>Sum and product of roots.</b> For x² − Sx + P = 0, the roots add to S and multiply to P.</li>
<li><b>Never divide by a variable.</b> From x² = 5x, do not cancel x; write x² − 5x = 0, so x(x − 5) = 0 and x = 0 or 5.</li>
<li><b>Maximum and minimum.</b> A parabola y = ax² + bx + c turns at x = −b/(2a), which is halfway between its two zeros. It is a minimum if a &gt; 0 and a maximum if a &lt; 0.</li></ul>
<h3>Functions</h3><p>f(x) is a rule. f(3) means "replace x with 3". For f(g(x)), work from the inside out. Order matters: f(g(x)) and g(f(x)) are usually different.</p>
<h3>Sequences</h3>
<ul><li><b>Arithmetic</b> (add d each time): a<sub>n</sub> = a<sub>1</sub> + (n − 1)d. Sum = n × (first + last) ÷ 2.</li>
<li><b>Geometric</b> (multiply by r each time): a<sub>n</sub> = a<sub>1</sub> × r<sup>n−1</sup>.</li>
<li><b>Recursive</b> rules give each term from the one before. Write out the first few terms and look for a pattern.</li></ul>
<h3>Worked example</h3><div class="ex"><p><b>If x + y = 10 and xy = 21, what is x² + y²?</b></p><p>(x + y)² = x² + 2xy + y², so x² + y² = 100 − 42 = 58.</p></div>`,
'rates':`
<h3>One formula</h3><p><b>Amount = Rate × Time.</b> For travel: Distance = Speed × Time. For work: Work done = Rate × Time, where the rate is "jobs per hour".</p>
<h3>Speed problems</h3>
<ul><li><b>Average speed = total distance ÷ total time.</b> It is not the average of the speeds. For equal distances at speeds a and b, it is 2ab/(a + b).</li>
<li><b>Moving toward each other or apart:</b> add the speeds. <b>Chasing:</b> subtract the speeds.</li>
<li><b>Boats.</b> Downstream speed = boat + current. Upstream speed = boat − current.</li>
<li><b>Units.</b> Convert minutes to hours before using km/h. 45 minutes = 3/4 hour.</li></ul>
<h3>Work problems</h3>
<ul><li>If a job takes t hours, the rate is 1/t of the job per hour.</li>
<li><b>Add rates, never times.</b> A in 6 h and B in 3 h: 1/6 + 1/3 = 1/2, so together they need 2 h.</li>
<li>Working against each other (a pipe filling, a drain emptying): subtract the rates.</li>
<li>Shortcut for two workers: time together = ab/(a + b).</li></ul>
<h3>Organize with a table</h3>
<table class="mini"><tr><th></th><th>Rate</th><th>Time</th><th>Distance / Work</th></tr><tr><th>Part 1</th><td></td><td></td><td></td></tr><tr><th>Part 2</th><td></td><td></td><td></td></tr><tr><th>Total</th><td></td><td></td><td></td></tr></table>
<p>Fill in what you know; each row obeys Rate × Time = Amount. Times and distances add down the columns; rates do not.</p>
<h3>Worked example</h3><div class="ex"><p><b>A car travels 120 km at 60 km/h and returns at 40 km/h. What is its average speed?</b></p><p>Times: 2 h and 3 h. Total 240 km in 5 h = 48 km/h. (Not 50.)</p></div>`,
'profit-interest':`
<h3>Profit and loss</h3>
<ul><li>Profit = selling price − cost. <b>Profit percent is measured on cost</b> unless stated otherwise.</li>
<li>Selling price = cost × (1 + profit%). To find cost from the selling price, <b>divide</b> by that multiplier.</li>
<li><b>Markup and discount.</b> Marked price = cost × (1 + markup). Selling price = marked price × (1 − discount). The two percents use different bases, so they do not simply subtract.</li>
<li><b>Same selling price, +p% and −p%:</b> always an overall loss of p²/100 percent.</li></ul>
<h3>Simple interest</h3><p>Interest = Principal × rate × time. The same amount is earned every year.</p>
<h3>Compound interest</h3><p>Amount = P(1 + r/n)<sup>nt</sup>, where n is the number of times interest is added per year. Each period's interest is calculated on the new, larger balance.</p>
<ul><li>Annual compounding, 2 years at 10%: multiply by 1.1 twice (× 1.21).</li>
<li>Semiannual compounding at 10%: 5% each half-year, so × 1.05 twice per year.</li>
<li>For 2 years, compound interest exceeds simple interest by P × r² (with r as a decimal).</li>
<li><b>Rule of 72.</b> Money doubles in about 72 ÷ (rate in percent) years.</li></ul>
<h3>Worked example</h3><div class="ex"><p><b>A shop marks goods 40% above cost and gives a 25% discount. What is its profit percent?</b></p><p>Cost 100 → marked 140 → sold at 140 × 0.75 = 105. Profit 5%.</p></div>`,
'statistics':`
<h3>The measures</h3>
<ul><li><b>Mean (average)</b> = sum ÷ count. The most useful form is <b>sum = mean × count</b>.</li>
<li><b>Median</b> = middle value of the sorted list (average of the two middle values when the count is even).</li>
<li><b>Mode</b> = most frequent value. <b>Range</b> = greatest − least.</li>
<li><b>Standard deviation</b> measures how spread out values are around the mean.</li></ul>
<h3>Working with averages</h3>
<ul><li>When a value is added or removed, compare sums before and after.</li>
<li><b>Weighted average:</b> the combined average lies between the group averages, closer to the larger group.</li>
<li><b>Evenly spaced sets</b> (consecutive integers, multiples): mean = median = (first + last) ÷ 2.</li>
<li><b>Balance idea.</b> Values above the mean and values below it balance. If the mean of five scores is 80 and four of them total 12 points above 80, the fifth must be 12 below: 68.</li></ul>
<h3>Standard deviation without calculating</h3>
<ul><li>Adding the same number to every value: SD unchanged.</li>
<li>Multiplying every value by k: SD is multiplied by |k|.</li>
<li>Values clustered near the mean → small SD. All values equal → SD = 0.</li>
<li>Adding a value equal to the mean lowers the SD slightly; adding a value far from the mean raises it.</li></ul>
<p>To compute it: find the mean, find each distance from the mean, square the distances, average the squares, take the square root.</p>
<h3>Worked example</h3><div class="ex"><p><b>The average of 5 numbers is 12. If one number is removed, the average of the rest is 10. What number was removed?</b></p><p>Sum before: 60. Sum after: 40. Removed: 20.</p></div>`,
'sets':`
<h3>Two overlapping groups</h3>
<p><b>Total = Group A + Group B − Both + Neither.</b></p>
<p>"Both" is subtracted because those members were counted twice. When a question separates two yes/no characteristics (male/female and pass/fail), use a <b>double-set table</b>: fill in the known cells and every row and column must add up.</p>
<table class="mini"><tr><th></th><th>B</th><th>Not B</th><th>Total</th></tr><tr><th>A</th><td>both</td><td>A only</td><td>all A</td></tr><tr><th>Not A</th><td>B only</td><td>neither</td><td>all not A</td></tr><tr><th>Total</th><td>all B</td><td>all not B</td><td>everyone</td></tr></table>
<h3>Three overlapping groups</h3>
<ul><li>When pairwise overlaps are given <i>including</i> those in all three:<br><b>At least one = A + B + C − (A∩B) − (B∩C) − (A∩C) + (all three)</b></li>
<li>When "exactly two" is given:<br><b>At least one = A + B + C − (exactly two) − 2 × (all three)</b></li></ul>
<p>Read carefully whether "both A and B" includes people who are also in C. Usually it does.</p>
<h3>Greatest and least overlap</h3>
<ul><li>Least possible overlap of two groups = A% + B% − 100% (or 0 if that is negative).</li>
<li>Greatest possible overlap = the smaller group.</li></ul>
<h3>Worked example</h3><div class="ex"><p><b>Of 50 students, 30 study French, 25 study German and 8 study neither. How many study both?</b></p><p>50 − 8 = 42 study at least one. 30 + 25 = 55. The extra 13 were counted twice, so 13 study both.</p></div>`,
'counting-probability':`
<h3>Counting</h3>
<ul><li><b>Multiplication principle.</b> If one choice can be made in m ways and the next in n ways, together there are m × n ways.</li>
<li><b>Does order matter?</b> Ranked positions, codes, seating → <b>permutations</b>. Committees, teams, hands of cards → <b>combinations</b>.</li>
<li>Arrangements of n different objects: n!</li>
<li>Choosing r from n when order does not matter: C(n, r) = n! / (r!(n − r)!). Quick way: C(8, 3) = (8 × 7 × 6) / (3 × 2 × 1) = 56.</li>
<li><b>Repeated letters.</b> Divide n! by the factorial of each repeat count.</li>
<li><b>Restrictions.</b> "Must be together": glue the items into one block. "Must not be together" or "at least one": count everything and subtract the unwanted cases.</li></ul>
<h3>Probability</h3>
<ul><li>Probability = favorable outcomes ÷ total equally likely outcomes. It is always between 0 and 1.</li>
<li><b>AND</b> (both happen): multiply. Without replacement, adjust the second probability.</li>
<li><b>OR</b> (either happens): add, then subtract the overlap. P(A or B) = P(A) + P(B) − P(A and B).</li>
<li><b>At least one</b> = 1 − P(none). This is the most valuable shortcut in the topic.</li>
<li>Exactly k successes in n coin tosses: C(n, k) ÷ 2<sup>n</sup>.</li></ul>
<h3>Worked example</h3><div class="ex"><p><b>Three fair coins are tossed. What is the probability of at least one head?</b></p><p>P(no heads) = (1/2)³ = 1/8. So P(at least one head) = 7/8.</p></div>
<h3>Common traps</h3><ul><li>Using combinations when positions are distinct, or permutations when they are not.</li><li>"Pick one of the required type, then fill the rest freely" double-counts. Use the subtraction method.</li><li>Forgetting that (2, 5) and (5, 2) are different outcomes for two dice.</li></ul>`,
'critical-reasoning':`
<h3>The structure of every argument</h3>
<p><b>Evidence (premises) + Assumption (unstated) → Conclusion.</b> Your first job on every question is to find the conclusion: the claim the author wants you to accept. Signal words: <i>therefore, thus, so, concludes that, predicts that</i>. The rest is evidence. The <b>gap</b> between evidence and conclusion is where every answer lives.</p>
<h3>Question types</h3>
<table class="mini"><tr><th>Type</th><th>What the right answer does</th></tr><tr><td>Assumption</td><td>States something the argument needs. Test: negate it. If the argument collapses, it is the assumption.</td></tr><tr><td>Weaken</td><td>Makes the conclusion less likely, usually by attacking the assumption or offering another explanation.</td></tr><tr><td>Strengthen</td><td>Makes the conclusion more likely, usually by supporting the assumption or ruling out another explanation.</td></tr><tr><td>Evaluate</td><td>Asks a question whose answer would help decide whether the argument holds.</td></tr><tr><td>Inference</td><td>Must be true given the statements. Choose the most modest, provable choice.</td></tr><tr><td>Explain a paradox</td><td>Shows how two facts that seem to conflict can both be true.</td></tr><tr><td>Boldface / method</td><td>Describes the role each part plays (evidence, conclusion, counter-claim).</td></tr></table>
<h3>The five patterns that cover most arguments</h3>
<ol><li><b>Correlation → causation.</b> X and Y occur together, so X causes Y. Attack with: another cause, reversed cause (Y causes X), or coincidence. Support with: a comparison group, or ruling those out.</li>
<li><b>Plan → goal.</b> "Doing X will achieve Y." Ask: will people respond as expected? Are there side effects that cancel the gain?</li>
<li><b>Sample → population.</b> Is the sample typical? Is it large enough?</li>
<li><b>Numbers vs. rates.</b> A larger number is not a larger percentage, and the reverse. Check what the total is.</li>
<li><b>Analogy.</b> What worked there will work here. Are the two cases alike in the ways that matter?</li></ol>
<h3>Method</h3>
<ol><li>Read the question first so you know your task.</li><li>Read the argument. Mark the conclusion.</li><li>State the gap in your own words before looking at the choices.</li><li>Eliminate. Wrong answers are usually <b>out of scope</b> (true but irrelevant), <b>opposite</b> (strengthens when you want to weaken), or <b>too extreme</b>.</li></ol>
<h3>Worked example</h3><div class="ex"><p><b>"Towns with more police officers have more crime. So hiring police increases crime."</b></p><p>The gap is causal direction. A weakener: towns hire more officers <i>because</i> they already have high crime. An assumption: high crime is not what leads towns to hire more police.</p></div>`,
'reading-comprehension':`
<h3>How to read a GMAT passage</h3>
<p>Read for <b>structure</b>, not for detail. In two or three minutes you want to know: what is the topic, what is the author's point, and what does each paragraph do? You can always return to the text for details, and you should.</p>
<ol><li><b>First paragraph:</b> read carefully. It usually sets up the topic and often the main point.</li>
<li><b>Each later paragraph:</b> ask "why is this here?" Support, contrast, example, objection, conclusion.</li>
<li><b>Watch turning words:</b> <i>however, but, yet, although, in contrast, nevertheless</i>. The author's real view usually follows them.</li>
<li><b>Note opinion words:</b> <i>surprisingly, unfortunately, correctly, mistaken</i>. They reveal tone.</li></ol>
<h3>Question types</h3>
<table class="mini"><tr><th>Type</th><th>How to answer</th></tr><tr><td>Main idea / primary purpose</td><td>Must cover the whole passage. Reject choices that describe one paragraph, or that go beyond the passage.</td></tr><tr><td>Detail ("According to the passage")</td><td>Go back and find it. The right answer restates the text in different words.</td></tr><tr><td>Inference ("suggests", "implies")</td><td>Must be true from the text, one small step beyond what is stated. Not a guess about the real world.</td></tr><tr><td>Function ("in order to")</td><td>Ask why the author included the detail. Read the sentence before it.</td></tr><tr><td>Tone / attitude</td><td>GMAT authors are measured. Extreme choices (outraged, ecstatic) are almost always wrong.</td></tr><tr><td>Application / strengthen / weaken</td><td>Identify the claim involved, then treat it like Critical Reasoning.</td></tr></table>
<h3>Wrong-answer patterns</h3>
<ul><li><b>Too extreme:</b> always, never, all, only, proves.</li><li><b>Out of scope:</b> sensible but not in the passage.</li><li><b>Half right:</b> first part matches, second part does not. Read every word.</li><li><b>Distortion:</b> uses the passage's words but changes the relationship (cause and effect swapped, a comparison reversed).</li><li><b>True but does not answer the question asked.</b></li></ul>
<h3>Timing</h3><p>You will see three or four passages among the 23 Verbal questions. Budget roughly 2 to 3 minutes to read and about 1 to 1.5 minutes per question.</p>
<p class="tip">In this course, each passage has six questions so that you practice every question type on it. On the exam a passage usually has three or four.</p>`,
'data-sufficiency':`
<h3>The task</h3>
<p>You are not asked for the answer. You are asked whether you <b>could</b> find a single definite answer from the information given. The five answer choices never change, so memorize them:</p>
<table class="mini"><tr><th>A</th><td>Statement (1) alone is sufficient; (2) alone is not.</td></tr><tr><th>B</th><td>Statement (2) alone is sufficient; (1) alone is not.</td></tr><tr><th>C</th><td>Both together are sufficient; neither alone is.</td></tr><tr><th>D</th><td>Each statement alone is sufficient.</td></tr><tr><th>E</th><td>Even together they are not sufficient.</td></tr></table>
<h3>The decision path</h3>
<ol><li>Read the question and any facts in it. Simplify the question if you can.</li>
<li>Test statement (1) <b>alone</b>. Forget statement (2) exists.</li>
<li>Test statement (2) <b>alone</b>. Forget statement (1).</li>
<li>Only if both failed alone, combine them.</li></ol>
<p>If (1) is sufficient the answer is A or D; if not, B, C or E. This "AD / BCE" split halves the choices immediately.</p>
<h3>Two kinds of question</h3>
<ul><li><b>Value questions</b> ("What is x?"): sufficient means exactly one value.</li>
<li><b>Yes/no questions</b> ("Is x &gt; 0?"): sufficient means always yes <i>or</i> always no. A definite "no" is sufficient.</li></ul>
<h3>Rules of thumb</h3>
<ul><li>One linear equation, one unknown: sufficient. Two unknowns need two <i>different</i> linear equations.</li>
<li>Quadratics and absolute values usually give two values: often not sufficient, unless the question restricts the sign.</li>
<li>Ratios and percents can be found without actual amounts. Actual amounts cannot be found from ratios alone.</li>
<li>To show a statement is <b>not</b> sufficient, find two allowed cases with different answers. Test 0, 1, negatives, fractions and large numbers.</li>
<li>The two statements never contradict each other.</li></ul>
<h3>Common traps</h3><ul><li>Choosing C when one statement alone was already enough.</li><li>Carrying information from statement (1) into your test of statement (2).</li><li>Ignoring a restriction in the question stem, such as "x is a positive integer".</li><li>Actually solving. Stop as soon as you know whether it can be solved.</li></ul>`,
'table-analysis':`
<h3>The format</h3><p>You see a table that can be sorted by any column, followed by three statements. For each you choose Yes/No (or True/False). <b>All three must be right to earn credit.</b></p>
<h3>Method</h3>
<ol><li>Spend 20 seconds on the column headings and units. Is a column in thousands? In percent?</li>
<li>For each statement, decide which column matters and <b>sort by it</b>.</li>
<li>Do only the arithmetic needed to decide. Estimation is usually enough.</li></ol>
<h3>What gets asked</h3>
<ul><li><b>Median.</b> Sort the column. With an even number of rows, average the two middle rows.</li>
<li><b>Mean compared with a number.</b> Instead of dividing, compare the column's sum with (number × rows).</li>
<li><b>Range.</b> Sort; subtract the bottom row from the top.</li>
<li><b>Counts and proportions.</b> "More than half of the stores…" Sort and count.</li>
<li><b>Ratios across two columns.</b> Revenue per employee, density. Compare fractions by cross-multiplying instead of dividing.</li>
<li><b>Share of a total.</b> Part ÷ column sum.</li>
<li><b>Relationships.</b> "Stores with higher X tend to have higher Y." Sort by X and see whether Y generally rises.</li></ul>
<p class="tip">An on-screen calculator is available in the Data Insights section. Use it for awkward divisions, but estimate first; often you will not need it.</p>`,
'graphics':`
<h3>The format</h3><p>A chart (bar, line, scatter, pie, bubble or a less familiar type) with one or two statements containing drop-down blanks. Both blanks must be right.</p>
<h3>Method</h3>
<ol><li><b>Read the title, both axes, the units and the legend before the question.</b> Most errors are misread axes.</li>
<li>Read the statement and the drop-down options. The options tell you how precise you need to be.</li>
<li>Read values off the chart, using gridlines. A point halfway between 40 and 50 is 45.</li>
<li>Compute or estimate, then choose the closest option.</li></ol>
<h3>Skills that recur</h3>
<ul><li><b>Percent greater / less.</b> Divide the difference by the value after "than".</li>
<li><b>Greatest change.</b> Look for the steepest segment or the largest gap between neighboring bars.</li>
<li><b>Average and median</b> of plotted values.</li>
<li><b>Scatterplots.</b> Rising cloud = positive relationship; falling = negative; no pattern = none. A trend line's slope is rise ÷ run.</li>
<li><b>Two series.</b> Compare them point by point; find where they cross and where the gap is largest.</li></ul>
<h3>Common traps</h3><ul><li>An axis that does not start at zero exaggerates differences.</li><li>Units in thousands or millions.</li><li>Confusing "percent of" with "percent greater than": 150 is 150% of 100 but 50% greater than 100.</li></ul>`,
'two-part':`
<h3>The format</h3><p>One problem, two questions answered from the same list of options, shown as two columns. You choose one row in each column, and <b>both must be correct</b>. The same row may sometimes be the answer to both.</p>
<h3>Quantitative two-part questions</h3>
<ul><li>Usually two unknowns linked by one or two conditions. Write the equations first.</li>
<li>If the conditions fix both values, solve as usual.</li>
<li>If there are more unknowns than equations, the options do the work: <b>test pairs of options</b> against the condition.</li></ul>
<h3>Verbal two-part questions</h3>
<ul><li>Typically "one statement that strengthens and one that weakens", or "an assumption and a conclusion".</li>
<li>Treat each column as its own Critical Reasoning question. Find the conclusion and the gap, then sort each option: helps, hurts, or irrelevant.</li></ul>
<h3>Method</h3>
<ol><li>Read the column headings before anything else, so you know the two targets.</li><li>Decide whether the two answers depend on each other. If they do, solve them as a pair.</li><li>Check your two choices together against every condition in the prompt.</li></ol>
<p class="tip">Do not rush the second column. Most errors are a correct first answer paired with a careless second one.</p>`,
'multi-source':`
<h3>The format</h3><p>Two or three tabs of information (an email, a policy, a table, a chart) and several questions about them. Some questions are ordinary multiple choice; others give three Yes/No statements that must all be right.</p>
<h3>Method</h3>
<ol><li><b>Map the sources first.</b> For each tab note in a few words what it contains: "Tab 1: rules. Tab 2: data. Tab 3: change to the rules." Do not memorize details.</li>
<li>For each statement, decide which tabs you need. Many need two.</li>
<li>Apply rules literally and in order. Words such as <i>at least, more than, only if, both, after</i> decide the answer.</li>
<li>"Can be concluded" means it must follow from the sources. If the sources do not say, the answer is No.</li></ol>
<h3>What makes these hard</h3>
<ul><li><b>Conditions with "and".</b> Every condition must hold. One failure means the rule does not apply.</li>
<li><b>Thresholds.</b> "More than 15" excludes exactly 15; "at least 15" includes it.</li>
<li><b>Order of operations in a rule.</b> Is a fee added before or after a discount?</li>
<li><b>A later source changing an earlier one.</b> An email may update a policy. Note which period each rule applies to.</li></ul>
<h3>Timing</h3><p>Reading the tabs is an investment that pays for several questions. Spend up to two minutes on the first read, then about a minute and a half per question.</p>`
});
