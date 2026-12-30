---
title: "Turning Words Into Inequalities: At Least, At Most and Rounding"
description: "Translate SAT word problems into linear inequalities, choose the right symbol, and round in the direction the situation allows. Four worked questions."
published: 2026-11-22
updated: 2026-12-30
tool: math
draft: false
---

On word problems, the algebra is usually the short part. Points are lost earlier, in choosing the symbol, and later, in rounding a decimal the wrong way. Both are reading skills.

## The phrase list

<div class="table-wrap"><table>
<thead><tr><th>Wording</th><th>Symbol</th><th>Boundary allowed?</th></tr></thead>
<tbody>
<tr><td>at least, a minimum of, no less than</td><td>≥</td><td>Yes</td></tr>
<tr><td>at most, a maximum of, no more than, cannot exceed</td><td>≤</td><td>Yes</td></tr>
<tr><td>more than, over, exceeds</td><td>&gt;</td><td>No</td></tr>
<tr><td>less than, under, fewer than, below</td><td>&lt;</td><td>No</td></tr>
</tbody></table></div>

Watch "no more than" and "no less than". The word "no" reverses the phrase and lets the boundary in.

## Worked question 1: a fundraising target

A theater club must take in at least <code>$1,800</code>. Adult tickets cost <code>$12</code> and student tickets <code>$8</code>. It has sold <code>90</code> student tickets. What is the smallest number of adult tickets that reaches the target?

Money in must be greater than or equal to the target: <code>12a + 8(90) ≥ 1800</code>. That gives <code>12a ≥ 1080</code>, so <code>a ≥ 90</code>. The smallest number is **90**, and because the symbol includes equality, exactly <code>$1,800</code> counts.

## Worked question 2: a weight limit

An elevator carries no more than <code>1,500</code> pounds. An operator weighing <code>180</code> pounds rides with boxes of <code>65</code> pounds each. How many boxes can go in one trip?

The load is <code>180 + 65b ≤ 1500</code>, so <code>65b ≤ 1320</code> and <code>b ≤ 20.3</code> (rounded). Boxes come whole, and <code>21</code> would break the limit, so the answer is **20**. A ceiling always rounds down.

## Worked question 3: word order

"Five less than twice a number is no more than 17." Which inequality matches?

A) <code>5 − 2n ≤ 17</code> B) <code>2n − 5 ≤ 17</code> C) <code>2n − 5 &lt; 17</code> D) <code>2(n − 5) ≤ 17</code>

**Answer: B.** "Five less than twice a number" means start with <code>2n</code> and take <code>5</code> away. Choice A reverses the order. C drops the equality that "no more than" grants. D would be "twice the difference of a number and five". Solving B gives <code>n ≤ 11</code>.

Note that "less than" plays two roles in English. "Five less than" is subtraction. "Is less than" is a comparison. The verb tells them apart.

## Worked question 4: a range with two ends

A fridge must be kept from <code>36</code> to <code>46</code> degrees Fahrenheit, inclusive. With <code>F = 1.8C + 32</code>, which whole-number Celsius settings are safe?

Write both limits at once: <code>36 ≤ 1.8C + 32 ≤ 46</code>. Subtract <code>32</code> from all three parts: <code>4 ≤ 1.8C ≤ 14</code>. Divide by <code>1.8</code>: about <code>2.22 ≤ C ≤ 7.78</code>. The whole numbers inside are **3, 4, 5, 6 and 7**. Here the lower end rounds up and the upper end rounds down, because both must stay inside the range.

## Rounding rules in one line each

A minimum such as "needs at least 7.2 buses" rounds up to <code>8</code>. A maximum such as "can afford at most 7.8 shirts" rounds down to <code>7</code>. Ordinary rounding to the nearest whole number is the wrong tool for both.

## Check the sentence, not only the algebra

Put your answer back into the story. With <code>20</code> boxes the elevator holds <code>1,480</code> pounds, which is allowed. With <code>21</code> it holds <code>1,545</code>, which is not. Testing your value and its neighbor confirms the symbol and the rounding together.

## When the question asks only for the model

Some items stop at the set-up and offer four inequalities. Do not solve them. Check three things in order: which quantity each variable counts, which fixed amount stands on its own, and which direction the symbol points. In the ticket example, a choice that writes <code>8a + 12(90)</code> has swapped the two prices, and a choice with <code>≤</code> treats a target as a ceiling. Each wrong option usually fails exactly one of these checks, so you can eliminate them quickly.

A useful habit is to name the units on both sides. Dollars must be compared with dollars and pounds with pounds. If one side of a choice counts tickets and the other counts money, it cannot describe the situation.

If the sign flip itself is what trips you, drill the [linear inequalities skill set](/sat/math/linear-inequalities/). For two conditions on a graph, read [systems of linear inequalities](/guides/sat-math-practice-guide-to-linear-inequalities-and-sign-traps/).

## Three more to translate

Write the inequality first, then solve.

**A.** A printer charges a <code>$35</code> set-up fee and <code>$0.40</code> a flyer. A club has a budget of <code>$150</code>. How many flyers can it order?
<code>35 + 0.40f ≤ 150</code> gives <code>f ≤ 287.5</code>, so the club can order <code>287</code>.

**B.** A student has test scores of <code>78</code>, <code>85</code> and <code>81</code>. What must the fourth score be for an average of at least <code>83</code>?
<code>(78 + 85 + 81 + s) / 4 ≥ 83</code>. Multiply by <code>4</code>: <code>244 + s ≥ 332</code>, so <code>s ≥ 88</code>.

**C.** A tank with <code>600</code> liters drains at <code>15</code> liters a minute. For how long does it still hold more than <code>150</code> liters?
<code>600 − 15m &gt; 150</code> gives <code>−15m &gt; −450</code>, and dividing by a negative number flips the symbol: <code>m &lt; 30</code>. The tank holds more than <code>150</code> liters for any time under half an hour.

## Fixed amounts and repeated amounts

Most stories contain two kinds of number. A fixed amount happens once: a fee, an operator's weight, money already saved. A repeated amount happens per item, per hour or per person, and it is the one that multiplies the variable. Underline the word "each" or "per" when you read, and the coefficient is usually the number beside it. Sorting the numbers this way before writing anything prevents the most common wrong model, in which the fee is multiplied and the price stands alone.

## Sources

Linear inequalities sit in the Algebra domain described by [College Board: the SAT Math section](https://satsuite.collegeboard.org/sat/whats-on-the-test/math). Our questions are original and unofficial. SAT® belongs to the College Board, which has no connection with this site.

## Frequently asked questions

### Does "between" include the end values?

Not reliably in everyday English, which is why test questions add "inclusive" or "exclusive". Follow that word when it is there.

### What if the answer must be a whole number but the boundary is already whole?

Keep it for ≥ or ≤. For a strict symbol, move one step inside the range.
