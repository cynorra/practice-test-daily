const math = ["College Board math content domains", "https://satsuite.collegeboard.org/sat/whats-on-the-test/math"];
const grammar = "https://owl.purdue.edu/owl/general_writing/grammar/";

export const reviewItems: Record<string, { question: string; solution: string; source: string[] }> = {
  "english-grammar-rules-adults": {
    question: "Edit this message before sending it. “Each of the invoices list a different address.” Which word needs changing?",
    solution: "Change “list” to “lists.” Cover the phrase “of the invoices” and read “Each lists a different address.” The plural noun next to the verb can distract you from the singular subject.",
    source: ["Purdue OWL grammar reference", grammar + "index.html"],
  },
  "english-pronoun-exam-prep-subject-object-and-reflexive-rules": {
    question: "“Nora sent Luis the draft after he called.” Replace both names with pronouns. Which forms fit?",
    solution: "“She sent him the draft after he called.” Nora performs the action, so use “she.” Luis receives the draft, so use “him.” In the final clause Luis performs a new action and takes the subject form “he.”",
    source: ["Purdue OWL on pronoun use", grammar + "pronouns/index.html"],
  },
  "how-to-improve-english-vocabulary": {
    question: "Compare “We reserve a room” with “We keep a room in reserve.” Which phrase tells you that the room is a backup?",
    solution: "“In reserve” means held for later use. In the first sentence, “reserve” is a verb meaning to book. Save both phrases on one card and try replacing “room” with “seat” tomorrow.",
    source: ["Merriam-Webster entry for reserve", "https://www.merriam-webster.com/dictionary/reserve"],
  },
  "sat-exam-questions-mastering-area-volume-and-scaling-traps": {
    question: "A designer doubles the radius of a cylindrical jar and leaves its height unchanged. Will the new jar hold eight times as much?",
    solution: "Only the radius changes in V = πr²h. Substituting 2r gives 4πr²h, or four times the capacity. A factor of eight would require doubling the height as well.",
    source: math,
  },
  "sat-math-practice-exponential-functions-traps": {
    question: "A signal loses 36% of its strength every two meters. Assuming exponential decay, what percentage does it lose in one meter?",
    solution: "After two meters the remaining fraction is 0.64. The signal retains the same fraction at each meter. Since 0.8 × 0.8 = 0.64, it retains 80% per meter. That means a 20% loss. Halving 36% would give a multiplier of 0.82, whose square is 0.6724.",
    source: math,
  },
  "sat-math-prep-exponent-rules-and-practice": {
    question: "A student simplifies (3x²)³ ÷ x⁴ to 3x² for nonzero x. Which factor did the student miss?",
    solution: "The outer power applies to 3 as well. Expand the numerator to 27x⁶, then subtract the denominator exponent to obtain 27x². The student’s result is missing a factor of 9. Setting x = 1 exposes the error immediately.",
    source: math,
  },
  "sat-math-practice-test-mean-median-and-data-questions": {
    question: "Four riders averaged 12 minutes on a route. A fifth rider brings the average to 14 minutes. Did that rider take 16 minutes?",
    solution: "The original total was 4 × 12 = 48 minutes. Five riders need 5 × 14 = 70 minutes, leaving 22 minutes for the fifth rider. Averaging 12 and 16 would give the single rider as much weight as the first four combined.",
    source: math,
  },
  "sat-test-questions-right-triangle-trigonometry": {
    question: "A ramp rises 5 feet over a horizontal run of 12 feet. A builder says the sine of its angle with the ground is 5/12. What ratio did the builder actually find?",
    solution: "Rise divided by horizontal run gives the tangent. The sloping length is √(5² + 12²) = 13 feet. Sine uses that length as the denominator, so the sine is 5/13.",
    source: math,
  },
  "sat-writing-practice-rhetorical-synthesis-notes": {
    question: "A library opened in 1982. It started a weekend shuttle in May. Weekend visits rose 40% from April to June. How can you report the increase without claiming a cause?",
    solution: "“Weekend visits in June were 40% higher than in April.” The comparison needs both months and the percentage. The opening year adds no evidence, and crediting the shuttle for the increase would go beyond the notes.",
    source: ["College Board reading and writing skills", "https://satsuite.collegeboard.org/sat/whats-on-the-test/reading-writing"],
  },
};
