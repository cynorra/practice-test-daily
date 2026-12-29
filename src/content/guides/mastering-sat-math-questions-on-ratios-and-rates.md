---
title: "Unit Conversion on the SAT: Rates, Square Units and Cubic Units"
description: "Set up conversion chains so units cancel, avoid the square and cubic unit mistake, and solve multi-step rate questions with four worked examples."
published: 2026-11-20
updated: 2026-12-29
tool: math
draft: false
---

A conversion question is rarely hard to compute. The risk is multiplying when you should divide, or converting a length factor once when the quantity is an area. Writing units next to every number prevents both.

## Build a chain

A conversion factor is a fraction equal to one, such as <code>1000 m / 1 km</code>. Arrange each factor so the unit you want to remove appears once on top and once underneath.

## Worked question 1: speed

A cyclist rides at <code>72</code> kilometres per hour. What is that in metres per second?

<code>72 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 20 m/s</code>

Kilometres cancel, hours cancel, and metres per second remain. If you had flipped the second factor, the units would read "metre-seconds per hour squared", a clear sign that something is upside down.

## Square and cubic units

One yard is <code>3</code> feet. One square yard is **not** <code>3</code> square feet. It is a square measuring <code>3</code> by <code>3</code>, so it holds <code>9</code> square feet. For volume the factor is used three times, and a cubic yard holds <code>27</code> cubic feet.

<div class="table-wrap"><table>
<thead><tr><th>Length factor</th><th>Area factor</th><th>Volume factor</th></tr></thead>
<tbody>
<tr><td>1 yd = 3 ft</td><td>1 yd² = 9 ft²</td><td>1 yd³ = 27 ft³</td></tr>
<tr><td>1 m = 100 cm</td><td>1 m² = 10,000 cm²</td><td>1 m³ = 1,000,000 cm³</td></tr>
</tbody></table></div>

## Worked question 2: carpet

Carpet costs <code>$4.50</code> per square foot. A room measures <code>4</code> yards by <code>5</code> yards. What does carpeting it cost?

A) <code>$90</code> B) <code>$270</code> C) <code>$810</code> D) <code>$1,620</code>

The floor is <code>20</code> square yards, or <code>20 × 9 = 180</code> square feet. The cost is <code>180 × 4.50 = 810</code> dollars, **choice C**. Choice A skips the conversion. Choice B converts with <code>3</code> instead of <code>9</code>, the mistake the question is designed around.

## Worked question 3: two rates in a row

A car travels <code>390</code> miles, using one gallon for every <code>30</code> miles. Fuel costs <code>$3.40</code> a gallon. What does the trip cost?

Miles become gallons, then gallons become dollars:

<code>390 mi × (1 gal / 30 mi) × ($3.40 / 1 gal) = 13 × 3.40 = $44.20</code>

Notice that the fuel economy was used upside down compared with how it is usually spoken. "Thirty miles per gallon" also means one gallon per thirty miles; choose the version that cancels.

## Worked question 4: working for a time

A tank holds <code>90</code> gallons. One pipe adds <code>4</code> gallons a minute while a drain removes <code>1.5</code> gallons a minute. How long does it take to fill the empty tank?

Rates that act at the same time combine. The net gain is <code>4 − 1.5 = 2.5</code> gallons a minute, and <code>90 ÷ 2.5 = 36</code> minutes. Dividing <code>90</code> by <code>4</code> ignores the drain; adding the rates treats the drain as a second tap.

## Average rate is not the average of rates

Drive <code>60</code> miles at <code>30</code> miles an hour and <code>60</code> miles back at <code>60</code> miles an hour. The average speed is not <code>45</code>. The legs take <code>2</code> hours and <code>1</code> hour, so <code>120</code> miles take <code>3</code> hours: <code>40</code> miles an hour. Always divide total distance by total time.

When the two legs cover the same distance at speeds <code>a</code> and <code>b</code>, the average is <code>2ab ÷ (a + b)</code>. The distance itself drops out. Watch how it leans towards the slower speed:

<div class="table-wrap"><table>
<thead><tr><th>Out and back</th><th>40 and 60</th><th>30 and 60</th><th>20 and 60</th><th>10 and 60</th></tr></thead>
<tbody><tr><td>Plain midpoint</td><td>50</td><td>45</td><td>40</td><td>35</td></tr>
<tr><td>True average speed</td><td>48</td><td>40</td><td>30</td><td>about 17.1</td></tr></tbody>
</table></div>

The wider the gap between the speeds, the more wrong the midpoint becomes, because you spend far longer travelling slowly.

## Sense check

Converting to a smaller unit must give a bigger number: more feet than yards, more seconds than minutes. If your result moves the wrong way, you divided where you should have multiplied.

## Density and other "per" quantities

The same chain works for anything written with "per": people per square mile, grams per cubic centimetre, pages per minute. A block with a volume of <code>2,000</code> cubic centimetres and a density of <code>2.7</code> grams per cubic centimetre has a mass of <code>2,000 × 2.7 = 5,400</code> grams, or <code>5.4</code> kilograms. Multiply when the unit under "per" cancels with what you hold, and divide when you already have the unit on top and want the one underneath.

Practise with [ratios, rates and units questions](/sat/math/ratios-rates-and-units/), then try [percentage problems](/guides/sat-percentage-problems/), where the same care over the base quantity applies.

## Three more to try

**A.** A recipe uses flour and sugar in the ratio <code>5 : 2</code>. How much sugar goes with <code>17.5</code> cups of flour?
Each "part" is <code>17.5 ÷ 5 = 3.5</code> cups, so sugar is <code>7</code> cups.

**B.** A map scale is <code>1</code> centimetre to <code>4</code> kilometres. A park covers <code>3</code> square centimetres on the map. What is its real area?
An area needs the scale twice: <code>1 cm²</code> stands for <code>16 km²</code>, so the park is <code>48 km²</code>. The answer <code>12</code> applies the scale only once.

**C.** A machine fills <code>45</code> bottles in <code>90</code> seconds. How many does it fill in two hours?
The rate is half a bottle a second, and two hours is <code>7,200</code> seconds, giving <code>3,600</code> bottles.

## Part-to-part and part-to-whole

A ratio of <code>5 : 2</code> compares two parts. The whole is <code>7</code> parts, so flour is <code>5/7</code> of the mixture, not <code>5/2</code> and not <code>5%</code>. Questions often give the ratio one way and ask for the other. Before calculating, write what the denominator counts: the other ingredient, or everything. If a class has boys and girls in the ratio <code>3 : 4</code> and holds <code>35</code> students, one part is <code>5</code>, so there are <code>15</code> boys and <code>20</code> girls.

## Sources

Ratios, rates and unit conversion are listed under Problem-Solving and Data Analysis in [College Board: the SAT Math section](https://satsuite.collegeboard.org/sat/whats-on-the-test/math). These examples were created by us and are not official questions. SAT® is the College Board's trademark, used here without any affiliation.

## Frequently asked questions

### Will unusual conversion factors be given to me?

Read the question carefully for them; a less common relationship is normally stated in the text. Learn the everyday time and metric ones yourself.

### How do I convert square units when only the length factor is given?

Square the factor for area and cube it for volume before using it.
