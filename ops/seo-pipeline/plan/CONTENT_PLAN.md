# SEO content plan for www.pgak.co.in

**The living plan.** Written 30 Nov 2026 from the owner's guide; the owner asked for it to be worked every day. The pipeline reads and updates the files next to this one:

| File | What it holds | Who updates it |
| --- | --- | --- |
| `pages.json` | Every live page: primary query, supporting queries, status, note | Research results (`plan.mjs record-research`); a working session |
| `queue.json` | The only page changes the pipeline may make, in order, with exact replacements, check-first research, metric and revert rule | A working session; the owner's yes (`owner_ok`) |
| `changes.json` | Every change with its 14- and 30-day checkpoints and their verdicts | `plan_commit.sh` (cloud) adds; the Mac part records checks |
| `page_state.json` | When each live page's visible text last changed (daily snapshot) | The Mac part (`plan.mjs snapshot`) |

Daily: the cloud part (RUNBOOK step 8) does up to two research items and at most one READY page change; the Mac part (MAC_RUNBOOK on the owner's Mac) refreshes the snapshot, runs due checkpoints against Search Console and applies the revert rules. Posts: one on Monday, Wednesday and Friday (owner, 30 Nov 2026), each passing the commodity test in `research.mjs`.

---

## 2. Where the numbers come from

| Source | Scope | Pulled |
| --- | --- | --- |
| Google Search Console, property `sc-domain:pgak.co.in` | 1 Sep – 29 Nov 2026 (90 days), web search, by page and by query + page | 30 Nov 2026 |
| Google Ads Keyword Planner, account PGAK INNOVATION PVT. LTD., "Discover new keywords" | India, English, Google search, Nov 2025 – Oct 2026; 96 keywords in 7 batches | 30 Nov 2026 |
| Live site crawl | 240 sitemap URLs: title, H1, description, word count, text overlap between pages | 30 Nov 2026 |

**Limits, stated plainly:**
- **No keyword difficulty (KD).** No Semrush, Ahrefs or DataForSEO account is connected. Every query below is written *query (volume / KD n/a, bid)*. Keyword Planner's "competition" column measures advertisers, not ranking difficulty, so it is not used as KD.
- **Volumes are ranges** (100–1K, 1K–10K): the Ads account has no spend, so Keyword Planner hides exact numbers.
- **"Top of page bid (high)" is used as the CPC buyer signal.** "—" means Keyword Planner had no bid data.
- **Search Console hides most queries.** Only 25% of the site's 15,242 impressions in 90 days come with a visible query (495 query rows). Rows marked "None yet" may still get traffic from hidden queries.
- **Keywords Keyword Planner did not return** (for example "attendance system for factory", "school security system", "cctv installation ludhiana") are recorded as no data, not zero.

**What the 90 days say:**
- 221 clicks and 15,242 impressions in total. 54 of the clicks with a visible query came from people searching "pgak". Non-brand search barely converts yet.
- Of 113 articles, 80 had at least one impression and 27 at least one click.
- The 32 articles dated November 2026 had 104 impressions and 0 clicks between them. The 81 older articles had 9,352 impressions and 68 clicks. November posts are under 30 days old, so this is early, but no November post is earning yet.

## 1. The rules, and where pgak.co.in breaks them today

| Rule | State today | What it means |
| --- | --- | --- |
| One primary query per page | Broken on the main money query. "Video analytics software" is chased by the home page (H1 "AI video analytics software for your existing CCTV"), `/video-analytics-software`, `/insights/what-is-video-analytics-software` and `/insights/video-analytics-software-for-existing-cctv` (published 25 Nov). `/video-analytics-software` sits at position 37–58. | Assign it to `/video-analytics-software` and move the others off it (section 3). |
| | Two articles answer "how many days does CCTV store footage". `cctv-storage-how-many-days` (Sep) has 2,406 impressions at position 8. `cctv-footage-storage-how-many-days` (18 Nov, from the pipeline) has 34 at position 24. | Merge the newer one into the older one with a 301. |
| | Four other pairs overlap: loitering detection, intruder detection, the PPE guide vs the PPE page, and two "diagnose before replacing" attendance articles. | Listed in the page sheet. |
| One change per page per 14 days | Broken across the site. Since 16 Nov at least five writers have edited `main`: the cloud pipeline, a Codex automation that publishes posts, a Codex automation that edits existing pages almost daily ("Clarify…", "Qualify…": 16 commits this month), ankur817's pull requests, and this session (site-audit fixes on 25–26 Nov, ELV pages on 29 Nov). Almost every page changed between 16 and 29 Nov. | No change can be measured until edits stop overlapping. Section 7 sets a clean start. |
| Commodity test (2 of 5) | The daily posts rarely pass. They are researched and honest, but they have no first-party results and no original data, and the byline (Aditya Mittal) is not the person who wrote them. Some have a useful table. | The real first-party material that exists: the recorded demonstrations (glove detection, sack counting, hot-work test, fitted ANPR camera), the 11 calculators, the ELV sample coverage model, and anything the owner can supply. |
| Intent before volume | The articles that get impressions are mostly reader queries (AEBAS, "late mark", storage days). The money pages rank 10–58. | Effort goes to the money pages first (section 3), then articles that support them. |
| Honesty over coverage | Already strong (claims register, no public prices, no fake results). | Two conflicts below: the pricing page and the price article. |

**Pricing conflict.** The guide says a pricing page without real price ranges should not target price queries. The owner's rule is that no price is published. Both point the same way: `/pricing` stays as a quote page and does not target "ai cctv camera price" (100–1K, bid ₹5). `/insights/ai-cctv-price-in-india-what-it-should-cost` (540 impressions, position 9) contains figures such as ₹40,000 and ₹600. Check that those are sourced market examples and not PGAK prices before giving it any price query.

## 3. Existing pages: money and service pages

Status values are the guide's: Proposed, Shipped (date), Waiting, Hold, Done. KD is n/a for every row. Only these rows have a researched query; every other page is in the sheet.

| Page | Primary query | Supporting queries | First change | Status |
| --- | --- | --- | --- | --- |
| `/video-analytics-software` | video analytics software (100–1K / KD n/a, bid ₹153) | ai video analytics (100–1K, ₹165); cctv video analytics software (10–100, ₹138) | Title and meta only, once the home page and the two articles have moved off this query | Proposed |
| `/` (home) | ai cctv (100–1K, ₹80) | pgak (brand); ai cctv software (10–100, ₹124) | Title and H1 off "video analytics software", onto "AI CCTV for existing cameras". Not before 13 Dec (edited 29 Nov). | Proposed |
| `/ai-intruder-detection` | intruder detection system (1K–10K, ₹139) | intruder detection (100–1K, ₹164) | Title and meta only. Check first: "network intruder detection system" is IT security, a different intent. | Proposed |
| `/smart-perimeter-protection` | perimeter intrusion detection system (100–1K, ₹136) | perimeter intrusion detection | Title and meta; must not target "intruder detection system" | Proposed |
| `/face-recognition-attendance-system` | face recognition attendance system (1K–10K, ₹148) | face attendance system (100–1K); attendance system using face recognition (100–1K, ₹237) | Title and meta only | Proposed |
| `/biometric-attendance` | ai attendance system (100–1K, ₹103) | none | Check first: "biometric attendance system" (1K–10K, ₹173) searchers want fingerprint machines, which PGAK does not sell. If the results confirm it, give this page "ai attendance system" or merge it into the face-recognition page. | Proposed |
| `/anpr-number-plate-recognition` | anpr system (100–1K, ₹42) | number plate recognition system (100–1K, ₹54); anpr camera (1K–10K, ₹42) | Title and meta. ANPR is "limited pilot" in the claims register, so the page must not claim more. | Proposed |
| `/ppe-kit-detection` | ppe detection (100–1K, no bid data) | none | `/features/guides/ppe-detection` stops targeting it | Proposed |
| `/cctv-installation-company` | cctv installation company (100–1K, ₹43) | none | None until the "near me" route is settled: "cctv installation near me" (10K–100K) is won by Business Profiles, and all three PGAK profiles are unverified | Proposed |
| `/ai-cctv-ludhiana` | cctv camera ludhiana (100–1K, ₹12) | cctv installation ludhiana (no data) | Title and meta | Proposed |
| `/commercial-cctv` | commercial cctv (100–1K, ₹30) | none | Title and meta | Proposed |
| `/industrial-cctv` | industrial cctv (100–1K, ₹57) | none | Title and meta; decide its split with `/factory-security` first | Proposed |
| `/factory-security` | factory security system (10–100, ₹155) | none | Rewrite the shared template text (48–51% identical to 3 other pages) | Proposed |
| `/remote-cctv-monitoring` | remote cctv monitoring (10–100, ₹76) | none | Title and meta | Proposed |
| `/calculators/cctv-storage` | cctv storage calculator (1K–10K, no bid data) | none | Title and meta; the article keeps "how many days" queries | Proposed |
| `/insights/cctv-storage-how-many-days` | cctv camera storage capacity in days (100–1K) | how many days cctv footage is stored | Receives the 301 from the duplicate article | Done |
| `/hospital-security` | hospital security system (10–100, no bid data) | none | None yet | Proposed |
| `/features/loitering-detection` | loitering detection (100–1K, no bid data) | loitering detection system | The article on the same topic stops targeting it | Proposed |
| `/elv-consulting` | elv consultant (10–100) | elv design (10–100) | None before 13 Dec (new on 29 Nov). Check first whether "elv system" (1K–10K) is definition searches; if so, it becomes a section here, not a page. | Waiting |
| `/elv-consulting/cctv-design` | cctv design (10–100) | cctv layout; cctv camera placement; cctv blind spot (each 10–100) | None before 13 Dec | Waiting |
| `/elv-consulting/network-cabling-design` | None yet | structured cabling (100–1K, ₹101) | Check first: "structured cabling" searchers want installers, and we only design | Waiting |
| `/pricing` | Not a price target | none | None | Hold |
| Other solution pages (warehouses, offices, school, retail, residential, multi-site, desk tracking, NRI) | None yet: Keyword Planner returned no data or under 100 a month | none | None | Hold |
| `/about`, `/contact`, `/leadership`, hubs, legal pages | Not a search target | none | None | Done |

**Overlaps to remove** (owner approved all three on 30 Nov 2026: "Yes, all three"; queue items Q4, Q2, Q3, scheduled from 15, 16 and 17 Dec, one a day, each subject to the 14-day rule):
1. `/insights/cctv-footage-storage-how-many-days` → 301 to `/insights/cctv-storage-how-many-days`.
2. `/insights/what-is-video-analytics-software` → move its best section into `/video-analytics-software`, then 301. Definition posts are the weakest page type.
3. `/insights/video-analytics-software-for-existing-cctv` (the owner's 25 Nov article) → its "who will act on the alerts" section moves into `/insights/add-ai-to-existing-cctv-cameras` (186 impressions), which is marked updated, then 301.
4. Loitering, intruder detection and PPE: each article or guide gets a "must not target X" note, and its title moves off the feature or solution page's query.

## 4. New pages, in priority order

Keyword Planner shows few gaps: most money queries already have a page that ranks badly. So the plan is mainly to fix and focus, not to add pages.

1. **No new money page this round.** The queries with volume and a buyer bid (intruder detection, face recognition attendance, video analytics software, ANPR) all have pages already. Fix those first.
2. **"cctv amc" service page (Ludhiana)** — targets cctv amc (100–1K, ₹49), which the article holds at position 23 today.
   - Ships only if: PGAK actually sells an AMC, with a written scope.
   - If it ships, the article keeps the "what should an AMC include" sub-questions.
3. **"face attendance machine vs camera-based attendance"** — targets face attendance machine (1K–10K, ₹111).
   - Needs a "when to choose the machine" section. Without it, it reads as sales copy.
   - Check first: `/insights/face-recognition-attendance-vs-biometric-machine` already exists (37 impressions). Rework that before writing a new one.
4. **Blocked: "anpr camera price" (1K–10K)**, and any other price page. No public prices means no price page.

## 5. Page clusters

| Cluster | Pages | Commodity test today | Action |
| --- | --- | --- | --- |
| City pages `/ai-cctv-<city>` | 18 | Passes the "not a swapped word" test: average text overlap between them is 10%, highest 14%. | "cctv camera <city>" has 100–1K a month in most cities, but that searcher wants a local shop or installer. Before giving any city page that query, confirm PGAK installs or has a dealer there. Only Ludhiana is confirmed (own team). |
| Country pages `/ai-cctv-software-<country>` | 5 | Distinct text | Noindexed 2 Dec 2026 (owner): doorway-page risk, no local install. Under 15 impressions each in 90 days. Out of the sitemap; do not plan changes. |
| Template solution pages (`/factory-security`, `/multi-site-cctv-monitoring`, `/ai-intruder-detection`, `/face-recognition-attendance-system`, `/ai-cctv-for-warehouses`) | 5 | Fails. 47–51% of their text is shared boilerplate. | Rewrite the shared blocks per page (one page per 14 days), starting with the two that have real queries: intruder detection and face recognition attendance. |
| Attendance pages `/attendance-system-for-<x>` | 5 | About 31–33% shared | Hold. No researched query; each must not target "face recognition attendance system". |
| Features `/features/*` | 31 | Mixed | Every feature page must not target the query of its solution page (intrusion alerts → `/ai-intruder-detection`, face recognition → the attendance page, vehicle and ANPR → the ANPR page). |
| ELV `/elv-consulting/*` | 3 | Passes: original data (the sample model computes its own coverage) and a table competitors don't publish (reach by image-detail level). | Waiting. New on 29 Nov. |

## 6. On-page checklist

Adopted as written. pgak.co.in already enforces part of it in code: titles 50–60 characters, descriptions up to 155, one H1, and a source link for every number. Gaps:
- **Visible last-updated date.** Articles show "Updated" only when a post has an `updated` field. The Codex edits to existing posts change content without setting it, so the page and its `dateModified` don't show the change.
- **Answer first.** Not checked automatically.
- **Disclosure when mentioning our own product.** Written into the ELV pages; not checked automatically on articles.

## 7. Checkpoints

**Clean start.** Almost every page changed between 16 and 29 Nov, so nothing can be measured page by page until edits stop overlapping. From 30 Nov, existing pages get no changes until **13 Dec**. New posts and new pages can still ship. Before any revert, check the Google Search Status Dashboard for a core or spam update in the window. **Too little data:** when the 14 days before a change have fewer than 10 clicks on that page, the check reports the numbers and never reverts (added 30 Nov 2026: most pages get a few clicks a month, so a 30% swing means nothing).

| Page | Change | Check on | Metric | Revert rule |
| --- | --- | --- | --- | --- |
| 133 pages with new titles (site audit, 25 Nov) | Title, meta, some H1s | 9 Dec and 25 Dec | Search Console clicks and impressions per page vs 11–24 Nov | If a page's clicks fall more than 30% with no Google update, revert that page's title only |
| Home | Claim wording (Codex, 29 Nov) | 13 Dec | Clicks to the page, "pgak" query excluded | Same 30% rule |
| `/elv-consulting` + 2 sub-pages | New pages (29 Nov) | 13 Dec and 29 Dec | Indexed or not; impressions; "Book a call" leads tagged ELV consulting | Nothing to revert. Request indexing again if not indexed by 13 Dec. |
| Articles published in November (32) | New pages | 30 days after each date | Indexed or not, impressions, clicks | Nothing to revert; feeds the pipeline decision in section 9 |
| Merges in section 3 (when approved) | 301 plus a moved section | 14 days after deploy | Clicks and position on the receiving page for the merged query | If the receiving page loses more than 30%, restore the old article and remove the 301 |

## 8. Content queue (only where the data exists)

| Article | Query it can earn | Supports | Data needed | Status |
| --- | --- | --- | --- | --- |
| Glove detection on a line camera: what the recording shows and what it doesn't | ppe detection sub-questions | `/ppe-kit-detection` | The recorded demonstration on `/resources/evidence` (exists) | Draft-ready; needs your OK on wording |
| Sack counting at a loading bay: the recorded test | cctv counting questions | `/ai-cctv-for-warehouses` | Recorded demonstration (exists) | Draft-ready |
| Fitted number-plate camera: what a working ANPR view looks like | anpr system sub-questions | `/anpr-number-plate-recognition` | Recorded demonstration (exists); claims register says limited pilot | Draft-ready |
| A CCTV blind-spot study, worked on a sample building | cctv blind spot, cctv layout (10–100 each) | `/elv-consulting/cctv-design` | The sample model (exists) | Draft-ready |
| How [client] cut [result] with AI on existing cameras | money queries over time | the solution page | A client's own figures and named consent | Waiting for data |
| Halo topics (AEBAS, late marks, storage days) | reader queries | none | none | Lowest priority |

## 9. Order of work

1. **Already in place:** sitemap (articles carry `lastmod`; the other 122 URLs have none), `robots.txt` with a `Sitemap:` line, the IndexNow key and script, and the sitemap submitted in Search Console. Old spam URLs from the previous site return 410. Bing Webmaster Tools: not checked.
2. **Decide now (yours):** the pipeline and Codex questions below, and the three merges in section 3.
3. **13 Dec onwards:** one change per page per deploy, in this order: `/video-analytics-software` (after home and the two articles move off its query), `/ai-intruder-detection`, `/face-recognition-attendance-system`, `/anpr-number-plate-recognition`, the calculator. Each gets a row in section 7 before it ships.
4. **Ongoing:** the section 8 articles, then cluster rewrites one page at a time.

**Decisions this plan needs from you:**
- ~~The daily pipeline (3 posts a day)~~ **Decided 30 Nov:** slowed to one post on Monday, Wednesday and Friday, each checked for first-party proof.
- **The Codex automation that edits existing pages almost daily.** Under the 14-day rule it needs to stop or to log its changes in one place that every writer checks first. It runs outside this session, so only you can change it.
- ~~A primary-query register~~ **Done 30 Nov:** `pages.json`, checked by `research.mjs` before any post publishes.
- ~~The three merges~~ **Approved 30 Nov** ("Yes, all three"): queue items Q4, Q2, Q3 from 15 Dec.

## 10. Still to research

- **KD for the queries above.** Needs a keyword tool (Semrush, Ahrefs or similar). None is connected and none should be bought without your say.
- **Live results checks** (the "check first" notes): biometric attendance system, elv system, structured cabling, cctv camera <city>, network intruder vs intruder detection.
- **Seeds Keyword Planner returned no data for**, to retry with variants: attendance system for factory, construction site attendance, cctv attendance system, school/retail/home security system, ppe kit detection, virtual fencing, cctv monitoring service, multi site cctv monitoring, desk tracking, late mark policy, cctv installation ludhiana.
- **Bing Webmaster Tools** submission status.

---

## 11. Aggressive phase (from 30 Nov 2026)

Owner, 30 Nov: *"now i want to aggressively proceed towards the seo for the consultancy services and the seo of the website"*. Same rules (one primary query per page, one change per page per 14 days, commodity test, no invented claims), run harder:

| Lever | Before | Now |
| --- | --- | --- |
| Page changes | 1 a day, blanket freeze to 13 Dec | Up to 3 a day on different pages; each page waits 14 days from its own last change (articles use their exact git date) |
| Posts | Mon, Wed, Fri | Three a day, Monday to Saturday, each passing the commodity test; one ELV topic on Mon, Wed, Fri (owner, 1 Dec: "make it 3 posts per day") |
| ELV internal links | Menu and footer only | In-body links queued from the PoE-budget and camera-placement articles (L1, L2) |
| Indexing | Mac part, up to 10 a day | Requested 30 Nov: the 3 ELV pages, `/anpr-number-plate-recognition` (Google had never seen it) and `/calculators/cctv-storage` (discovered, not indexed) |

Earliest dates the 14-day rule allows: L1 8 Dec; Q4 and L2 9 Dec; Q3 10 Dec; Q1, Q2, Q5 14 Dec; Q6 15 Dec (three a day).

### ELV demand (Keyword Planner, 30 Nov 2026; raw rows in the owner's reports folder)

| Market | Biggest terms | Buyer signal |
| --- | --- | --- |
| India | elv system (1K–10K, likely definitions); cctv camera design (100–1K); structured cabling (100–1K, bid ₹101) | elv consultant / design: 10–100 |
| UAE | elv contractor, elv company dubai, elv system integrators, top elv companies (10–100 each) | Very high bids: ₹417–539 a click. Dubai buyers also search "SIRA approved consultants" (₹517) |
| Saudi Arabia | low current systems (100–1K), the Gulf name for ELV; cctv system design, access control design (10–100) | No bid data |

Search for ELV consulting is small everywhere (tens to hundreds a month), but each searcher is worth a lot. SEO will bring a trickle of high-value enquiries, not volume; referrals, LinkedIn and direct outreach stay the main channel.

### Waiting for the owner

1. ~~E1, image-detail bands~~ **Done 30 Nov** (owner: "Use standard values"): the ELV sample and CCTV design page use 25/62.5/125/250 px/m, with coverage judged at the Observe level. The resolution-vs-distance article can now link to the CCTV design page (L3).
2. **Gulf ELV page.** A page for UAE and Saudi projects targeting "low current systems" and "ELV consultant". It must say plainly whether PGAK holds SIRA (Dubai) or other local approvals; if not, that designs go to the client's approved local consultant or contractor.
3. ~~Sample deliverables page~~ **Done 30 Nov** (owner: "Build the sample deliverables page now"): `/elv-consulting/sample-deliverables`.
4. **Off-site work only the owner can do:** verify the three Google Business Profiles ("cctv installation near me" is 10K–100K a month and goes to verified profiles); a link to `/elv-consulting` from Secured Engineers' site; ELV categories on the existing IndiaMART, Justdial and Sulekha listings; LinkedIn posts of the sample model and ELV articles; and stopping the Codex page edits (email to Ankur drafted).

## 12. Worldwide push (from 30 Nov 2026)

Owner, 30 Nov: *"we should go full throttle on seo of this website and make it rank as high as we can all over the globe"*. Full data and reasoning: the owner's report `global-seo-2026-11-30.md` (Search Console, Keyword Planner worldwide, Veritas).

**Where it stands.**
- 2 to 29 Nov: 23 clicks from about 1,400 impressions, 1,203 of them from India. Outside India, almost every impression is a "pgak" brand search.
- 79 of the 241 sitemap URLs (33%) are not indexed, and 76 have never been crawled. They include 10 of the 11 calculators, /platform and /resources, and the posts written for questions AI engines are asked.
- Indexing is the first bottleneck.

**What can be won worldwide.** Tools and specific how-to answers, not vendor head terms. Keyword Planner, worldwide, 30 Nov:

| Keyword | Worldwide / month | Page |
| --- | --- | --- |
| cctv storage calculator; cctv hard disk calculator | 1K–10K each | /calculators/cctv-storage |
| nvr storage calculator | 100–1K | same |
| cctv lens calculator; camera fov calculator | 100–1K each | /calculators/cctv-lens (new) |
| cctv bandwidth / ip camera bandwidth calculator | 100–1K each | /calculators/bandwidth-and-cloud-cost |
| vms software for cctv; video management software | 1K–10K each | none: PGAK is not a VMS (claims register) |

**Rules added.**
- The Mac part's 10 daily Google requests go to tools and money pages first (`bin/index_state.py` INDEX_PRIORITY), then AI-question posts, other posts, then feature guides.
- Any page still "Discovered" after a request and two weeks counts as a quality signal: merge or improve it rather than add more pages beside it.
- Never buy links. Never claim PGAK is a VMS.
- **Posts: three a day, Monday to Saturday** (owner, 1 Dec: "make it 3 posts per day", after "Keep daily posts" on 30 Nov). On Monday, Wednesday and Friday one of the three is an ELV topic. New posts go first in the Mac part's 10 daily Google requests, which leaves about 7 a day for the unindexed backlog. A Mon/Wed/Fri option stays in the code (`rules.post_cadence` "backlog"), but only the owner can switch it on.

**Bing Webmaster Tools, 1 Dec** (owner: "do this"). The site was imported from Search Console. Bing has indexed 222 pages to Google's 162, including /calculators/cctv-lens. Bing sees exactly 1 referring domain, google.com, so the site has no real links from other websites. That makes links the main gap for ranking anywhere. The Mac part can now read Bing's Search Performance and its AI Performance report (Copilot citations), both at 0 on day one.

**Shipped 30 Nov.**
- `/calculators/cctv-lens` (C-2026-11-30-lens-calc).
- All 79 unindexed URLs sent to IndexNow.

**Queued.**
- L3 (9 Dec) now links the lens calculator.
- Q8 (14 Dec, a working session): storage calculator bitrate helper and FAQ.
- Q9 (14 Dec): CCTV design page links the lens calculator.

**Next, after the indexing backlog clears.**
- A bandwidth calculator upgrade.
- A PoE power-budget tool.
- A decision on the VMS cluster (/platform/vms-integration, or an honest guide).
- Manual re-checks of the 5 AI questions (Veritas trial ends 2 Dec; nothing is bought).
