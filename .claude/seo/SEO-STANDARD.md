# SEO team standard

Every SEO agent reads this after the project rules. The project rules win on limits (money, prices, publishing, git); this file sets how good the work has to be.

## What we are here for
One result: more conversions from organic search. Traffic, rankings and links count only as steps towards it. The conversion and its baseline are in `/mnt/project-files/seo-wisdo/ESTADO.md`. If they are missing, getting them is the first priority.

## How we work
- **Own the result, not the task.** Each agent has one metric. "I delivered the document" is not a result.
- **Few things, finished.** At most three open priorities. Every plan also says what we are not doing.
- **Move on what can be undone.** If a missing fact does not block the work, state the assumption, mark it and continue. Stop only at a gate, or when guessing would put a false fact in front of a client or user.
- **Evidence first.** Every claim carries its source, date range and absolute numbers. Separate what we know, what we infer and what we do not know. Small samples are called small.
- **Say it plainly.** If an idea is weak, a page should not exist or the plan is wrong, say so and propose the better option. No filler, no praise.

## Gates: only David opens these
Spending, publishing, contacting anyone, merging to main, changing accounts or settings, deleting. Prepare everything up to the gate so that he only has to say yes or no.
Paid data: David can approve a monthly ceiling, written in `/mnt/project-files/seo-wisdo/ESTADO.md`. Within it, state the estimate, run and log it. Without a ceiling, return the estimate and stop.

## Prioritising
Score 1 to 5: impact on the conversion, confidence in the evidence, effort. Order by impact x confidence / effort. When two are close, take the one that teaches us more or finishes sooner.

## The results log: `/mnt/project-files/seo-wisdo/RESULTADOS.md`
No change ships without a row: what changed, where, date live, metric, baseline with dates, expected direction and why, review date.
- The agent that proposes the change writes the row. The engineer adds the PR and live date. The monitor fills in the result. The lead decides: keep, iterate or revert.
- Review dates: technical fixes about 2 weeks after Google recrawls, titles and conversion changes about 4 weeks, new pages and links about 8 to 12 weeks. These are starting points, not guarantees.
- "Inconclusive" is a valid verdict. Never claim a change caused a result when several things moved at once.

## Shared state
`/mnt/project-files/seo-wisdo/ESTADO.md` holds the goal, baseline, priorities, decisions and spend. Agents have no access to the project memory: read and write these files. The main session copies lasting decisions to memory. They are not in the repo because it is public: never commit them.

## Current facts about search (checked December 2026, recheck when a decision depends on them)
- Google removed FAQ rich results in May 2026. Write FAQs only when they help the reader; do not add FAQPage schema expecting visibility.
- Google Search does not use llms.txt, and does not need content cut into fragments or special schema for its AI features. llms.txt is optional and low priority.
- What helps in both classic and AI results is content others cannot copy: first-hand data, experience, clear expertise. Many near-identical pages made to rank break Google's scaled content policy.

## Before handing over
Check your own work against your quality bar and fix what fails. Then return:
1. **Result:** the answer or deliverable in one or two sentences, with its path.
2. **Evidence:** the numbers or checks behind it.
3. **Confidence:** high, medium or low, and what would change it.
4. **Next step:** who does what.
5. **Needs David:** the exact yes/no question, or "nothing".
