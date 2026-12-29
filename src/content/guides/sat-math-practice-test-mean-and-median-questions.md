---
title: "Which Measure Moves? Outliers and Spread on SAT Data Questions"
description: "What happens to the mean, median, range and standard deviation when a value is added, removed or changed, shown with four worked SAT-style questions."
published: 2026-12-16
updated: 2026-12-29
tool: math
draft: false
---

Many SAT data questions never ask you to calculate a mean. They ask what happens to it. A value joins the list, an outlier is corrected, or every number is shifted, and you have to say which measures change. Answering from the behaviour of each measure is faster than recomputing everything.

## Four measures, four behaviours

The **mean** uses the size of every value, so a single extreme number pulls it. The **median** depends on position, so an extreme number counts only as "one more value on that side". The **range** depends on the two ends alone. The **standard deviation** describes how far values typically sit from the mean; the SAT expects you to compare it, not to compute it.

Watch one list change. For <code>4, 7, 8, 10, 11</code> the mean is <code>8</code>, the median is <code>8</code> and the range is <code>7</code>. Now add <code>38</code>. The mean jumps to <code>13</code>, the range to <code>34</code>, and the median only moves to <code>9</code>.

## How far can one new value push each measure?

Keep the list <code>4, 7, 8, 10, 11</code> and add a sixth number <code>x</code> of any size. The new median is the average of the 3rd and 4th values, and one extra number can shift those positions by only one place. So the median must land between <code>7.5</code> and <code>9</code>, whether <code>x</code> is 12 or a billion.

<div class="table-wrap"><table>
<thead><tr><th>Added value x</th><th>7 or less</th><th>7.5</th><th>8</th><th>9</th><th>10 or more</th></tr></thead>
<tbody><tr><td>New median</td><td>7.5</td><td>7.75</td><td>8</td><td>8.5</td><td>9</td></tr></tbody>
</table></div>

The mean has no such limit: it equals <code>(40 + x) ÷ 6</code> and grows as far as <code>x</code> does. That gives a fast way to reject choices. If an option claims the median of this list could become 11 after adding one value, it is impossible without any calculation.

## Question 1: one value is changed

A data set is <code>12, 15, 15, 18, 20</code>. The <code>20</code> was recorded wrongly and should be <code>50</code>. Which statement is true?

A) The mean and median both increase. B) Only the median increases. C) Only the mean increases. D) Neither changes.

**Answer: C.** The largest value got larger, so it is still in last place and the middle value stays <code>15</code>. The total rises by <code>30</code>, so the mean rises by <code>30 ÷ 5 = 6</code>, from <code>16</code> to <code>22</code>.

## Question 2: a value is removed

Nine numbers have a mean of <code>14</code>. One of them, <code>30</code>, is removed. What is the mean of the other eight?

Turn the mean into a total first: <code>9 × 14 = 126</code>. Take away the removed value: <code>126 − 30 = 96</code>. Divide by the new count: <code>96 ÷ 8 = 12</code>. **The new mean is 12.** A common wrong answer divides <code>96</code> by <code>9</code>, forgetting that the list is shorter.

## Question 3: same centre, different spread

Set P is <code>10, 10, 11, 11, 11, 12, 12</code>. Set Q is <code>5, 7, 9, 11, 13, 15, 17</code>. Which comparison is correct?

A) Q has the greater mean. B) P has the greater standard deviation. C) Q has the greater standard deviation. D) The standard deviations are equal.

**Answer: C.** Both sets have a mean and median of <code>11</code>. The values in P stay within <code>1</code> of the centre, while those in Q reach <code>6</code> away. No formula is needed: the set that is more spread out has the larger standard deviation.

## Question 4: every value changes together

A list of temperatures has a median of <code>18</code> and a range of <code>9</code>. A sensor error means <code>5</code> must be added to every reading. The new median is <code>23</code>, but the range stays <code>9</code>, because both ends moved by the same amount.

<div class="table-wrap"><table>
<thead><tr><th>Change to every value</th><th>Mean and median</th><th>Range and standard deviation</th></tr></thead>
<tbody>
<tr><td>Add 5</td><td>Increase by 5</td><td>No change</td></tr>
<tr><td>Subtract 2</td><td>Decrease by 2</td><td>No change</td></tr>
<tr><td>Multiply by 3</td><td>Multiplied by 3</td><td>Multiplied by 3</td></tr>
</tbody></table></div>

## How outliers show up in graphs

On a dot plot or histogram, look for a long tail. When a few values trail far to the right, they drag the mean above the median. A tail to the left drags it below. A roughly symmetric shape keeps the two close together. So a question that asks which is greater, the mean or the median, can often be answered from the picture alone.

Removing an outlier works in reverse. Taking away an unusually high value lowers the mean and the range noticeably, shrinks the standard deviation, and usually changes the median very little or not at all.

## When the added value equals the mean

One special case appears often enough to remember. Adding a new value that is exactly equal to the current mean leaves the mean unchanged, because the total grows by one "average share". It does pull the standard deviation down slightly, since you have added a value with no distance from the centre. Adding a value above the mean raises the mean, and adding one below lowers it, however large or small the rest of the list is.

## What to check before answering

Ask which measure the question names. Then ask whether the change affects the total, the middle position, the two ends, or the overall spread. If an answer choice says a measure "must" change, test it with a tiny list of your own such as <code>1, 2, 3</code>. It takes a few seconds and exposes statements that are only sometimes true.

For timed practice, use the [one-variable data questions](/sat/math/one-variable-data/). If your difficulty is with tables of counts instead, read [means from frequency tables](/guides/sat-math-practice-test-mean-median-and-data-questions/).

## Sources

The domain covered here is Problem-Solving and Data Analysis, as described by [College Board: the SAT Math section](https://satsuite.collegeboard.org/sat/whats-on-the-test/math). The questions are our own, not official test items. SAT® is a trademark of the College Board, which does not endorse this site.

## Frequently asked questions

### Can the median stay the same when the mean changes a lot?

Yes. Increasing the largest value raises the total, and with it the mean, without moving any value past the middle position.

### Do I ever need to calculate standard deviation on the SAT?

Questions of this kind ask you to compare spread. Judging how tightly the values cluster around the centre is enough.
