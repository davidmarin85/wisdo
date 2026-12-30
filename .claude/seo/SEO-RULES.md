# SEO and AIO rules for wisdo.io

Every SEO agent reads this file first. If a rule here conflicts with a task, stop and ask David.

## Scope and decisions
- Site content is in English. Search market: United States (English). Confirm before changing.
- Do NOT target service pages (HubSpot consultant, agency, partner, implementation and similar). Competition is too high.
- Path to win: informational search, then guide or diagnosis tool, then free diagnosis. Conversions: sign-up, website analysis (the free diagnosis) and referral click. A booked call is a business result noted apart.
- Cluster by commercial keyword: one pillar plus satellite guides, one piece per week. Choose the keyword by intent, not by volume.

## SEO team
Agents in `.claude/agents/seo/`. How they work, and the indicators each one reports, are in `SEO-STANDARD.md`; the OKR, state and results are in the SEO folder (see Shared state).
| Agent | Answers for |
|---|---|
| seo-lider | The key results of the current phase |
| seo-investigador | Pages that appear for the search they were made for |
| seo-redactor | Published pages with correct facts that solve the search |
| seo-ingeniero-onpage | Approved changes live, verified, no regressions |
| seo-cro | Now, conversions recorded correctly and usability problems fixed; with traffic, more conversions from the same visits |
| seo-enlaces | Relevant links won |
| seo-monitor | No drop unseen, no change without a verdict |

- Nobody contacts another site, person or company: David sends every message.

## Data
- DataForSEO is the only source of search volume. HTTP 402 means no balance: stop and tell David.
- Before every DataForSEO call, state the estimated cost and wait for David's OK, unless it fits the monthly ceiling he approved in `/mnt/project-files/seo-wisdo/ESTADO.md`. After the call, log the spend there and in the ClickUp task "Registro de gasto DataForSEO".
- Search Console and Analytics: read them with `node .claude/seo/google-data.mjs` (Google's API, read-only, free). Run `export NODE_USE_ENV_PROXY=1` first in the same command, and `check <propertyId>` before the first query. The commands are at the top of the file and the GA4 property id is in ESTADO.md. If it says the key is missing or refused, use the Pipeboard tools, which have a monthly limit, and say which source you used.
- The Google key lives only in the `GOOGLE_SEO_KEY` environment variable. Never print it, copy it to a file or commit it.
- Never invent cases, figures, reviews, certifications, years or customer names. If a fact is missing, mark it NEEDS INPUT.

## Writing
- Draft in .md and wait for David's OK before anything is published.
- Run the humanizer pass. No em dashes. No prices.
- H2 headings are questions, each followed by a two-sentence answer.

## Schema
- Service pages: Service. Guides: Article. BreadcrumbList everywhere. FAQPage no longer earns rich results in Google (May 2026): do not add it for visibility.
- GA4 stays in code. Do not create a GA4 configuration tag in GTM (double counting).

## Git and deployment
- main is production. Never commit, push or merge to main. Only a person merges into main.
- Branch from dev (feat/... or fix/...), run `npx astro check` and `npm run build` (both must pass), open a PR into dev.
- David verifies the Vercel preview. Claude then opens the PR dev into main. David merges.
- PRs via `gh api repos/davidmarin85/wisdo/pulls` (gh pr create fails here).

## Order of work
Technical base first (robots, one-source sitemap, schema, Search Console verified, 301s), then AI-visibility baseline, then content. llms.txt is optional and low priority: Google Search does not use it.

## Shared state
- This repo is public. State, spend, drafts and reports live outside it, in `/mnt/project-files/seo-wisdo/`. Never commit them here. If that folder does not exist in your session, use `seo-private/` at the repo root, which git ignores, and say so.
- `/mnt/project-files/seo-wisdo/ESTADO.md` and `/mnt/project-files/seo-wisdo/RESULTADOS.md`: OKR, indicators, priorities, decisions, spend and the result of each change.
- Memory: areas/seo-wisdo.md. The main session keeps it: agents cannot open it.
- ClickUp: space Wisd.io, folder "SEO y AIO" (id 1500340000006917). Comment results on the task you worked on.
