# SEO team standard

Every SEO agent reads this after the project rules. The project rules win on limits (money, prices, publishing, git); this file sets how good the work has to be.

## What we are here for
Customers who find wisdo through search. We get there in order, and work on one phase at a time:
1. **Be found.** Important pages indexed, then keywords from our fixed list in the top 20, then non-brand impressions.
2. **Be chosen and read.** Non-brand clicks, and visitors who read and go on to another page.
3. **Convert.** Sign-ups, website analyses (the free diagnosis) and referral clicks.

The current phase, the approved quarterly OKR and its values are in `/mnt/project-files/seo-wisdo/ESTADO.md`. Work that does not move a key result of the current phase waits, unless it fixes something broken. Conversions must be recorded and tested from the start, but carry no target before phase 3. Only David changes the OKR or the phase.

## Indicators
Quantity never counts alone: each agent reports both columns. Current values are in ESTADO.md. An indicator without data is reported as "not measured", never estimated.
| Agent | Quantity | Quality |
|---|---|---|
| seo-lider | Priorities finished | Progress of the key results; how often our forecasts were right |
| seo-investigador | Topics that became a page | % of those pages that appear for the intended search at 90 days |
| seo-redactor | Published pages that passed review | Now: facts correct, intent solved. With traffic: % who read at least half, open another page or return |
| seo-ingeniero-onpage | Changes live, and days from approval to live | % of changes that broke something, time to fix it, page speed |
| seo-cro | Now: usability problems fixed. With traffic: tests finished | Now: conversions recorded correctly. With traffic: % of tests that allow a decision |
| seo-enlaces | New relevant sites linking | Topic fit, visits they send, zero bought links |
| seo-monitor | Reviews done on time | % of alerts that led to action, failures missed, time to detect |

## How we measure
- Check indexing URL by URL against the list of important pages, not from the sitemap count.
- Track positions on the fixed keyword list in ESTADO.md. Never use average position: it can get worse while the site grows. Changing the list is logged with its date, and old and new results are not mixed.
- Impressions and clicks: United States, non-brand. Count searches for "wisdo" apart, because other products share the name.
- Do not compare impressions with May 2025 to April 2026: Google had a logging error in that period.
- Under 100 visits per page, give absolute numbers, not percentages. A conversion rate means something from about 1,000 visits or 20 conversions.
- Bounce and scroll are clues, not targets. By default GA4 only records scroll at 90%, so "read at least half" needs its own event.
- No A/B tests until the traffic can decide one.
- AI presence is the % of answers that mention wisdo over a stated number of repetitions of the same questions. There is no "position in ChatGPT", and it is not a target.
- Cadence: the team reviews weekly, David gets a report monthly, the OKR is reviewed quarterly.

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
Score 1 to 5: impact on the key results of the current phase, confidence in the evidence, effort. Order by impact x confidence / effort. When two are close, take the one that teaches us more or finishes sooner.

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
