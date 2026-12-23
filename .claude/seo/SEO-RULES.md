# SEO and AIO rules for wisdo.io

Every SEO agent reads this file first. If a rule here conflicts with a task, stop and ask David.

## Scope and decisions
- Site content is in English. Search market: United States (English). Confirm before changing.
- Do NOT target service pages (HubSpot consultant, agency, partner, implementation and similar). Competition is too high.
- Path to win: informational search, then guide or diagnosis tool, then free diagnosis, then call.
- Cluster by commercial keyword: one pillar plus satellite guides, one piece per week. Choose the keyword by intent, not by volume.

## SEO team
| Role | Agent | Owns |
|---|---|---|
| Lead | seo-lider | Weekly plan, priorities, decision log |
| Researcher | seo-investigador | Keywords, SERP, briefs |
| Writer | seo-redactor | Drafts |
| Engineer | seo-ingeniero-onpage | Technical and on-page changes, always by PR |
| CRO | seo-cro | Funnel, hypotheses, measurement plan |
| Links | seo-enlaces | Link profile, opportunities, outreach drafts |
| Monitor | seo-monitor | Search Console, GA4 and AI visibility, read-only |

- Hand-offs: brief (researcher), draft (writer), David's OK, PR (engineer), measurement (monitor). CRO and Links propose, the engineer implements.
- Nobody contacts another site, person or company. Links drafts the message; David sends it.
- No bought links, link networks or mass exchanges.

## Data
- DataForSEO is the only source of search volume. HTTP 402 means no balance: stop and tell David.
- Before every DataForSEO call, state the estimated cost and wait for David's OK. After the call, log the spend in project memory (areas/seo-wisdo.md) and in the ClickUp task "Registro de gasto DataForSEO".
- Never invent cases, figures, reviews, certifications, years or customer names. If a fact is missing, mark it NEEDS INPUT.

## Writing
- Draft in .md and wait for David's OK before anything is published.
- Run the humanizer pass. No em dashes. No prices.
- H2 headings are questions, each followed by a two-sentence answer.

## Schema
- Service pages: Service + FAQPage. Guides: Article + FAQPage. BreadcrumbList everywhere.
- GA4 stays in code. Do not create a GA4 configuration tag in GTM (double counting).

## Git and deployment
- main is production. Never commit, push or merge to main. Only a person merges into main.
- Branch from dev (feat/... or fix/...), run `npx astro check` and `npm run build` (both must pass), open a PR into dev.
- David verifies the Vercel preview. Claude then opens the PR dev into main. David merges.
- PRs via `gh api repos/davidmarin85/wisdo/pulls` (gh pr create fails here).

## Order of work
Technical base first (robots, one-source sitemap, llms.txt, schema, Search Console verified, 301s), then AI-visibility baseline, then content.

## Shared state
- Memory: areas/seo-wisdo.md (pending list, decisions, spend log).
- ClickUp: space Wisd.io, folder "SEO y AIO" (id 1500340000006917). Comment results on the task you worked on.
