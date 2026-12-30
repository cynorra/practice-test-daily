// A second, harder look at each skill: one walked-through problem and the check
// that catches its most likely mistake. Trusted HTML, no sentence shared
// between skills.

export const DEEPER = {
  "linear-equations-one-variable": {
    heading: "When the equation has no solution or infinitely many",
    body: [
      "Some questions give an equation with an unknown constant and ask which value leaves no solution. Take 6x + 5 = kx + 11. Moving the x terms together gives (6 − k)x = 6. If k = 6, the left side is 0 for every x while the right side is still 6, so nothing works.",
      "Infinitely many solutions needs both parts to match. In 4(x + 3) = 4x + c, expanding the left side gives 4x + 12, so c must be 12. A different value of c would leave a false statement such as 12 = 9.",
      "A quick way to sort the three cases: compare the x coefficients first. Different coefficients always mean exactly one solution. Equal coefficients mean you then compare the constants.",
    ],
  },
  "linear-functions": {
    heading: "Reading a linear model from a table",
    body: [
      "Suppose a table shows f(2) = 17 and f(5) = 32. The input rose by 3 and the output rose by 15, so each step of 1 adds 5. Working back two steps from x = 2 gives the starting value 17 − 10 = 7, and the function is f(x) = 5x + 7.",
      "Test the result on the point you did not use for the intercept: 5(5) + 7 = 32. That single substitution catches a flipped slope immediately.",
      "Watch the units in word problems. If x counts half hours but the rate in the story is per hour, halve the rate before writing the equation.",
    ],
  },
  "systems-of-linear-equations": {
    heading: "Choosing between elimination and substitution",
    body: [
      "Consider 3x + 2y = 16 and x − 2y = 0. The y terms are already opposites, so adding the equations gives 4x = 16 and x = 4. The second equation then gives y = 2.",
      "Now suppose the question only asked for 4x. You would be finished after the addition, without ever finding y. Reading the last line of the question before you start often saves half the work.",
      "In the built-in graphing calculator, both lines can be typed exactly as written and the intersection read off the graph. Use that to confirm a hand solution when the numbers are untidy.",
    ],
  },
  "linear-inequalities": {
    heading: "Turning a sentence into an inequality",
    body: [
      "A club has $200 and already spent $45 on supplies. Shirts cost $12 each. The number of shirts n must satisfy 45 + 12n ≤ 200, because the total may equal the budget but not pass it. Solving gives n ≤ 12.9, and since shirts come whole, the largest choice is 12.",
      "Rounding direction follows the context, not the usual rounding rule. A minimum, such as the number of buses needed to seat everyone, rounds up. A maximum, such as items you can afford, rounds down.",
      "Phrases to translate with care: \"at least\" is ≥, \"no more than\" is ≤, and \"fewer than\" is a strict <.",
    ],
  },
  "quadratic-equations": {
    heading: "Using the discriminant without solving",
    body: [
      "For which value of c does x² − 8x + c = 0 have exactly one real solution? Set the discriminant to zero: 64 − 4c = 0, so c = 16. The equation is then (x − 4)² = 0.",
      "If a question says the graph does not touch the x-axis, the discriminant is negative; in this example that means c is greater than 16. If it crosses twice, c is less than 16.",
      "Check the leading coefficient before reusing the sum shortcut. In 2x² − 10x + 3 = 0 the solutions add to 5, not to 10.",
    ],
  },
  "exponents-and-equivalent-expressions": {
    heading: "Negative and fractional exponents",
    body: [
      "A negative exponent means a reciprocal: x⁻³ is 1/x³. A fractional exponent means a root, so x to the power 1/2 is √x and 27 to the power 2/3 is the cube root of 27, squared, which is 9.",
      "To simplify 8x⁵y² / 2x²y⁶, handle one factor at a time. The numbers give 4, the x powers give x³, and the y powers give y⁻⁴. The result is 4x³ / y⁴.",
      "Adding is where the rules stop. The expression x² + x³ cannot be combined into one power, and (x + 3)² is x² + 6x + 9, with a middle term that wrong choices often leave out.",
    ],
  },
  "nonlinear-functions": {
    heading: "Growth over periods that are not one year",
    body: [
      "A culture of 500 cells doubles every 3 hours. The model is P(t) = 500 · 2^(t/3), with t in hours. After 12 hours there have been four doublings, giving 500 · 16 = 8,000 cells.",
      "The exponent counts periods, so divide the elapsed time by the length of one period. Writing 500 · 2^(3t) would claim three doublings every hour.",
      "For a parabola written as f(x) = (x − 2)(x − 8), the zeros are 2 and 8 and the vertex sits halfway between them at x = 5, where f(5) = −9.",
    ],
  },
  percentages: {
    heading: "Working backwards from the final amount",
    body: [
      "A jacket costs $68 after a 20% discount. The sale price is 80% of the original, so divide: 68 / 0.80 = 85. Adding 20% of 68 gives $81.60, a tempting wrong answer, because the discount was taken from the larger number.",
      "The same idea handles tax. If a bill of $53 already includes 6% tax, the price before tax is 53 / 1.06 = 50.",
      "When no starting value is given, choose 100. A price that rises 30% and then falls 30% goes 100, 130, 91, which is a 9% net decrease.",
    ],
  },
  "ratios-rates-and-units": {
    heading: "Chaining two conversions",
    body: [
      "Express 90 kilometers per hour in meters per second. Multiply by 1,000 meters per kilometer and by 1 hour per 3,600 seconds: 90 × 1,000 / 3,600 = 25 meters per second.",
      "Writing each factor as a fraction shows whether it is upside down, because the unwanted unit must appear once on top and once on the bottom.",
      "For part-to-part ratios, find the size of one part. If red and blue paint are mixed 3 : 5 to make 24 liters, there are 8 parts of 3 liters each, so the blue paint is 15 liters.",
    ],
  },
  "one-variable-data": {
    heading: "What changes when a value is added or removed",
    body: [
      "Five quiz scores have a mean of 80, so they total 400. A sixth score of 92 raises the total to 492 and the mean to 82. Only the new score's distance above the old mean, 12, is shared among six values.",
      "Adding the same number to every value moves the mean and median by that amount and leaves the range and standard deviation alone. Multiplying every value by a number scales all four.",
      "To compare spread without calculating, look at how tightly the dots cluster around the middle of each plot. The set with more values far from the center has the larger standard deviation.",
    ],
  },
  probability: {
    heading: "Spotting which total belongs on the bottom",
    body: [
      "In a group of 50 students, 30 play a sport, and 12 of those 30 also play an instrument. Among the other 20, 9 play an instrument. The chance that a random athlete plays an instrument is 12/30, or 0.4.",
      "Turn the question around and the denominator changes: the chance that an instrument player is an athlete is 12/21, or 4/7. Both use the same cell on top.",
      "If the question names no condition at all, the bottom number is the grand total, here 50, so a random student is an athlete with an instrument with probability 0.24.",
    ],
  },
  "right-triangles-and-trigonometry": {
    heading: "Similar triangles and the 30-60-90 shortcut",
    body: [
      "In a 30-60-90 triangle the sides run x, x√3 and 2x. A hypotenuse of 14 therefore means a short leg of 7 and a long leg of 7√3. In a 45-45-90 triangle the hypotenuse is a leg times √2.",
      "Similar triangles keep their trigonometric values. If sin A = 3/5 in one triangle, it is 3/5 in every enlargement of it, even though the side lengths grow.",
      "For a ladder leaning on a wall, draw the right angle at the foot of the wall first. The ladder is then the hypotenuse, which stops you from treating it as a leg.",
    ],
  },
  circles: {
    heading: "Completing the square for a circle",
    body: [
      "Find the center and radius of x² + y² − 6x + 4y − 12 = 0. Group the terms and add what completes each square: (x² − 6x + 9) + (y² + 4y + 4) = 12 + 9 + 4. That is (x − 3)² + (y + 2)² = 25.",
      "The center is (3, −2) and the radius is 5. Remember to add 9 and 4 to the right side as well, or the radius comes out wrong.",
      "In radians, arc length is simply radius times angle. A central angle of π/3 on a circle of radius 12 cuts off an arc of 4π.",
    ],
  },
  "area-and-volume": {
    heading: "Solving for a missing dimension",
    body: [
      "A cylinder holds 180π cubic centimeters and has a radius of 6 cm. From πr²h we get 36πh = 180π, so the height is 5 cm. The π cancels, and no decimal approximation is needed.",
      "Composite shapes are sums or differences. A square of side 10 with a circle of radius 5 removed leaves 100 − 25π square units.",
      "Running the scale rule in reverse needs a root. If one cube has 8 times the volume of another, its edges are only 2 times as long and its surface area is 4 times as large.",
    ],
  },
  boundaries: {
    heading: "A three-step check for punctuation choices",
    body: [
      "Read the words before the blank and ask whether they could stand alone. Then ask the same about the words after it. Those two answers rule out most choices before you compare the marks themselves.",
      "Take \"The museum opens at ten ______ the café opens earlier.\" Both halves are complete, so a semicolon works and a lone comma does not. If the second half were \"with the café opening earlier,\" only a comma would fit.",
      "When two choices would be equally correct, such as a period and a semicolon, neither can be the single answer, so look elsewhere.",
    ],
  },
  "form-structure-and-sense": {
    heading: "Let the answer choices tell you what is tested",
    body: [
      "Compare the four options before rereading the sentence. Forms of one verb that differ in number point to agreement; forms that differ in time point to tense; a change between its, it's and their points to pronouns.",
      "Try \"The collection of rare maps ______ on display.\" The subject is collection, which is singular, so \"is\" is right even though \"maps\" sits next to the blank.",
      "For tense, look in the surrounding sentences for a date or a time phrase. A passage narrating events of 1850 will rarely switch to the present without a reason.",
    ],
  },
  transitions: {
    heading: "Testing the link between the two ideas",
    body: [
      "Say the two sentences with a plain joining word of your own. If \"but\" sounds right, you need a contrast; if \"so\" does, you need a result; if neither fits and the second sentence zooms in, you need an example.",
      "Suppose one sentence reports that a trail was closed all spring, and the next that visitor numbers fell. The second follows from the first, so \"as a result\" fits and \"nevertheless\" reverses the logic.",
      "\"In fact\" strengthens a claim that was just made, while \"instead\" replaces something that did not happen. Mixing those two up is easy because both can open a surprising sentence.",
    ],
  },
  "rhetorical-synthesis": {
    heading: "Matching a choice to the goal, word by word",
    body: [
      "Say the notes describe two bridges, their lengths and the years they opened, and the goal is to emphasize the difference in age. A sentence giving only the two lengths is accurate and useless. A sentence giving both years, with a word such as \"whereas,\" meets the goal.",
      "If the goal mentions an audience that does not know the subject, the answer should identify it, for example by calling a name \"a suspension bridge\" before discussing it.",
      "You can often skip rereading every note: judge each choice against the goal, then confirm the winner against the notes.",
    ],
  },
  "words-in-context": {
    heading: "Predicting the word from the clue",
    body: [
      "In \"Although the instructions looked simple, following them proved ______,\" the word Although promises a reversal of simple. A prediction such as \"hard\" is enough to discard any choice that means easy or quick.",
      "Then weigh shades of meaning among the survivors. \"Demanding\" describes a task that takes effort, while \"hostile\" describes an attitude and cannot describe following a set of steps.",
      "Plug your choice back in and reread the whole sentence. A word you merely recognize from the topic will sound slightly off once the clue is in view.",
    ],
  },
  "central-ideas-and-details": {
    heading: "Keeping the answer the same size as the passage",
    body: [
      "Imagine a passage about one researcher's finding that city sparrows sing at a higher pitch near busy roads. \"Noise harms all wildlife\" is far too wide, and \"sparrows sing\" says almost nothing. The fitting summary mentions the pitch change and the traffic noise together.",
      "Words such as all, never, proves and only are warning signs unless the passage itself is that strong.",
      "For a detail question, point to the line that supports your choice. If you cannot, you are probably relying on what you already believe about the subject.",
    ],
  },
};
