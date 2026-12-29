---
title: "Radicals and Rational Exponents on the SAT, Worked Step by Step"
description: "Move between roots and fractional exponents, simplify radicals and spot extraneous solutions, with four worked SAT-style questions and checks."
published: 2026-12-09
updated: 2026-12-29
tool: math
draft: false
---

A root and a fractional exponent are two ways of writing the same thing. Once you can switch between them, many awkward-looking expressions turn into ordinary exponent arithmetic.

## The translation

The denominator of the exponent names the root, and the numerator names the power:

<code>a^(m/n) = (ⁿ√a)^m</code>

So <code>9^(1/2)</code> is <code>√9 = 3</code>, and <code>27^(2/3)</code> means take the cube root of <code>27</code>, which is <code>3</code>, then square it to get <code>9</code>. Taking the root first keeps the numbers small.

A negative exponent means a reciprocal, not a negative value.

## Worked question 1: evaluate

What is the value of <code>16^(−3/4)</code>?

A) <code>−12</code> B) <code>−8</code> C) <code>1/8</code> D) <code>8</code>

The fourth root of <code>16</code> is <code>2</code>. Cubed, that is <code>8</code>. The negative sign inverts it: **1/8, choice C**. Choice B treats the minus sign as belonging to the answer, and D ignores it.

## Worked question 2: combine different roots

For <code>x &gt; 0</code>, which expression equals <code>√x · ∛x</code>?

Rewrite both: <code>x^(1/2) · x^(1/3)</code>. Same base, so add the exponents: <code>1/2 + 1/3 = 5/6</code>. The result is <code>x^(5/6)</code>, the sixth root of <code>x</code> to the fifth. Multiplying the exponents would give <code>x^(1/6)</code>, which is the rule for a power of a power, not a product.

## Simplifying a square root

Pull out perfect squares. For <code>x ≥ 0</code>:

<code>√(50x³) = √(25x² · 2x) = 5x√(2x)</code>

The condition on <code>x</code> matters. Without it, <code>√(x²)</code> equals <code>|x|</code>, not <code>x</code>.

Radicals add only when the part under the root matches. <code>√8 + √18</code> becomes <code>2√2 + 3√2 = 5√2</code>. It is not <code>√26</code>.

## Worked question 3: make the bases match

If <code>8^x = 4^(x + 2)</code>, what is <code>x</code>?

Both bases are powers of <code>2</code>: <code>2^(3x) = 2^(2x + 4)</code>. Equal bases force equal exponents, so <code>3x = 2x + 4</code> and <code>x = 4</code>. Check: <code>8^4</code> and <code>4^6</code> are both <code>4096</code>.

## Worked question 4: the solution that is not one

Solve <code>√(2x + 3) = x</code>.

Square both sides: <code>2x + 3 = x²</code>, so <code>x² − 2x − 3 = 0</code> and <code>(x − 3)(x + 1) = 0</code>. That offers <code>3</code> and <code>−1</code>. Put each back into the original. For <code>3</code>: <code>√9 = 3</code>, true. For <code>−1</code>: <code>√1 = 1</code>, which is not <code>−1</code>. **Only 3 is a solution.**

Squaring can create false answers because it erases the difference between a number and its negative. The radical sign means the non-negative root, so any candidate that makes the other side negative is out.

## Quick reference

<div class="table-wrap"><table>
<thead><tr><th>Expression</th><th>Equals</th><th>Condition</th></tr></thead>
<tbody>
<tr><td>x^(1/n)</td><td>ⁿ√x</td><td>x ≥ 0 when n is even</td></tr>
<tr><td>x^(−a)</td><td>1 / x^a</td><td>x ≠ 0</td></tr>
<tr><td>√(ab)</td><td>√a · √b</td><td>a, b ≥ 0</td></tr>
<tr><td>(x^a)^b</td><td>x^(ab)</td><td>x &gt; 0</td></tr>
</tbody></table></div>

## Test with a number

When the choices are expressions, choose an easy value such as <code>x = 64</code>, which has a clean square root and cube root. Evaluate the question and each option. In question 2, <code>8 × 4 = 32</code> and <code>64^(5/6) = 2^5 = 32</code>.

## Finding the unknown exponent

A frequent variation hides the exponent inside an equivalence: for which value of <code>k</code> is <code>∛(x⁵) · x = x^k</code>, where <code>x &gt; 0</code>? Rewrite the root as <code>x^(5/3)</code>, then add the exponent of the lone <code>x</code>, which is <code>1</code>. The total is <code>5/3 + 3/3 = 8/3</code>. The usual slip is to forget that a bare <code>x</code> carries an exponent of one. These answers may be typed in as fractions, so there is no need to convert to a decimal and risk rounding.

More drill is in the [equivalent expressions question set](/sat/math/exponents-and-equivalent-expressions/). For exponents that describe change over time, read [exponential models](/guides/sat-math-practice-exponential-functions-traps/).

## Three more to try

**A.** Write <code>125^(2/3)</code> as a whole number.
The cube root of <code>125</code> is <code>5</code>, and <code>5² = 25</code>.

**B.** For <code>y &gt; 0</code>, simplify <code>y^(3/4) / y^(1/4)</code>.
Dividing powers subtracts exponents: <code>3/4 − 1/4 = 1/2</code>, so the result is <code>√y</code>.

**C.** Solve <code>√(x − 1) + 4 = 9</code>.
Isolate the radical before squaring: <code>√(x − 1) = 5</code>, so <code>x − 1 = 25</code> and <code>x = 26</code>. Squaring the original equation as it stands would leave a radical behind in the cross term.

## An equation with no solution

Look at <code>√(x + 7) = −2</code>. The left side is a square root, which is never negative, so nothing can make it equal <code>−2</code>. You can answer without any algebra. A student who squares both sides gets <code>x = −3</code>, and substituting it back gives <code>√4 = 2</code>, not <code>−2</code>. When a question asks how many solutions an equation has, check the sign of each side first.

## Sources

Radical and rational-exponent expressions fall in the Advanced Math domain of [College Board: SAT content domains](https://satsuite.collegeboard.org/practice/content-domains). The questions above are original work. SAT® is a trademark registered to the College Board; this site is unaffiliated.

## Frequently asked questions

### Is the square root of a number ever negative?

The symbol <code>√</code> means the non-negative root. The equation <code>x² = 9</code> has two solutions, but <code>√9</code> is only <code>3</code>.

### Should I take the root or the power first?

Either gives the same result for a positive base. The root first usually leaves smaller numbers to handle.
