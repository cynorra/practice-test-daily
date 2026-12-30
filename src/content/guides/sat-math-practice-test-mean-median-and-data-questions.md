---
title: "Means From Frequency Tables and Combined Groups on the SAT"
description: "Find a mean or median when data comes as a table of counts, and combine two groups of different sizes without averaging the averages."
published: 2026-12-08
updated: 2026-12-30
tool: math
draft: false
---

<div class="key-takeaway"><p>A frequency table is a long list written short. Multiply each value by its count before adding, and divide by the total count, not by the number of rows.</p></div>

The arithmetic of an average is easy. What makes SAT versions harder is the packaging: counts instead of raw values, or two groups of unequal size. This guide works through both.

## Reading the table

A teacher records how many books each student finished over a break.

<div class="table-wrap"><table>
<thead><tr><th>Books finished</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead>
<tbody><tr><td>Students</td><td>3</td><td>5</td><td>2</td><td>6</td><td>4</td></tr></tbody>
</table></div>

The top row holds values and the bottom row says how often each occurs. Written out in full, the list begins <code>1, 1, 1, 2, 2, 2, 2, 2</code> and so on. There are <code>3 + 5 + 2 + 6 + 4 = 20</code> students.

## Worked question 1: the mean

**What is the mean number of books?**

Add the products: <code>(1×3) + (2×5) + (3×2) + (4×6) + (5×4) = 3 + 10 + 6 + 24 + 20 = 63</code>. Divide by the <code>20</code> students: <code>63 ÷ 20 = 3.15</code>.

Two traps produce tidy wrong answers. Averaging the top row gives <code>3</code>, which ignores the counts. Dividing <code>63</code> by <code>5</code> gives <code>12.6</code>, which is larger than any value in the table and so cannot be a mean.

## Worked question 2: the median

**What is the median number of books?**

With <code>20</code> values, the median is halfway between the 10th and 11th. Keep a running total of students: <code>3</code> after the first column, <code>8</code> after the second, <code>10</code> after the third, <code>16</code> after the fourth. The 10th value is the last <code>3</code>. The 11th is the first <code>4</code>. The median is <code>3.5</code>.

This question is built so that stopping at the 10th value gives <code>3</code>. With an even count, always find two positions.

## Worked question 3: two groups

**A class of 18 students averages 72 on a quiz. A class of 12 averages 82. What is the average for all 30?**

Rebuild the totals: <code>18 × 72 = 1296</code> and <code>12 × 82 = 984</code>. The sum is <code>2280</code>, and <code>2280 ÷ 30 = 76</code>.

The tempting answer is <code>77</code>, halfway between the two averages. It would be right only for classes of equal size. Here the larger class scored lower, so the combined mean sits closer to <code>72</code>. That observation is a fast check: a combined mean always lies between the group means, nearer the bigger group.

## The gap splits by group size

There is a faster route than rebuilding totals. The two class averages are 10 points apart, and the class sizes 18 and 12 are in the ratio 3 to 2. Cut the 10 points into 3 + 2 = 5 equal parts of 2 points. The combined average sits 2 parts from the larger class and 3 parts from the smaller one: <code>72 + 4 = 76</code>.

Notice the reversal: the distance from a group's average goes with the size of the other group. Changing only the sizes shows how far the answer can travel.

<div class="table-wrap"><table>
<thead><tr><th>Students averaging 72</th><th>27</th><th>18</th><th>15</th><th>12</th></tr></thead>
<tbody><tr><td>Students averaging 82</td><td>3</td><td>12</td><td>15</td><td>18</td></tr>
<tr><td>Combined average</td><td>73</td><td>76</td><td>77</td><td>78</td></tr></tbody></table></div>

This also answers reversed questions. If 30 students average 79, the distances to 72 and 82 are 7 and 3, so the groups are in the ratio 3 to 7: 9 students averaged 72 and 21 averaged 82.

## Working backwards

The same totals run in reverse. Suppose <code>25</code> values have a mean of <code>40</code>, and <code>10</code> of them have a mean of <code>34</code>. What is the mean of the remaining <code>15</code>?

The whole set totals <code>25 × 40 = 1000</code>. The known part totals <code>10 × 34 = 340</code>. The rest must total <code>660</code>, so their mean is <code>660 ÷ 15 = 44</code>.

## When the table uses intervals

Some tables and histograms group values into ranges:

<div class="table-wrap"><table>
<thead><tr><th>Minutes</th><th>0–9</th><th>10–19</th><th>20–29</th><th>30–39</th></tr></thead>
<tbody><tr><td>People</td><td>7</td><td>15</td><td>12</td><td>6</td></tr></tbody>
</table></div>

You cannot know the exact median here, but you can locate it. There are <code>40</code> people, so look for the 20th and 21st. The running total is <code>7</code>, then <code>22</code>. Both positions fall in the second column, so the median is between <code>10</code> and <code>19</code> minutes. An answer such as <code>24</code> is impossible however the values are spread inside each range.

## A four-line routine

1. Say which row is the value and which is the count.
2. Total the counts before doing anything else.
3. For a mean, multiply across, add, then divide by that total.
4. For a median, run a cumulative count to the middle position.

Then compare your answer with the smallest and largest values. A mean or median outside them signals a slip.

## Using the calculator sensibly

The built-in graphing calculator can do the arithmetic for a frequency table in one line. Type the sum of products inside parentheses and divide by the sum of the counts, for example <code>(1*3+2*5+3*2+4*6+5*4)/(3+5+2+6+4)</code>. The parentheses matter: without the second pair, only the first count is used as the divisor. The calculator will not tell you which row holds the counts, so decide that yourself before typing. For a median, counting by hand is usually quicker than entering twenty separate values.

Try the [one-variable data set](/sat/math/one-variable-data/) next, or see [how outliers move each measure](/guides/sat-math-practice-test-mean-and-median-questions/).

## Three more to try

Work each one before reading the answer.

**A.** A die was rolled ten times. It showed <code>2</code> four times, <code>5</code> five times and <code>6</code> once. What was the average roll?
The total is <code>8 + 25 + 6 = 39</code>, and <code>39 ÷ 10 = 3.9</code>. Using the three faces alone would give about <code>4.33</code>, because it pretends each appeared equally often.

**B.** For the same ten rolls, which value sits in the middle?
In order, positions 1 to 4 hold <code>2</code> and positions 5 to 9 hold <code>5</code>. The 5th and 6th rolls are both <code>5</code>, so the middle value is <code>5</code>. It is well above the average of <code>3.9</code>, since the four low rolls pull the average down without moving the middle.

**C.** Workers in one office commute <code>20</code> minutes on average, and there are <code>30</code> of them. A second office of <code>10</code> people averages <code>40</code>. What is the figure for both offices together?
The minutes total <code>600 + 400 = 1000</code> across <code>40</code> people, giving <code>25</code>. It lands three times closer to the first office, which has three times the staff.

## A table with percentages

Sometimes the bottom row gives percentages instead of counts: <code>50%</code> of items weigh <code>2</code> kilograms, <code>30%</code> weigh <code>3</code> and <code>20%</code> weigh <code>6</code>. Treat the percentages as counts out of one hundred. The sum of products is <code>100 + 90 + 120 = 310</code>, so the mean is <code>3.1</code> kilograms. You never need to know how many items there are, only the share each value takes.

## Sources

Frequency tables, histograms and measures of center belong to the Problem-Solving and Data Analysis domain listed in [College Board: SAT content domains](https://satsuite.collegeboard.org/practice/content-domains). All questions here were written by us. SAT® is a College Board trademark; we are not affiliated.

## Frequently asked questions

### Why can't I average two averages?

Each average stands for a different number of values. Only a total divided by a count treats every value equally.

### What if one of the counts is unknown?

Call it <code>n</code>, write the sum of products and the total count with <code>n</code> included, set the fraction equal to the given mean, and solve.
