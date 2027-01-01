// Worked examples for the Reading and Writing skill pages (not part of the
// practice sets), and the guides that belong to each skill page.
const Q = "Which choice completes the text so that it conforms to the conventions of Standard English?";
export const WORKED = {
  boundaries: {
    stem: `The museum's newest gallery is small ______ it holds more than two hundred objects.\n${Q}`,
    choices: ["small,", "small", "small, but", "small; but,"], answer: 2,
    explanation: ["Both sides could stand alone as sentences.", "A comma by itself would be a splice and no mark at all would be a run-on.", "A comma followed by \"but\" joins them and keeps the contrast."],
  },
  "form-structure-and-sense": {
    stem: `A box of old photographs ______ on the top shelf of the closet.\n${Q}`,
    choices: ["sit", "sits", "are sitting", "have sat"], answer: 1,
    explanation: ["The subject is \"box\", not \"photographs\".", "A singular subject needs the singular verb \"sits\"."],
  },
  transitions: {
    stem: "The bakery planned to close for a week of repairs. ______ the work was finished in three days, and it reopened early.\nWhich choice completes the text with the most logical transition?",
    choices: ["Likewise,", "For example,", "Therefore,", "However,"], answer: 3,
    explanation: ["The second sentence goes against the plan in the first.", "Only \"However\" signals that kind of contrast."],
  },
  "rhetorical-synthesis": {
    stem: "While researching a topic, a student has taken the following notes:\n• A town library lends tools as well as books.\n• The tool collection began in 2019.\n• Drills are borrowed more often than any other tool.\nThe student wants to say which tool is most popular. Which choice most effectively uses the notes to accomplish this goal?",
    choices: ["The library's tool collection began in 2019.", "Of all the tools the library lends, drills are borrowed most often.", "The town library lends both books and tools.", "Tools can be borrowed from some libraries."], answer: 1,
    explanation: ["The goal is popularity.", "Only this sentence names the tool that is borrowed most; the others are accurate or general but miss the goal."],
  },
  "words-in-context": {
    stem: "The instructions were so ______ that even first-time users assembled the shelf without asking for help.\nWhich choice completes the text with the most logical and precise word?",
    choices: ["clear", "lengthy", "unusual", "strict"], answer: 0,
    explanation: ["The clue is that beginners needed no help.", "\"Clear\" explains that result; length, novelty or strictness would not."],
  },
  "central-ideas-and-details": {
    stem: "A community garden began with six plots on an empty lot. Demand grew each spring, and the group added raised beds, a tool shed and a shared compost area. Today more than forty households grow food there.\nWhich choice best states the main idea of the text?",
    choices: ["Compost is necessary for growing food.", "Empty lots are common in many towns.", "A small community garden expanded as interest in it grew.", "The tool shed was the garden's first addition."], answer: 2,
    explanation: ["Every sentence tracks the garden's growth.", "The other choices are unsupported or cover a single detail."],
  },
};

export const RELATED = {
  "linear-equations-one-variable": ["sat-linear-equations-and-functions", "sat-math-practice-questions", "sat-practice-daily-skill-prep-for-math-reading-writing"],
  "linear-functions": ["sat-linear-equations-and-functions", "sat-math-practice-exponential-functions-traps"],
  "systems-of-linear-equations": ["sat-systems-of-equations", "sat-linear-equations-and-functions"],
  "linear-inequalities": ["sat-math-practice-guide-to-linear-inequalities-and-sign-traps", "mastering-sat-math-practice-linear-inequalities"],
  "quadratic-equations": ["sat-quadratic-equations", "sat-math-prep-exponent-rules-and-practice"],
  "exponents-and-equivalent-expressions": ["sat-math-prep-exponent-rules-and-practice", "sat-quadratic-equations"],
  "nonlinear-functions": ["sat-math-practice-exponential-functions-traps", "sat-quadratic-equations"],
  percentages: ["sat-percentage-problems", "mastering-sat-math-questions-on-ratios-and-rates"],
  "ratios-rates-and-units": ["mastering-sat-math-questions-on-ratios-and-rates", "sat-percentage-problems"],
  "one-variable-data": ["sat-math-practice-test-mean-and-median-questions", "sat-math-practice-test-mean-median-and-data-questions"],
  probability: ["sat-probability-two-way-tables", "sat-math-practice-test-mean-median-and-data-questions"],
  "right-triangles-and-trigonometry": ["sat-test-questions-right-triangle-trigonometry", "sat-circle-questions"],
  circles: ["sat-circle-questions", "sat-exam-questions-mastering-area-volume-and-scaling-traps"],
  "area-and-volume": ["sat-exam-questions-mastering-area-volume-and-scaling-traps", "sat-circle-questions"],
  boundaries: ["sat-grammar-rules", "sat-reading-practice-questions"],
  "form-structure-and-sense": ["sat-grammar-rules", "english-verb-tenses-chart"],
  transitions: ["sat-transitions-questions", "sat-reading-practice-questions"],
  "rhetorical-synthesis": ["sat-writing-practice-rhetorical-synthesis-notes", "sat-transitions-questions"],
  "words-in-context": ["sat-vocabulary-words-in-context", "sat-reading-practice-questions"],
  "central-ideas-and-details": ["sat-reading-questions-central-ideas-and-details", "sat-reading-practice-questions"],
};
