# PracticeTestsDaily (`practicetestsdaily.com`) — Project Memory & Change Log

## Editorial & AdSense Rules
- **No duplicate / colliding live pages:** Before promoting a draft from `rewrite-queue.json`, verify no published guide already covers the same worked problem set or topic.
- **Primary sources on every published guide:** Every published SAT/GRE/English guide must cite an official external source (College Board SAT Suite domain specs, Desmos calculator policy, ETS, Purdue OWL, Merriam-Webster).
- **No quality-gate weakening:** Keep all existing audit/test checks untouched.

---

## Change Log

### 2027-01-01 — Full-site audit (branch fix/adsense-audit)
- Math generators: extra templates for linear equations, linear functions, systems, inequalities and quadratics; a set no longer repeats a question; worked example is not repeated in the practice set; wording bugs fixed ("3th", "a increase", "Subtract −3").
- Author: M.Sc. is ongoing (not completed); data science role was an internship.
- Home page no longer has a quiz. Skill pages link to guides about that skill.
- Reading and Writing worked examples are separate items in `src/lib/quiz/worked.js`.
- Six queued guides got small text fixes.

### 2027-01-02 — AdSense audit fixes (branch `fix/adsense-report`)
- No ad script on about, contact, disclaimer, editorial-policy, terms (and 404). Privacy keeps it: its consent-change button needs it.
- All page titles are 65 characters or fewer. Two wrong-answer choices fixed in `verbs.js` and `level-test.js`.
- AI read of the 35 guides found no math or answer-key errors. This is not a human review; the editorial policy text is unchanged.
- The 6 edited guides are in the rewrite queue. If one is released before the merge, add its slug again.
- Still open: human review, original content, indexing, external links.

### 2026-12-30 — Accuracy and trust pass
- Later the same day: a worked-problem section on all 16 skill pages (`src/lib/quiz/deeper.js`); IndexNow sent all 79 URLs.
- Google indexing quota hit after 11 requests (also /sat/math-formulas/, two new guides, /sat/math/circles/). Next: the other 15 skill pages, starting with /sat/math/percentages/.
- Removed unsupported claims: score percentiles, raw-to-scaled chart, "80% of top colleges", CEFR/TOEFL/IELTS/SAT alignment table. TOEFL 1–6 table now matches ETS. Do not add numbers without a source.
- Site text must not say "hand-written" or "reviewed by the author"; the editorial policy states that AI tools help draft content.
- SAT pages use American spelling. No ad script on the 404 page.
- Search Console: 15 indexed / 57 not (report dated 12-25). Sitemap resubmitted; indexing requested for /sat/, /sat/math/, /sat/reading-writing/, /sat/score-calculator/, /sat/sat-to-act-converter/, /toefl/, /english/.
- Still open: indexing recovery and external links. Do not request an AdSense review before indexing improves.

### 2026-12-29 — Guide quality pass
- 30 guides updated: 3 rewritten (area/volume scaling, right-triangle trig, rhetorical synthesis), the rest got a topic-specific section. Queued in `scripts/data/rewrite-queue.json` (34 entries, 2/day, last around 2027-01-15). No new URLs.
- Keep added sections different in form from guide to guide; do not turn them into a repeated template.

### 2026-12-29 — AdSense rejection (low value content)
- Search Console: 15 indexed, 53 crawled-not-indexed; impressions fell to near zero around 19–22 Nov; no external links. Do not request a new review until indexing recovers.
- Auto-blog workflow DISABLED on GitHub (`gh workflow enable auto-blog.yml` to restore). Do not re-enable without the owner's say.
- Overlapping guides were rewritten with distinct angles (no URL removed, count unchanged). Corrected guides release 2/day from `scripts/data/rewrite-queue.json` via `release-rewrites.yml`. Firestore had been stale: editing a .md does not publish it.
- Own cookie banner removed; EEA/UK/CH consent is Google's Privacy & messaging message, shown by the AdSense script. Never add a second banner.

### 2026-12-16 — Deduplication & External Primary Sources
1. **Removed exact live duplicate:** Deleted `src/content/guides/sat-math-practice-test-mean-and-median-questions.md` (which duplicated the exact same 4 worked problems and figure as the already-published `sat-math-practice-test-mean-median-and-data-questions.md` and had a 27-vs-22 Math module typo). Fixed minor typo (`an practice test` → `a practice test`) in the kept guide.
2. **Added official external primary sources to all 8 published guides that lacked them (0 / 32 remaining without external sources):**
   - `english-grammar-rules-adults.md` (Purdue OWL)
   - `how-to-improve-english-vocabulary.md` (Merriam-Webster)
   - `sat-exam-questions-mastering-area-volume-and-scaling-traps.md` (College Board)
   - `sat-math-practice-exponential-functions-traps.md` (College Board)
   - `sat-math-practice-test-mean-median-and-data-questions.md` (College Board + Desmos policy)
   - `sat-math-prep-exponent-rules-and-practice.md` (College Board)
   - `sat-test-questions-right-triangle-trigonometry.md` (College Board)
   - `sat-writing-practice-rhetorical-synthesis-notes.md` (College Board)
