---
title: "Right Triangle Trigonometry on the Digital SAT, Step by Step"
description: "Get every ratio from one given ratio, use the complementary angle rule, and recognize special right triangles, with worked questions and checks."
published: 2026-12-10
tool: math
draft: false
updated: 2026-12-30
---

<div class="key-takeaway"><p>Draw the triangle, mark the angle named in the question, and label the three sides from that angle. One known ratio is enough to sketch a triangle and read off all the others.</p></div>

<figure class="guide-figure"><img src="/images/guides/topic-right-triangles-and-trigonometry-figure.png" alt="The same 3-4-5 triangle with angles A and B, showing that the sine of one acute angle equals the cosine of the other, both 3/5." width="1000" height="560" loading="lazy" decoding="async"><figcaption>The two acute angles add to 90°, so the side opposite one is adjacent to the other.</figcaption></figure>

## The three ratios

<div class="table-wrap"><table>
<thead><tr><th>Ratio</th><th>Sides, seen from the marked angle</th></tr></thead>
<tbody>
<tr><td>sine</td><td>opposite ÷ hypotenuse</td></tr>
<tr><td>cosine</td><td>adjacent ÷ hypotenuse</td></tr>
<tr><td>tangent</td><td>opposite ÷ adjacent</td></tr>
</tbody></table></div>

The hypotenuse faces the right angle and never changes. "Opposite" and "adjacent" swap when you move to the other acute angle, which is why the label has to start from the angle.

## Question 1: one ratio gives the rest

In a right triangle, <code>sin(A) = 8/17</code>. What is <code>tan(A)</code>?

Sketch a triangle with opposite side <code>8</code> and hypotenuse <code>17</code>. The third side is <code>√(289 − 64) = √225 = 15</code>. So <code>tan(A) = 8/15</code>.

The real triangle might be twice or ten times this size. Its ratios would not change, because similar triangles share them. That is why you may choose the easiest lengths.

## Question 2: sine and cosine of complements

If <code>sin(x°) = cos((3x + 10)°)</code> and both angles are acute, what is <code>x</code>?

A sine equals a cosine when the two angles add to <code>90</code>. So <code>x + 3x + 10 = 90</code>, which gives <code>x = 20</code>. Check: the angles are <code>20°</code> and <code>70°</code>.

No calculator value is needed. Setting <code>x = 3x + 10</code> is the tempting wrong start and produces a negative angle.

## Question 3: find a side from a ratio

In a right triangle, <code>cos(B) = 0.6</code> and the hypotenuse is <code>35</code>. How long is the side opposite <code>B</code>?

The adjacent side is <code>0.6 × 35 = 21</code>. The question asks for the opposite one: <code>√(35² − 21²) = √784 = 28</code>. Stopping at <code>21</code> answers a different question.

## Triples and special triangles

Whole-number right triangles save the square root. Recognize <code>3-4-5</code>, <code>5-12-13</code>, <code>8-15-17</code> and <code>7-24-25</code>, along with their multiples: question 3 was <code>3-4-5</code> multiplied by <code>7</code>.

Two shapes have fixed side patterns, both printed on the reference sheet:

- 45-45-90: the sides are <code>s, s, s√2</code>.
- 30-60-90: the sides are <code>s, s√3, 2s</code>, with <code>s</code> facing the 30° angle.

A square with side <code>6</code> therefore has a diagonal of <code>6√2</code>. An equilateral triangle with side <code>10</code> has a height of <code>5√3</code>, because the height cuts it into two 30-60-90 halves.

## Question 4: a ramp in words

A ramp meets level ground at an angle whose sine is <code>0.28</code>. The ramp surface is <code>25</code> feet long. How far does it reach along the ground?

The surface is the hypotenuse, so the rise is <code>25 × 0.28 = 7</code> feet. The horizontal reach is the other leg: <code>√(625 − 49) = √576 = 24</code> feet. Draw the right angle at the foot of the rise before labelling. Most errors in story problems come from treating the sloping length as a leg.

## Question 5: a height inside a triangle

An isosceles triangle has two sides of length <code>13</code> and a base of <code>10</code>. What is its area, and what is the cosine of a base angle?

The height from the top splits the base into two parts of <code>5</code>, making two <code>5-12-13</code> right triangles. The height is <code>12</code> and the area is <code>½ × 10 × 12 = 60</code>. The cosine of a base angle is adjacent over hypotenuse, <code>5/13</code>. No formula for isosceles triangles is needed, only the habit of creating a right angle where the problem has none.

## Question 6: similar triangles share ratios

Triangle <code>PQR</code> has a right angle at <code>R</code>, with <code>tan(P) = 3/4</code>. Triangle <code>STU</code> is similar to it, <code>U</code> matching <code>R</code>, and its hypotenuse is <code>40</code>. What is its shorter leg?

Similar triangles have equal angles, so the ratio carries over. A <code>3-4-5</code> shape with hypotenuse <code>40</code> is scaled by <code>8</code>, and the shorter leg is <code>24</code>. The size of triangle <code>PQR</code> was never given, and never needed.

## From coordinates

On a graph, a segment from <code>(1, 2)</code> to <code>(9, 8)</code> is the hypotenuse of a right triangle with legs along the grid. The legs are <code>9 − 1 = 8</code> and <code>8 − 2 = 6</code>, so the length is <code>10</code>. The tangent of the angle the segment makes with a horizontal line is <code>6/8 = 0.75</code>, which is also the slope of the line. Whenever a question gives a slope and asks for a tangent, you already have it.

## Two checks before you choose

A sine or cosine of an acute angle lies between <code>0</code> and <code>1</code>, since no leg is longer than the hypotenuse. A tangent can be any positive number. And the larger acute angle faces the longer leg: if <code>tan(A)</code> is above <code>1</code>, then <code>A</code> is above <code>45°</code>.

Drill with [right triangle and trigonometry questions](/sat/math/right-triangles-and-trigonometry/). Arcs and radians are covered in [SAT circle questions](/guides/sat-circle-questions/).

## Sources

Right-triangle ratios sit in the Geometry and Trigonometry domain of [College Board: SAT content domains](https://satsuite.collegeboard.org/practice/content-domains). We wrote these questions; they are not from any College Board test. SAT® is a registered College Board trademark, used without affiliation.

## Frequently asked questions

### Can the calculator find a missing angle for me?

It can, using inverse functions, but check the degree or radian setting first. Many questions are built so a ratio or the 90° sum answers them without it.

### Is tangent ever larger than 1?

Yes. Whenever the opposite leg is longer than the adjacent leg, for example 12 ÷ 5 = 2.4.
