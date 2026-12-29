---
title: "Reading Exponential Models: Growth Factors and Time Units"
description: "Interpret the starting value, growth factor and time unit in an exponential model, tell it apart from linear change, and avoid four common traps."
published: 2026-12-12
updated: 2026-12-29
tool: math
draft: false
---

Exponential questions on the SAT often hand you the function and ask what a number in it means. The answer depends on three parts of <code>f(t) = a · b^(t/k)</code>: the starting value <code>a</code>, the factor <code>b</code>, and the time <code>k</code> it takes for that factor to apply once.

## Linear or exponential?

Look at how consecutive values are related. A constant **difference** is linear. A constant **ratio** is exponential.

<div class="table-wrap"><table>
<thead><tr><th>x</th><th>0</th><th>1</th><th>2</th><th>3</th></tr></thead>
<tbody>
<tr><td>f(x)</td><td>5</td><td>15</td><td>45</td><td>135</td></tr>
<tr><td>g(x)</td><td>5</td><td>15</td><td>25</td><td>35</td></tr>
</tbody></table></div>

Here <code>f</code> triples each step, so <code>f(x) = 5 · 3^x</code>. The function <code>g</code> adds <code>10</code>, so <code>g(x) = 10x + 5</code>. Both begin with <code>5</code> and <code>15</code>, which is why two points are never enough to decide.

## Factor and percent

A factor above <code>1</code> is growth, and a factor between <code>0</code> and <code>1</code> is decay. The percent change is the distance from <code>1</code>.

- <code>800(1.05)^t</code>: rises <code>5%</code> per period.
- <code>500(0.82)^t</code>: falls <code>18%</code> per period, not <code>82%</code>.
- <code>60(2.4)^t</code>: rises <code>140%</code> per period.

## Worked question 1: interpret

The value of a machine in dollars, <code>t</code> years after purchase, is <code>V(t) = 500(0.82)^t</code>. What does <code>0.82</code> tell you?

A) It loses <code>$82</code> a year. B) It loses <code>82%</code> a year. C) It keeps <code>82%</code> of the previous year's value. D) It was bought for <code>$82</code>.

**Answer: C.** The dollar loss is different every year, so A cannot be right: <code>$90</code> in the first year and <code>$73.80</code> in the second.

## Worked question 2: the exponent is divided

A culture contains <code>200 · 3^(t/4)</code> cells after <code>t</code> hours. How many are there after <code>12</code> hours?

The <code>t/4</code> means the population triples once every <code>4</code> hours. Twelve hours holds three such periods: <code>200 · 3³ = 200 · 27 = 5,400</code>. Using <code>3^12</code> treats it as tripling hourly.

A half-life works identically. For <code>80 · (0.5)^(t/6)</code> with <code>t</code> in hours, after <code>18</code> hours three halvings leave <code>10</code>.

## Worked question 3: change the time unit

An account grows by <code>1%</code> a month from <code>$2,000</code>. Which function gives the balance after <code>y</code> years?

There are <code>12</code> monthly steps in each year, so the balance is <code>2000(1.01)^(12y)</code>. Writing <code>2000(1.12)^y</code> assumes the monthly gains do not build on each other. In fact <code>1.01^12</code> is about <code>1.127</code>, a yearly rise of roughly <code>12.7%</code>.

Run it the other way for <code>2000(1.01)^(m/12)</code>, with <code>m</code> in months: now <code>1%</code> applies once every twelve months. Ask what value of the variable makes the exponent equal <code>1</code>. That is the length of one period.

## Finding the starting value

At time zero the exponent is zero and the power is <code>1</code>, so <code>f(0) = a</code>. But check how the exponent is written. In <code>f(t) = 300 · 2^(t + 1)</code>, the value at zero is <code>600</code>, not <code>300</code>.

## Building a model from two values

A quantity is <code>40</code> at the start and <code>90</code> two years later, growing by the same factor each year. Then <code>40b² = 90</code>, so <code>b² = 2.25</code> and <code>b = 1.5</code>. The model is <code>40(1.5)^t</code>, a <code>50%</code> yearly increase. Halving the total rise of <code>125%</code> would give the wrong rate.

## Reading a graph

An exponential graph flattens towards a horizontal line on one side and steepens on the other. For <code>a · b^t + c</code>, that flat line is <code>y = c</code>, and the starting value becomes <code>a + c</code>. A cooling drink modelled by <code>70(0.9)^t + 20</code> starts at <code>90</code> degrees and approaches <code>20</code>, the room temperature.

Practise with [nonlinear function questions](/sat/math/nonlinear-functions/). If fractional exponents slow you down, review [radicals and rational exponents](/guides/sat-math-prep-exponent-rules-and-practice/).

## Three more to try

**A.** A town of <code>12,000</code> people shrinks by <code>3%</code> a year. Which expression gives the population after <code>t</code> years?
It keeps <code>97%</code> each year, so <code>12000(0.97)^t</code>. The expression <code>12000(0.3)^t</code> would mean losing <code>70%</code> a year.

**B.** A sample follows <code>64(2)^(d/5)</code> grams after <code>d</code> days. When does it reach <code>512</code> grams?
<code>512 ÷ 64 = 8 = 2³</code>, so <code>d/5 = 3</code> and <code>d = 15</code> days.

**C.** In <code>f(x) = 9(4)^x</code>, what is <code>f(1/2)</code>?
Half a power is a square root: <code>4^(1/2) = 2</code>, so the value is <code>18</code>.

## Why doubling beats adding

Compare <code>1,000 + 200t</code> with <code>1,000(1.15)^t</code>. After one period the straight line is ahead, <code>1,200</code> against <code>1,150</code>. After five it is still close, <code>2,000</code> against about <code>2,011</code>. After ten the exponential model gives about <code>4,046</code> while the line gives <code>3,000</code>. A question that asks which is greater depends entirely on the time named, so substitute rather than guess from the shape.

## How long until it doubles?

For growth by a fixed percent, the doubling time depends only on the rate, never on the starting amount. These values come from solving <code>(1 + r)^n = 2</code>:

<div class="table-wrap"><table>
<thead><tr><th>Growth per period</th><th>2%</th><th>5%</th><th>7%</th><th>10%</th><th>25%</th></tr></thead>
<tbody><tr><td>Periods to double</td><td>35.0</td><td>14.2</td><td>10.2</td><td>7.3</td><td>3.1</td></tr></tbody>
</table></div>

Simple addition would predict 10 periods at 10%, but compounding gets there in a little over 7. Use this to screen answers. If money grows 7% a year and a choice says it doubles in about 14 years, that is the time to double at 5%, not at 7%. And since two doublings make four times as much, a quantity at 7% is near four times its start after about 20 years.

## Percent of, percent more

"Triples" and "increases by 300%" are not the same. A quantity that triples becomes <code>300%</code> of its old value, which is an increase of <code>200%</code>, so its factor is <code>3</code>. A quantity that increases by <code>300%</code> becomes four times as large, with a factor of <code>4</code>. Likewise a fall to <code>30%</code> of a value has factor <code>0.3</code>, while a fall of <code>30%</code> has factor <code>0.7</code>. Circle the small words "to" and "by" before writing the model, and test one period with a starting value of <code>100</code> to confirm it.

## Sources

Exponential functions are part of Advanced Math as described by [College Board: the SAT Math section](https://satsuite.collegeboard.org/sat/whats-on-the-test/math). We wrote every example. SAT® is owned as a trademark by the College Board, which is not connected to this site.

## Frequently asked questions

### Does a bigger starting value mean faster growth?

No. The starting value sets the height; the factor sets the pace. A quantity with a larger factor eventually overtakes any head start.

### How can I tell the period from the formula?

Find the value of the variable that makes the exponent exactly <code>1</code>.
