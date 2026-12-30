// Content dates of every non-guide page (shown on the page and used for <lastmod>).
// Change a date only when the page's content changes.
import { mathSkills, rwSkills } from "./lib/quiz/bank.js";
const D = "2026-11-01";
const paths = [
  "/", "/sat/", "/sat/math/", "/sat/reading-writing/", "/sat/timer/", "/sat/sat-to-act-converter/", "/sat/score-calculator/", "/sat/math-formulas/", "/guides/", "/how-we-write-questions/",
  "/about/", "/author/eren-simsir/", "/contact/", "/editorial-policy/", "/privacy/", "/terms/", "/disclaimer/",
  ...mathSkills().map((s) => s.href), ...rwSkills().map((s) => s.href),
];
export const PAGE_DATES = Object.fromEntries(paths.map((p) => [p, { published: D }]));
// English and TOEFL pages, added 2026-11-02.
export const ENGLISH_PATHS = ["/english/", "/english/english-level-test/", "/english/vocabulary-test/", "/english/grammar-test/", "/english/grammar-test/pronouns/", "/english/grammar-test/verbs/", "/toefl/"];
for (const p of ENGLISH_PATHS) PAGE_DATES[p] = { published: "2026-11-02" };

PAGE_DATES["/privacy/"] = { ...PAGE_DATES["/privacy/"], updated: "2026-12-29" };
PAGE_DATES["/author/eren-simsir/"] = { ...PAGE_DATES["/author/eren-simsir/"], updated: "2026-12-12" }; // bio: M.Sc. completed
for (const p of ["/", "/sat/", "/sat/math/", "/sat/reading-writing/", "/sat/score-calculator/", "/sat/sat-to-act-converter/", "/sat/timer/", "/sat/math-formulas/", "/english/", "/toefl/", "/privacy/", "/about/", "/editorial-policy/", "/how-we-write-questions/", "/author/eren-simsir/"]) PAGE_DATES[p] = { ...PAGE_DATES[p], updated: "2026-12-30" };

// Skill pages: worked-problem section added.
for (const s of [...mathSkills(), ...rwSkills()]) PAGE_DATES[s.href] = { ...PAGE_DATES[s.href], updated: "2026-12-30" };

export function pageDates(path) {
  const d = PAGE_DATES[path];
  if (!d) throw new Error(`No date for ${path} in src/page-dates.js`);
  return { published: new Date(d.published), updated: d.updated ? new Date(d.updated) : undefined };
}
export function lastModified(path) {
  const d = PAGE_DATES[path];
  return d ? d.updated ?? d.published : undefined;
}
