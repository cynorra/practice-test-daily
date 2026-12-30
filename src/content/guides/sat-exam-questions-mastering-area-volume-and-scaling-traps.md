---
title: "Area, Volume and Scaling on the SAT: Where Similar Figures Trip You Up"
description: "Scale factors in both directions: from lengths to area and volume, back again with roots, and what changes when only one dimension is stretched."
published: 2026-12-07
tool: math
draft: false
updated: 2026-12-30
---

<div class="key-takeaway"><p>If every length of a figure is multiplied by <code>k</code>, area is multiplied by <code>k²</code> and volume by <code>k³</code>. The rule needs <strong>every</strong> length to change. If only some do, go back to the formula.</p></div>

<figure class="guide-figure"><img src="/images/guides/topic-area-and-volume-figure.png" alt="Grid of formulas: rectangle area, triangle area, circle area, rectangular prism volume, cylinder volume, and sphere volume." width="1000" height="560" loading="lazy" decoding="async"><figcaption>The reference sheet supplies formulas like these; deciding which dimensions change is your job.</figcaption></figure>

## Why the exponent appears

An area is built from two lengths multiplied together, and a volume from three. Multiply each of those lengths by <code>k</code> and you collect one <code>k</code> per length. That is the whole argument, and it works for triangles, circles, prisms and irregular shapes alike.

<div class="table-wrap"><table>
<thead><tr><th>Every length multiplied by</th><th>1.1</th><th>1.5</th><th>2</th><th>3</th><th>0.5</th></tr></thead>
<tbody>
<tr><td>Area multiplied by</td><td>1.21</td><td>2.25</td><td>4</td><td>9</td><td>0.25</td></tr>
<tr><td>Volume multiplied by</td><td>1.331</td><td>3.375</td><td>8</td><td>27</td><td>0.125</td></tr>
</tbody></table></div>

The first column is worth a second look. A 10% enlargement adds 21% to the area and about 33% to the volume, so answer choices of 10%, 21% and 33% each correspond to a different dimension.

## Question 1: forwards

A triangle has an area of <code>19</code> square centimeters. A similar triangle has sides <code>4</code> times as long. What is its area?

The area factor is <code>4² = 16</code>, so the area is <code>19 × 16 = 304</code>. A choice of <code>76</code> is what you get by applying the length factor straight to the area.

## Question 2: backwards, through two roots

Two similar cones have surface areas of <code>50</code> and <code>200</code> square inches. The smaller holds <code>80</code> cubic inches. What does the larger hold?

The area ratio is <code>200 ÷ 50 = 4</code>. That is <code>k²</code>, so <code>k = √4 = 2</code>. Volume uses <code>k³ = 8</code>, giving <code>80 × 8 = 640</code> cubic inches.

Never carry an area ratio directly to a volume. Go down to the length factor first, then up again. Multiplying 80 by 4 gives 320, which is the answer that shortcut produces.

## Question 3: only some lengths change

A can's radius is tripled and its height is cut to one third. What happens to its volume?

In <code>V = πr²h</code> the radius appears twice and the height once: <code>3² × 1/3 = 3</code>. The volume **triples**. The cans are not similar, so no single <code>k</code> applies. Substituting new values into the formula is the safe method.

## Question 4: adding is not scaling

A box measures <code>4 × 11 × 3</code>. Each edge is made <code>1</code> unit longer. The volume goes from <code>132</code> to <code>5 × 12 × 4 = 240</code>. Notice how uneven the growth is: the 3 grew by a third, while the 11 grew by less than a tenth. Adding the same length to every edge changes the shape, so the powers of <code>k</code> say nothing here.

## Question 5: a model and the real thing

A museum model of a water tank is built at 1 : 20. The model holds <code>1.5</code> liters. What does the real tank hold?

Lengths differ by a factor of <code>20</code>, so volume differs by <code>20³ = 8,000</code>. The real tank holds <code>1.5 × 8,000 = 12,000</code> liters. Paint is a different matter, because it covers area: if the model needs <code>30</code> milliliters, the full tank needs <code>30 × 400 = 12,000</code> milliliters, or <code>12</code> liters. The same object, scaled once, gives two multipliers 20 times apart.

## Question 6: percent wording

Every edge of a cube is increased by <code>50%</code>. By what percent does its surface area increase?

The length factor is <code>1.5</code> and the area factor is <code>2.25</code>. The new area is 225% of the old one, which is an **increase of 125%**. Answering 225% confuses the new total with the increase, and answering 100% doubles the percent instead of squaring the factor.

Check with numbers. An edge of <code>2</code> gives six faces of <code>4</code>, or <code>24</code>. An edge of <code>3</code> gives six faces of <code>9</code>, or <code>54</code>. The gain of <code>30</code> is <code>125%</code> of <code>24</code>.

## Two solids with the same volume

A cylinder of radius <code>3</code> and height <code>8</code> is melted and recast as a cylinder of radius <code>6</code>. How tall is it? The volume stays <code>π × 9 × 8 = 72π</code>, so <code>36πh = 72π</code> and <code>h = 2</code>. Doubling the radius cuts the height to a quarter, not to a half, because the radius is squared. In problems that conserve material, write the two volumes as an equation and cancel <code>π</code> before doing any arithmetic.

## Spotting which case you have

- "Similar", "enlarged by a scale factor" or a model and the real object: use <code>k</code>, <code>k²</code>, <code>k³</code>.
- "The radius is doubled" with the height unchanged: substitute into the formula.
- "Each side is increased by 3 meters": compute both sizes and compare.
- Two areas or two volumes given: take a square or cube root to reach <code>k</code>.

Practice on [area and volume questions](/sat/math/area-and-volume/). Unit changes use the same squaring and cubing, covered in [unit conversion](/guides/mastering-sat-math-questions-on-ratios-and-rates/).

## Sources

Area and volume belong to Geometry and Trigonometry in [College Board: the SAT Math section](https://satsuite.collegeboard.org/sat/whats-on-the-test/math). The questions here are our own. SAT® is a College Board trademark, and this site is not affiliated with the College Board.

## Frequently asked questions

### If the volume of a cube is 27 times larger, how much longer is its edge?

The cube root of 27 is 3, so each edge is 3 times as long and the surface area is 9 times as large.

### Does the rule work when the scale factor is below 1?

Yes. Halving every length leaves 1/4 of the area and 1/8 of the volume.
