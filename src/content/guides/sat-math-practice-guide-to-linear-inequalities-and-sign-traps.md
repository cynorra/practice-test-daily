---
title: "Systems of Linear Inequalities: Test Points and Shaded Regions"
description: "How to tell whether a point satisfies two inequalities, read a shaded region and handle the corner where boundary lines cross, with worked questions."
published: 2026-12-28
updated: 2026-12-30
tool: math
draft: false
---

<div class="key-takeaway"><p>A point solves a system only if it makes <strong>every</strong> inequality true. Substituting the answer choices is often faster than drawing anything.</p></div>

Two inequalities in two variables describe a region of the plane, not a single pair of numbers. SAT questions about them come in three forms: pick a point that works, match a graph, or find a limit inside a real situation. One example system carries most of the ideas:

<code>y &gt; 2x − 1</code> and <code>y ≤ −x + 5</code>

## Worked question 1: which point works?

A) <code>(0, 0)</code> B) <code>(3, 3)</code> C) <code>(2, 3)</code> D) <code>(5, 0)</code>

Test each point in both lines and stop at the first failure.

<div class="table-wrap"><table>
<thead><tr><th>Point</th><th>y &gt; 2x − 1</th><th>y ≤ −x + 5</th></tr></thead>
<tbody>
<tr><td>(0, 0)</td><td>0 &gt; −1, true</td><td>0 ≤ 5, true</td></tr>
<tr><td>(3, 3)</td><td>3 &gt; 5, false</td><td>not needed</td></tr>
<tr><td>(2, 3)</td><td>3 &gt; 3, false</td><td>not needed</td></tr>
<tr><td>(5, 0)</td><td>0 &gt; 9, false</td><td>not needed</td></tr>
</tbody></table></div>

**Answer: A.** The origin is the easiest point to check, so try it first whenever it is offered.

## The corner trap

Choice C is where the two boundary lines meet: setting <code>2x − 1 = −x + 5</code> gives <code>x = 2</code> and <code>y = 3</code>. It looks special, and it is often listed. But the first inequality is strict, so no point on that line belongs to the solution, the corner included. The corner is a solution only when both symbols allow equality.

## Reading a graph

Each inequality shades one side of a boundary line.

- A strict symbol, <code>&gt;</code> or <code>&lt;</code>, draws a **dashed** line.
- <code>≥</code> or <code>≤</code> draws a **solid** line.
- With <code>y</code> alone on the left, "greater" shades above and "less" shades below.

The solution is where the shadings overlap. Here that is above the dashed line <code>y = 2x − 1</code> and on or below the solid line <code>y = −x + 5</code>.

"Above" and "below" apply only after <code>y</code> is isolated. From <code>3x − y ≥ 4</code> you get <code>−y ≥ −3x + 4</code>, and dividing by <code>−1</code> flips the symbol: <code>y ≤ 3x − 4</code>. The region is below the line, although the original symbol pointed the other way.

## Worked question 2: the largest whole value

For the same system, what is the greatest integer value that <code>x</code> can take?

A value of <code>y</code> must fit between the two limits: <code>2x − 1 &lt; y ≤ −x + 5</code>. That is possible only if <code>2x − 1 &lt; −x + 5</code>, which gives <code>x &lt; 2</code>. The greatest integer is **1**. Check it: <code>x = 1</code> allows <code>1 &lt; y ≤ 4</code>.

## Worked question 3: a real situation

Noor tutors for <code>$20</code> an hour and walks dogs for <code>$12</code> an hour. She can work at most <code>15</code> hours a week and wants to earn at least <code>$240</code>. What is the fewest tutoring hours that meets both conditions?

With <code>t</code> for tutoring and <code>d</code> for dog walking: <code>t + d ≤ 15</code> and <code>20t + 12d ≥ 240</code>. To keep tutoring small, use all the hours, so <code>d = 15 − t</code>. Then <code>20t + 12(15 − t) ≥ 240</code>, which simplifies to <code>8t ≥ 60</code> and <code>t ≥ 7.5</code>. If hours may be fractional, the answer is **7.5**. If she books only whole hours, it is <code>8</code>. Read which the question allows.

Verify with <code>7.5</code> and <code>7.5</code>: pay is <code>150 + 90 = 240</code> dollars.

## Hidden conditions

Stories carry limits nobody states. Hours, tickets and objects cannot be negative, so <code>t ≥ 0</code> and <code>d ≥ 0</code> are part of the system. A graph question may show only the first quadrant for this reason.

## Using the graphing calculator

You can type both inequalities into the built-in calculator and it will shade them. Zoom to the crossing point, then check whether each line is drawn dashed or solid. Still substitute your chosen answer by hand when it sits on or near a line, because a screen cannot show clearly whether a boundary point is included.

For single-variable practice, open the [linear inequalities questions](/sat/math/linear-inequalities/). To practise the translation step, see [turning words into inequalities](/guides/mastering-sat-math-practice-linear-inequalities/), and for equations instead, [systems of equations](/guides/sat-systems-of-equations/).

## Three more to try

**A.** Does <code>(−1, 4)</code> satisfy <code>y ≥ 3</code> and <code>x + y &lt; 4</code>?
The first is true, since <code>4 ≥ 3</code>. The second asks whether <code>3 &lt; 4</code>, which is also true. The point is a solution.

**B.** In which quadrant or quadrants do the solutions to <code>y &gt; x</code> and <code>x &gt; 2</code> lie?
Any solution has <code>x</code> greater than <code>2</code> and <code>y</code> greater still, so both coordinates are positive. All solutions lie in the first quadrant; the other three contain none.

**C.** A system is <code>y ≤ 10</code> and <code>y ≥ 4x − 2</code>. What is the greatest possible value of <code>x</code>?
There is room for <code>y</code> only when <code>4x − 2 ≤ 10</code>, so <code>x ≤ 3</code>. Both symbols include equality, so <code>3</code> itself works, at the point <code>(3, 10)</code>.

## Choosing the system from a story

When the choices are whole systems, check the two statements separately. A limit on the number of things adds the variables with no prices attached. A goal for money or points multiplies each variable by its value. If one choice puts prices into the counting line, discard it. Then check the direction of each symbol against the words "at most" and "at least". You rarely need to graph anything to answer these.

## Sources

Systems of linear inequalities are part of Algebra in [College Board: SAT content domains](https://satsuite.collegeboard.org/practice/content-domains). The example system and questions are ours. SAT® is a registered trademark of the College Board, and this site is independent of it.

## Frequently asked questions

### Can a system of linear inequalities have no solution?

Yes. <code>y &gt; x + 2</code> and <code>y &lt; x − 1</code> ask a point to be above one parallel line and below a lower one, which is impossible.

### Do I shade the same way if x stands alone?

A condition such as <code>x &gt; 4</code> is a vertical boundary. Greater means to the right of it, and less means to the left.
