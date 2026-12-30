# Decisions

Standing decisions for the Apollo Claw agent line and the per-agent marketing sites.
Written down because they were made across long working sessions and keep coming up.

If a decision here changes, edit this file in the same change that implements it.

---

## Architecture: one site per agent, one funnel for all of them

Each agent gets its **own marketing site, in its own GitHub repo, on its own Vercel
project and domain** (therealestateagent.ai, thecfoagent.ai, theceoagent.ai, ...). They
are edited independently and can look however they need to look.

**All of them funnel into ApolloClaw for the questionnaire and the payment.** The sites
sell; ApolloClaw builds and bills. There is exactly one checkout, one questionnaire
engine, and one provisioning path, no matter which site the customer arrived from.

Why: the sites change often and independently; the money path should not.

## The build funnels: `/onboard?agent=<slug>` (was `/build/<slug>` until Nov 5, 2026)

Every role agent has a self-serve funnel on ApolloClaw at `/onboard?agent=<slug>`. The
old `/build/<slug>` addresses redirect there; see "The onboarding doors" below.

| Slug | Agent |
|---|---|
| `real-estate` | The Real Estate Agent |
| `cfo` | The CFO Agent |
| `law` | The Law Agent |
| `ceo` | The CEO Agent |
| `marketing` | The Marketing Agent |
| `sales` | The Sales Agent |
| `recruiting` | The Recruiting Agent |
| `medical` | The Medical Agent |
| `insurance` | The Insurance Agent |

The slug is the customer-facing URL and is deliberately readable (`real-estate`),
separate from the internal agent type id (`realestate`). The map lives in
`lib/buildFunnel.ts` — **adding a funnel for another agent is one line there and
nothing else.**

The flow is the standard `/onboard` lead flow pinned to a type: gate → paywall → Stripe
→ confirm → that agent's questionnaire (with its deep-dive) → provision. The checkout
stamps `agent_type` onto the Stripe session; `/api/onboard/complete` reads it back off
the **paid session** (never the request body) and provisions that type. Plain `/onboard`
sends no type and still provisions the generic license agent, unchanged.

These pages are `noindex` — each agent's own marketing site is the front door, and
should not have to compete with them in search.

### The funnel wears the agent's brand

The first screen names the agent ("Let's Build Your Real Estate Agent."), takes its
accent colour, and shows its mascot to the right of the copy — the same copy-left,
agent-right arrangement as the hero on that agent's own site, so arriving from there
reads as the next page rather than a different company.

`lib/agentBrand.ts` holds the map and **falls back to ApolloClaw red with no mascot**, so
an agent with no artwork still works and simply looks the way the funnel always did.

**Where the colours come from, and the one rule that matters:** sample the hex from the
agent's **wordmark SVG**, never from its mascot. The mascots are shaded 3D renders whose
accent spans dark to lit, and no single point on that range recovers the flat brand hex.
Measured against the three agents whose true value is known from their SVG, sampling the
mascot returns `#2B7A2C` for real estate (true `#0F8743`), `#092A5D` for CFO (true
`#1E305F`) and `#A70403` for CEO (true `#E12E30`) — errors of 64, 29 and 145.

Real estate, CFO and CEO are sampled from SVGs and are correct. The other five are
sampled from mascots, marked provisional in the file, and should be corrected the moment
a wordmark SVG exists for them.

**Mascots must be transparent PNGs.** A JPEG or a flat-white PNG puts a visible box on the
masthead. Cutting a background out afterwards works only on a lossless source: it was
tried on the JPEG mascots and chewed the robots' white bodies to pieces, and it worked
cleanly on the marketing PNG. Ask for a transparent export rather than repairing one.

## Calls to action: "Book a Discovery Call", and nothing else

Every marketing site has **one** call to action, in every CTA location (nav, hero, closing CTA):
**Book a Discovery Call**, which opens the booking link below. David, Dec 28, 2026: clients do not
register and build their agent online. This replaces the older rule that every site offered both
"Build Your Agent" and "Schedule a Consultation".

- apolloclaw.ai switched in #523. The Law, CEO, CFO, Sales, Recruiting, Marketing, Medical,
  Insurance, Real Estate and Personal sites each have a pull request of the same name.
- The College Agent site is the exception and keeps its own signup until David says otherwise.
- `/onboard` and `/build/<slug>` redirect to /contact: there is no checkout (David, Dec 29, 2026).
  Free setup for a client David sends goes through `/white-glove-onboarding`.
- Copy that assumed online signup went with the buttons: "running in fifteen minutes", "two ways to
  start", "see the price before you pay". Do not bring it back.

## Pricing: never on a marketing page

No public page states or hints at what an agent or setup costs (David, Dec 25, 2026). The answer to
"What does it cost?" is that it depends on the client's systems and scope, and that it is scoped on a
discovery call. The price appears in the client's written agreement and the signed-in app, and
nowhere else.

`/terms` (David, Dec 30, 2026): price, billing dates, renewal and cancellation come from the client's
written agreement. The monthly, renews-automatically and cancel-any-time rules stay on the page for
customers who subscribed online, and are labeled as theirs.

The checkout runs on the existing bundle (Basic license + monthly managed hosting,
`lib/pricing/catalog.ts`). Per-vertical pricing is possible later; it would be a catalog entry per
agent type.

## Booking link

**`/book`** (https://apolloclaw.ai/book), our own page with David's Apollo Claw calendar on it (Dec 28, 2026).
Every booking button on apolloclaw.ai goes there, in the same tab; `config/scheduling.ts` holds the address and the
cal.com event behind it, `therealdaveo/apollo-claw`. David has a second calendar, `dbdo-consultation`, whose event is
titled for his other business. Do not send Apollo Claw visitors to it.

The ten agent sites get the same address in their own pull requests (Dec 28, 2026), so their bookings count in ChatGPT
Ads too if the booker accepts cookies on apolloclaw.ai. They carry the main
number, 516-814-9976.

The old Calendly link (`calendly.com/therealdaveo/apolloai`) is **stale**. If it turns up
on any site, replace it.

## Who owns what: Donna vs Claude

This split exists because we broke it once — the same file was edited from both sides and
changes were applied and reverted twice.

- **Donna owns infrastructure**: the hetzner-4 server, creating GitHub repos, Vercel
  projects, DNS, domain cutovers, retiring old copies. Plus content that lives outside a
  repo, which today means Sanity - see the blog note further down.
- **Claude owns file contents**: anything inside a repo. Once a repo exists and is
  attached, Claude edits, commits and pushes directly — no copy-paste relay. This includes
  the SEO surface: sitemap, metadata, the `/ai-agents` and `/industries` pages, and the
  marketing copy inside them. Donna does not push to a repo, and AGENTS.md said she did
  until Sep 12, 2026.

The handoff is: Donna creates the repo and reports its name; Claude attaches it and takes
over the contents.

## Each site wears its own color, sampled from its own wordmark

A site's accent comes from **its own logo SVG**, not from ApolloClaw's red. Both the
CFO and CEO sites shipped wearing `#D72B2B` (the parent brand red) because they were
built from the same template.

| Site | Accent | Source |
|---|---|---|
| therealestateagent.ai | `#0F8743` | wordmark SVG |
| thecfoagent.ai | `#1E305F` | wordmark SVG |
| theceoagent.ai | `#E12E30` | wordmark SVG |

Sample the hex out of the SVG. Do not eyeball it off a JPEG of the wordmark — that was
tried on the real estate site and the guess (`#1B8A3B`) was visibly off the real value.

**A dark brand color is not a drop-in swap.** These templates put the accent on white
grounds *and* on the near-black `grid-dark-section`. A bright accent survives both; a
dark one does not. The CFO navy needed a second tone off the same hue (`#7F98D7`) for
the dark sections, and its primary buttons invert to dark-text-on-light so they still
read as the primary action. Check every accent against both grounds before shipping.

## Site migration runbook (server → repo → Vercel)

The pattern that worked for therealestateagent.ai:

1. Take the **live** `index.html` plus `images/`, `api/`, `robots.txt`, `sitemap.xml`
   off hetzner-4. **Do not bring the `.bak` pile** — those are years of hand-edits.
2. New repo per site: `<sitename>-site` under `doralevich`.
3. Push. Static sites need no build step.
4. Vercel: import the repo, Framework Preset **"Other"** for static sites (Next.js is
   auto-detected and needs `node_modules/` and `.next/` gitignored).
   **If a site later becomes a Next.js app, the preset does not follow it.** The CEO
   site served a 404 for exactly this reason: the project was created when the repo was
   static, so `next build` never ran. Commit a `vercel.json` with
   `{"framework": "nextjs"}` — it takes precedence over the dashboard setting, so the
   fix lives in the repo and needs nobody in the Vercel UI.
5. Vercel → Settings → Domains → add the domain. **Read the A record off the dashboard**
   — it differs per project.
6. At the registrar: **delete** the old A record pointing at hetzner-4
   (`178.156.209.243`) and add Vercel's. Add `www` as a CNAME to `cname.vercel-dns.com`.
   Leaving both A records causes intermittent serving from the wrong host.
7. Confirm Vercel shows **Valid Configuration**.
8. **Retire the hetzner-4 copy** so nobody edits an orphaned file.

Avoid cross-site asset hotlinks (one site was loading its founder headshot from
another's domain). Each site keeps its own assets.

## Private invite links (retired Nov 5, 2026)

`/agent-invite/<type>` used to provision a live agent with no payment behind a shared
passcode (`AGENT_INVITE_PASSCODE`), for testing and hand-picked users. It is gone: a
free build is now a promotion code at the `/onboard` paywall, which asks for no card at
a zero total ("A zero-total checkout asks for no card", below) and leaves a Stripe record
behind. The old links
redirect to `/onboard?agent=<type>`. The Vercel variable can be deleted.

## Admin

The admin god-view is **two tabs**, not three:

- **Customers** — the account is the spine, so a registered person with no workspace
  still appears and the license levers live where the person does. Expands to the
  per-workspace instance detail and support actions.
- **Fleet** — the database-vs-Agent37 reconciliation, as a flat filterable list. This is
  where a record with no live instance, or a live instance still billing with no record,
  gets caught.

## Where the three sites stand

All three are migrated, on Vercel, serving, and now **multi-page Next.js apps**. Each has
its own repo and its own accent color. The funnel column is the private-link address: the sites
themselves no longer link to it (see "Calls to action").

| Site | Repo | Funnel |
|---|---|---|
| therealestateagent.ai | `doralevich/therealestateagent-site` | `/build/real-estate` |
| thecfoagent.ai | `doralevich/thecfoagent-site` | `/build/cfo` |
| theceoagent.ai | `doralevich/theceoagent-site` | `/build/ceo` |

The CEO divergence is resolved: the **live Next.js app is authoritative**, and its source
now lives in the repo. The stale static `index.html` is gone.

## The site structure: marketing layer only

All three sites use the same page structure, modelled on thecollegeagent.ai's **marketing
layer**. What was explicitly *not* copied is that site's product layer (its own auth,
Stripe, Supabase, dashboard and provisioning). The college agent has one because it is a
separate product; the role agents are one product sold under different brands, and
duplicating checkout three times would mean three Stripe integrations to keep in sync and
customers who never appear in ApolloClaw's Customers and Fleet tabs.

```
/                        home
/how-it-works            what it does, the timeline, what it connects to
/what-is-an-agent        agent vs chatbot, and why private matters
/faq                     the full question list
/about                   the founder story
/contact                 consult, email, phone
/for-<audience> x4       the segmented pages
/privacy /terms /thank-you    noindex
/robots.txt /sitemap.xml      generated from the audience list
```

**The four audience pages are the point.** One page cannot argue to a solo agent and a
45-agent brokerage, or to a controller and a sponsor-backed CFO, without going vague.

| Site | Audiences |
|---|---|
| Real Estate | solo agents, teams, brokerages, property managers |
| CFO | CFOs, controllers, PE-backed companies, multi-entity finance |
| CEO | founders, executives, chiefs of staff, owner-operators |

Two conventions make the next site cheap:

- Content that appears on more than one page (capabilities, timeline, testimonials, FAQs)
  lives in **`lib/content.ts`**, so the home page and the interior pages cannot drift.
- The audience pages are **data in `lib/audiences.ts`** behind one shared component.
  Adding a fifth audience is an entry, not a page, and the sitemap picks it up.

Colors are tailwind tokens (`brand`, `brand-tint`, `ground`) rather than hexes in a
stylesheet, so the same components render on all three sites.

**Not yet built: the blog.** thecollegeagent.ai's is Sanity-backed (project `elj68qgu`,
dataset `production`, with a fallback posts file). Adding `/blog` to an agent site needs a
content type and posts in Sanity first, which is Donna's lane.

## Sports recruiting rides on the Recruiting Agent

WIN Sports Group (Ira Stahlberger, partner; football players, coaches and professional
golfers) is the first customer whose "recruiting agent" recruits athletes and coaches to
represent, not employees. The Recruiting Agent's questionnaire was built for hiring: job
titles, interview stages, an ATS, EEO. Decided Oct 8, 2026:

- **One agent type, two paths.** The first question of the recruiting deep-dive asks what
  kind of recruiting this is, and every question after it is gated on that answer
  (`lib/recruitingIntake.ts`, `showIf`). The sports path asks about sports, who they sign,
  where prospects come from, who is in the room when a prospect decides, the steps to a
  signed representation agreement, the rules that shape outreach (players association
  certification, NCAA and NIL, state athlete-agent laws, league contact rules), and what
  the agent may do with a prospect on its own. No second agent type, no second funnel:
  the blob, the USER.md section and the three keys the form reads by name are shared.
- **The persona follows the path.** `personaForAgentType` reads the answers, and a sports
  path gets the sports persona (`config/personas.ts`, `recruitingSports`), whose hard
  lines are the sports rules rather than EEO.
- **A second type in a workspace starts from the first type's business answers.**
  `/onboard/<type>` seeds the form from the workspace's newest questionnaire when this
  type has none, so WIN's August answers (company, team, tools, voice) carry into the
  Recruiting Agent's questionnaire and only the deep-dive is typed fresh.
- **How WIN gets theirs:** David, as a platform admin with support access to the
  workspace, opens `/onboard/recruiting?ws=<WIN workspace id>` and fills the
  questionnaire with Ira; submitting it provisions the Recruiting Agent (the admin
  form-first path in `/api/agent-setup`). Lloyd, the generic agent from August, is retired
  once the Recruiting Agent is running. The admin flow was already in place; nothing here
  changes billing.

## SEO rules for titles, descriptions and the sitemap

From Donna's SEO brief of Oct 9, 2026, which David approved the same day:

- **Titles** are 50 to 60 characters, one primary phrase, the brand once at the end as
  "Apollo Claw" (not the bracketed wordmark, which reads as noise in a search result). The
  root template is `%s | Apollo Claw`; a page that sets its own full title includes the suffix
  itself. **Descriptions** are 140 to 160 characters with a reason to click. No dollar amounts
  in either.
- **The home title** is the local phrase, "Apollo Claw | AI Consulting for NYC & Long Island
  Businesses", with the chief-of-staff line in the description. This supersedes the
  hero-matching "Your AI Chief of Staff" title from Sept 27.
- **The sitemap's lastmod is the date the page's content last changed**, kept by hand in
  `app/sitemap.ts` and updated in the same commit as a content change. It was the build time
  on every URL, which Google ignores. Blog posts take their date from Sanity.
- **Blog posts** carry BlogPosting structured data and one brand suffix. Each post's own title
  already ended in the brand and the old template added it again.
- `/agents` redirects to `/ai-agents`, not `/contact`. `/about` stays a permanent redirect to
  `/company` (Next.js sends 308, which Google treats as 301).
- App and account routes stay out of search with `noindex` only. They are not added to
  robots.txt: a crawl block hides the noindex tag from Google.
- The Long Island blog post's rewrite (a how-to that links to the page) and the three new
  articles are Sanity content, Donna's lane; Claude drafts, Donna publishes.

## Open items

- **CEO lead capture: resolved, closed Oct 5, 2026.** The broken `app/api/lead/route.ts`
  in `theceoagent-site` (shelled out to `mail`, which Vercel lacks) was moved to Resend,
  then Mandrill, then dropped altogether on Sep 6, 2026 (commit 870c3af there: "the sites
  sell and hand off; ApolloClaw does the capturing"). The agent sites now have no form and
  no server code. Every CTA goes to `apolloclaw.ai/build/<slug>` (contact step, then
  straight to Stripe checkout) or to the cal.com consultation, and the contact pages list
  hello@apolloclaw.ai and the phone number. Every satellite's build slug resolves in
  `lib/buildFunnel.ts`. This entry stayed open for a month after the fix because nobody
  came back to close it, which is the usual way a stale open item survives.
- **Retire the hetzner-4 copies** of the CFO and CEO sites, so nobody edits an orphaned
  file. Step 8 of the runbook; the real estate copy is already retired.
- **Privacy and terms: resolved, closed Oct 5, 2026.** Every agent site (all ten, not
  three) got real policy text on Sep 6 to 8, 2026, written against what each site does:
  no forms, no accounts, outbound CTAs to Apollo Claw and cal.com, Vercel server logs, and
  Google Analytics 4 behind a consent banner on nine sites (Marketing runs no analytics
  and its policy says "collects nothing" instead). Terms cover the website only and point
  at the Apollo Claw agreement for the product, with a per-site "not professional advice"
  section. Neither page has been reviewed by a lawyer; each file says so in its comment.
  Audited Oct 5: every site's analytics and consent setup matches its policy text.
- **The blog.** See the site structure section above: it needs a Sanity content type
  before there is anything to wire up.

## One Organization node, referenced by @id (Oct 12, 2026)

The SEO brief's second PR. The root layout used to render three top-level business blocks
(Organization, ProfessionalService, LocalBusiness) under two different names, and twelve pages
each inlined their own `provider: { "@type": "Organization", ... }`. A crawler saw up to fifteen
organizations per page.

The rules from here:

- The business is ONE node, in `app/layout.tsx`, typed `ProfessionalService` (which is a
  LocalBusiness, which is an Organization) with `@id` `https://apolloclaw.ai/#organization`
  (`ORG_ID` in `lib/seo.ts`). A `WebSite` node sits beside it.
- Any other structured data that names the business as `provider` or `publisher` spreads
  `ORG_REF` from `lib/seo.ts`. It never restates the name, address or phone.
- A city or region landing page (NYC, Long Island) is a `Service` provided by that node, with
  its own `areaServed`. It is never a second ProfessionalService with its own address.
- `areaServed` lists places only. Customer segments ("Universities", "Enterprise") are not places
  and were removed.
- `FAQPage` markup goes only on a page that renders those same questions and answers. The
  personal injury page marked up a list it never showed; that block is gone. The questions
  remain on /faq.
- Every static page's title fits 60 characters and its description 140 to 160, measured on the
  rendered HTML, not the source (the template adds " | Apollo Claw"). Use-case pages carry a
  separate `metaDescription` in `config/useCases.ts`, because the on-page description runs long.
  The audit script lives in the PR that set this; rerun it before touching metadata at scale.

## The home page: who the agents are for, and where they run (Oct 19, 2026)

David's final call closing the SEO brief, overriding the Oct 9 title. The H1 is, exactly,
"Custom AI Agents, Built for Your Business". The line under it: "Apollo Claw designs, builds and
runs private AI agents for individuals and departments at businesses and law firms. Each one
runs on a Mac Mini on your network or a private virtual server, working across the tools you
already use." The title tag is "Custom AI Agents Built for Your Business | Apollo Claw"; the
meta description, Open Graph and Twitter tags, and the root layout's defaults carry the subline
trimmed to fit a snippet.

Two wording rules that came with it:

- An agent is built for one person or one department. Never "a client", and no client names
  anywhere on the site.
- Site-wide, the hosting is a "private server". Where a page describes how an agent is hosted,
  say "a Mac Mini on your network or a private virtual server". The hosting is never described
  as the customer's own server: the VPS is ours to provision, and only the Mac Mini is theirs.

/pricing is a real page: indexed, in the sitemap, with a self-referencing canonical, and with
no dollar amount in its title or description (prices live on the page; no page prints one in a
title, description or structured data). The /cost-estimator and /agents redirects stay as they are.

## Dates, breadcrumbs, llms.txt and one robots file (Oct 19, 2026)

The schema and technical group of the SEO brief's follow-up. The rules:

- A page's structured data carries a real `dateModified`: the day its words last changed, kept
  by hand beside the page (`UPDATED` or `EFFECTIVE` constants, ISO YYYY-MM-DD) the same way
  app/sitemap.ts keeps `changed`. Metadata and style edits leave it alone. The policy pages
  show "Effective" and, when later, "Last updated"; the accessibility and security pages show
  "Last updated". `components/PageDates.tsx` renders both the node and the line.
- David is one Person node in app/layout.tsx (`PERSON_ID`). The business names him as founder,
  blog posts as author, /company as its subject, all by reference. The business node carries no
  `priceRange`.
- Breadcrumbs are structured data only, from the path, in `components/seo/Breadcrumbs.tsx` for
  the agent, industry and use-case pages, and in the blog post page for posts. A visible trail
  is a design decision David has yet to make.
- /llms.txt is a route (app/llms.txt/route.ts): what the site is, who an agent is for, where it
  runs, and the pages that answer what. No prices, no client names.
- robots.txt has one source: app/robots.ts. The copy in public/ is gone; a public file and a
  route for the same path is how two robots files disagree.

## The category pillar and the comparison pages (Oct 19, 2026)

Group 2 of the SEO brief's follow-up, David's page list. /ai-agent-for-business is the category
pillar: what an agent for a business is, who it is for (one person or one department), where it
runs (a Mac Mini on your network or a private virtual server), the four steps, and cards to the
pages beneath it. Three comparison pages sit under /compare and link back to it through their
breadcrumbs: Mac Mini vs private virtual server, AI agent vs chatbot, AI consultant vs in house.
Each one argues the other side honestly, because a buyer who is sent to the right thing comes
back.

Rules for these and any page like them:

- No dollar amount anywhere on the page, no client name anywhere on the site. Comparisons are in
  time, roles and what you keep.
- The comparison table's facts match the Security page line for line. Change one, change both.
- FAQPage markup only on a page that renders its FAQs (the `faq` section of SeoLanding).
- All new copy is approved by David before merge; the PR goes up as a draft and he marks it ready.

components/SeoLanding.tsx gained three section types for this: `compare` (a two-column table),
`faq` (details and summary, with the FAQPage node built from the same list) and `links` (hub
cards). Any later landing page can use them.

## Comparing ourselves with a named product (Dec 25, 2026)

David asked for pages on Harvey and LexisNexis: /compare/harvey-alternative-for-law-firms and
/compare/lexis-ai-vs-ai-agent-for-law-firms, the first pages that name another product.
Both are components/LegalCompare.tsx plus their own facts. Rules for these and any page like them:

- **Say what the other product is for, from its own website**, with links and the month it was
  checked. Never say what it lacks: we cannot verify that and it goes out of date.
- **No prices on either side.** Third-party figures for Harvey ($1,200 a seat, 25-seat minimums)
  disagree with Harvey's own pages, which say several hundred dollars a user and welcome small firms.
- Say when the other product is the right choice, and that we are independent of it.
- Recheck the facts when a page is next edited. These products change quickly. Lexis+ AI is now sold
  as Lexis+ with Protégé; the page uses both names because people still search for the first.
- SeoLanding gained `heroNode` (a page's own hero) and `note` (small print under a table).
- **On phones the comparison table puts both columns on screen**, each row's label over its two
  answers. It used to scroll sideways, which hid our column on every comparison page.

## The legal cluster under the law firms hub (Oct 19, 2026)

Group 3 of the SEO brief's follow-up. /industries/law-firms is the hub, and four practice pages
sit beneath it: family law, estate planning, immigration and commercial litigation. Each one is
the same Law Agent set up for one practice (intake questions, checklists, the calendar), and
each links to its siblings, to the hub, to the personal injury page and to /ai-agents/legal. The
hub gained a "Practice Areas" section that links down to all of them.

- One template, components/PracticeAreaPage.tsx, and one data object per page. The cluster list
  (LAW_CLUSTER) lives in the template so the hub and every practice page draw their cards from
  the same place. Adding a practice is one page file and one line in that list.
- Breadcrumbs for a practice page run Home, Industries, Law Firms, the practice. The one
  depth-three case in components/seo/Breadcrumbs.tsx.
- The price line on the hub and on the personal injury page is gone. They were the two legal
  pages touched in this group; six other industry and agent pages still print the starting price
  from config/agent-plans.ts, and the law hub's shared FAQ answer prints it too. Whether the
  site-wide rule is "no dollar amounts outside /pricing" is David's call, and the rest changes
  when he makes it.
- Hosting on these pages reads "a Mac Mini on your network or a private virtual server reserved
  for your firm". The agent is for the firm, set up by one person or one department at the firm;
  the client of a law firm is the firm's client, and is only ever referred to that way.
- The testimonials on the hub were left as they were, per the standing rule.
- All copy is approved by David before merge; the PR goes up as a draft and he marks it ready.

## /pricing is the only page that prints a dollar amount (Oct 19, 2026)

David's call after the legal cluster went up. The "Plans start at $49 a month with no setup fee"
line on the insurance, real estate, medical, CEO Agent, Law Agent and CFO Agent pages now reads
"month to month with setup included" with the link to /pricing beside it, the same line the law
firms hub and the personal injury page got in the legal cluster PR. The shared FAQ answer to
"How much does it cost?" (PRICING_FAQ_ANSWER in config/agent-plans.ts) names no number either;
it points to the pricing page. STARTING_PRICE is gone with its last reader.

Why: a price lives in one place, so a price change is one edit, and a visitor always reads the
current one. The plans on /pricing and /create-an-agent still read from config/agent-plans.ts.

The case-study descriptors ("$400M AUM", "$180M in premiums", "$40M revenue") went the next
day, Oct 20, at David's call: they now describe the customer by kind and place ("Independent RIA,
New York", "General contractor, Long Island"). The quotes, roles and results are as they were.

## The home page subline and meta description (Oct 25, 2026)

David picked the "Who We Are" body text for both: "We handle the infrastructure, workflows,
training, deployment, and ongoing support, so your team can focus on the work that needs human
judgment." The hero subline carries it word for word. The meta description, Open Graph and
Twitter text, and the root layout default carry it with the company named in place of "We", so
the snippet stands alone in a results page. The H1 and title from Oct 19 stay. The hosting
sentence (Mac Mini on your network or a private virtual server) stays on /security, /enterprise,
the comparison page and the FAQ; it is no longer the subline.

## The pricing page is hidden (Oct 26, 2026)

David's call: "hide it for now." /pricing redirects to /contact with a temporary 307 (one entry
in next.config.ts), so the URL keeps pointing at a human and Google is told the move is not
permanent. The page file stays in the tree and the build still renders it; delete the redirect
entry and it is back. Every link to it came off in the same commit: the nav item, the "See Plans
and Pricing" link in the home page's final CTA, "See every plan" on the eight industry and agent
pages (their line now ends "Book a consultation for a custom build"), the dashboard's "See all
plans", the create-an-agent page's "See full pricing", the onboarding form's custom-build link
(now /contact), the sitemap entry and the llms.txt line. The shared FAQ answer points to a call
instead of the page. The Oct 19 rule stands: no dollar amount outside the pricing page, which now
means none on the public site; /create-an-agent still prints the plan cards because it is the
purchase page.

To bring it back: delete the /pricing redirect, restore the sitemap line with a fresh date, the
llms.txt line, the nav item and the links above, and point the FAQ answer at the page again.

## AIO and schema: dates, bylines, FAQ blocks, breadcrumbs (Oct 27, 2026)

David's task list, done in one PR from a fresh branch off main.

- /company, /ai-agents, /ai-consulting-long-island and /industries/law-firms carry a visible
  "Last updated: Month D, YYYY" line and "By David Oralevich, Founder". One constant per page
  (UPDATED) drives the visible line and the WebPage node's dateModified through
  components/PageDates.tsx, so the two can never disagree, and app/sitemap.ts carries the same
  day. The home page carries dateModified in its WebPage node with no visible line. A byline
  also sets David as the WebPage's author by reference.
- BreadcrumbList on /company and /ai-consulting-long-island, inline, because
  components/seo/Breadcrumbs.tsx only handles two-level paths. /industries/law-firms already had
  one from that component.
- FAQPage with visible, matching Q&A on /ai-agents, /company and /ai-consulting-long-island:
  FLEET_FAQS, COMPANY_FAQS and LONG_ISLAND_FAQS in config/faqs.ts, rendered on their page and on
  /faq. Real buyer questions: how a private agent differs from ChatGPT Enterprise, where the
  data lives, how long a build takes, who supports it, what happens after launch. No prices.
- The Client Results section on /industries/law-firms links to a hand-built post,
  /blog/what-three-law-firms-got-back: three firms by practice type, no names, no figures in
  dollars, no head counts or cities.
- Primary-source links (ABA Formal Opinion 512, the NY State Bar AI guidance) were left out:
  the build environment cannot reach americanbar.org or nysba.org, so neither URL could be
  opened and confirmed, and the rule is to verify before linking.
- sameAs on the Organization: LinkedIn, Crunchbase (David's URL) and designsbydaveo.com.
  Clutch and GoodFirms wait for URLs David sends; none could be verified from here.
- One ProfessionalService node per page, declared once in app/layout.tsx and referenced by
  @id everywhere else; no priceRange. Checked on every changed page in the PR's verification.

## The Google Analytics measurement id (Oct 27, 2026)

The site reports into G-54RFVNJSSN, the id in the gtag snippet GA showed David when his property
said "Google tag isn't detected". The constant had been switched to G-4ZR38XGEME on Oct 6 in the
belief that it was the apolloclaw.ai stream, so for three weeks the tag fired correctly into a
stream nobody watched. Rule: the id in app/layout.tsx is whatever GA Admin shows for the property
David opens, and the snippet GA offers settles any disagreement. There is one constant for the
loader and the config call so they cannot diverge.

## A fresh agent's first message (Nov 5, 2026)

Every demo run through /onboard launched the agent and lost the first message: the chat
answered "Instance not found" the moment the build screen let the visitor in, and the same
message went through a minute later. Agent37 reports an instance "running" when the container
is up; the agent's own chat host (https://{id}.agent37.app) comes up some time after, and the
build screen was entering Chat on the first signal. Two changes:

- The build screen waits for the chat host. /api/agents/{id}/ready (logged-in flow) and the
  `ready` field of /api/onboard/status (license flow) probe the host's /v1/models
  (lib/instance-ready.ts), and the screen shows "Warming up" between "Starting it up" and the
  dashboard. The slow-path cap moved from four minutes to six.
- The chat route retries for a young agent. For fifteen minutes after an agent's row is
  created, a reply that reads as not-ready (the edge's "Instance not found", a 502/503/504, a
  connection failure) is retried on a schedule of about a minute, and if it is still not there
  the visitor reads "Your agent is still starting up. Give it a minute and send that again."
  An older agent's errors pass through unchanged, because for it "Instance not found" means
  what the admin fleet page says it means: the instance is gone.

## A zero-total checkout asks for no card (Nov 5, 2026)

David demos /onboard with his own 100% promotion code and Stripe still asked for a card every
time. On a subscription checkout Stripe collects a payment method whatever the first invoice
comes to, unless the session says the card is optional. Both checkout routes now set
payment_method_collection to "if_required": a code that brings the total to zero shows no card
field, and the webhook, the account email and the provisioning run exactly as for a paid
checkout. A paying customer still enters a card. The promotion code stays private; a test agent
is deleted from the admin fleet page afterwards so the VPS stops billing.

## The onboarding doors (Nov 5, 2026)

David: "I think we have too many options, and they get confusing." There were nine
addresses that built or set up an agent, all feeding one questionnaire:

| Was | Did | Now |
|---|---|---|
| `/onboard` | paid build of the Apollo Agent | **stays**: the one paid door |
| `/build/<slug>` | paid build of one role agent | redirects to `/onboard?agent=<slug>` |
| `/agent-build/apollo` | paid build of the Apollo Agent, again | redirects to `/onboard` |
| `/agent-invite`, `/agent-invite/<type>` | passcode-gated free build of a role agent | redirect to `/onboard` and `/onboard?agent=<type>` |
| `/real-estate-invite` | the same, for one role | redirects to `/onboard?agent=real-estate` |
| `/white-glove-onboarding` | done-for-you intake, no payment | **stays**: the one done-for-you door |
| `/legal-onboarding`, `/cfo-onboarding`, `/recruiting-onboarding` | the same intake with the role hard-coded | redirect to `/white-glove-onboarding?agent=<slug>` |

**Two doors, one parameter.** Each door takes `?agent=<slug>` (`lib/buildFunnel.ts`: the
readable slugs, `law`, `real-estate`, `cfo`, plus `apollo`; a type id is accepted too, so
Stripe's return trip and the retired invite links resolve). Without it the door opens on a
picker (`components/onboard/AgentPicker.tsx`) and the choice lands in the URL, so every
link that already named its agent skips the picker: the agent sites' "Build Your Agent",
the `AgentHero` button, a link David hands a prospect.

**Why the free build went away rather than the paid one.** The invite system existed
because the only other way to stand up an agent was to pay. Since the paywall asks for no
card at a zero total, a promotion code does what the passcode did, with a Stripe record
and no second gate to maintain. Anyone who holds that code gets a free agent, which was
also true of the passcode.

**Why the old addresses redirect instead of 404.** They are printed in mailers, on the
agents' own sites (`therealestateagent.ai` and the rest still link `/build/<slug>`) and in
links David has handed out. A 308 keeps every one of them landing; the sites can update
their CTA when they are next touched. The request's own query (`?pay=`, `?name=`) rides
along on the redirect.

**What did not move.** `/onboard/[agent]` is the post-checkout setup for a signed-in
customer, a step rather than a door; `/setup` and `/pre-call` are the same. `/hello` is
an intro page with a booking link, `/get-started` and `/demo` book a call or talk to
Donna, `/create-an-agent` is the mailer's landing page, and `/davidtest` is the admin
walkthrough. None of them builds an agent, so none of them was in the count.

## The build screen that would not finish (Nov 5, 2026)

The first build after "Warming up" shipped (earlier today) sat on that step until David
refreshed; the agent was there and answered. Two causes, both fixed:

- **The progress poll was rate-limited into silence.** `/api/onboard/status` shared the
  assistant's bucket of 30 requests an hour. The build screen polls every five seconds,
  so the bucket ran dry two and a half minutes into the first build, and stayed dry for
  the next demo in the same hour. Every poll after that was a 429, which the screen reads
  as "still building". It now has its own bucket (`LIMITS.build_status`, 600 an hour),
  sized for the poll it serves.
- **The readiness probe was too strict.** It wanted a 200 with a model list from
  `/v1/models`. Any other reply from a live host kept the screen waiting. It now counts
  any reply that is not the edge's "no route yet" as ready.

And a ceiling, so neither of these can strand anyone again: once the agent has been
"running" for 90 seconds, the screen enters Chat whether or not the probe agrees. The
chat route retries a not-ready reply on its own for a young agent, so going in a little
early costs a "still starting up" message at worst.

## Email, calendar, then where to message you: the first three screens (Nov 5, 2026)

The build screen hands off to `/dashboard/connect` again, in the shape of the college
agent's integration onboarding, which David called excellent: "Which do you use for
email?" with Google and Microsoft tiles, "Would you like to set up your calendar?" with
both calendars as tiles, then "Where should I message you?" Three screens, a step counter
on each, "Skip for now" and "I'll do this later" under every choice, and one closing line
saying all of it is a click away in Connections.

What moved to make that true:

- `POST_BUILD_LANDING` is `/dashboard/connect` (it was Chat from Sept 29).
- The files step (Drive, OneDrive) left the guided flow. Four asks on a first run is one
  too many; files stay in Connections.
- The calendar step carries `choices`: the other vendor's calendar, offered beside the
  expected one, because the email answer is a strong guess at the calendar and not a
  certainty. Any one connected satisfies the step. Outlook's "already covered" state
  stays, since one Microsoft sign-in really does cover both.
- Copy moved closer to the college agent's: "Connect Gmail", "So I can flag what needs a
  reply", "So I know where you have to be, what is due, and when you have time".

**Texting (SMS, iMessage) is not a channel yet.** David asked to research it. SMS is
Twilio with A2P 10DLC registration for a US business number (brand and campaign vetting,
days to approve) or a verified toll-free number. iMessage has no official API: Apple
Messages for Business is inbound-only through an approved provider, a managed iMessage
API such as Sendblue sends real blue bubbles from a dedicated number, and a self-hosted
bridge such as BlueBubbles needs a Mac that stays on, which a Mac Mini deployment already
has. Third-party guides describe OpenClaw running both an SMS webhook channel and an
iMessage bridge; that has to be confirmed against the Agent37 image before it is offered
as a fourth tile.
## The questionnaire, simpler and smarter (Nov 5, 2026)

David walked the application and asked for a pass. What changed, and why:

- **The industry dropdown is alphabetical**, "Other" last. It was in the order the
  branches were written, which read as random to anyone scanning for their own.
- **Monthly Revenue is gone** from "Your Business", for every flow. Nothing downstream
  decided anything on it. Team Size and Years in Business now share the row. The Law
  Agent's `hideRevenue` opt-out went with it, since there is nothing left to hide.
- **Industry software moved to the Tech Stack page.** Every industry page used to carry a
  "Primary tool" dropdown, one page before the Tech Stack page asked about tools again.
  Each branch now declares `stack` in `lib/industryConfig.ts`: a logo-tile section (or a
  type-in question) rendered at the top of the Tech Stack page and saved into the same
  industry_details blob. Where the industry section covers a generic one (a realtor's
  CRM, a CPA's accounting software), `stackSkip` hides the generic tiles; **Legal** gets
  the Law Agent's whole stack page (`LEGAL_STACK`) and none of the generic ones. The
  store platform stays required for e-commerce, as it was. `lib/agent-files.ts` reads
  these into TOOLS.md, which the "Primary tool" answer never reached: it only ever landed
  in USER.md's industry dump.
- **USER.md prints the question, not the key.** The Industry Deep-Dive section used to
  print snake_case keys with the underscores swapped out ("Ehr System: Epic").
  `industryFieldLabel()` looks the label up from the branch.
- **"Where You Are With AI" asks about AI.** Behind "Yes" it used to open three paragraphs
  asking for a review of past projects. It now asks which tools (ChatGPT, Claude, Gemini,
  Copilot, Perplexity, Grok, Zapier / Make, custom, Other), a 1 to 5 comfort scale, and
  the processes worth keeping. Those three reach AGENTS.md's "How they decide" section in
  place of the old trust score and prose. The 1 to 10 "How much do you trust technology
  to handle critical tasks?" scale is gone; "How does your team feel about implementing
  our new program?" stays.
- **Final Details has an open box**, "Anything else we should know?", above the file
  drop. Saved as `anythingElse`, printed into USER.md.

**Still asked, and worth keeping:** "Your Voice" (two questions) is what AGENTS.md's
voice section is built from; cut it and every agent writes in the persona's default
voice. "What does winning look like" feeds "How they'll judge whether you're working" in
the same file.

**Not done, pending David's call:** industry-specific task lists on "What your agent
should take on". The industry page already asks "Biggest bottleneck" in that industry's
words, and the generic page asks it again in generic words; the clean version is to ask
once, on the "take on" page, using the industry's list. That changes what `aiGoals`
holds, which the chat opener and checklist read by exact string, so it is a deliberate
change rather than a tidy-up.

## Signed in the moment they pay (Nov 5, 2026)

The college agent's post-checkout, brought over: Stripe returns the buyer to
`/api/onboard/post-checkout`, which signs them in (a magic link minted and verified
server-side, cookies set on the redirect) and sends them to a skippable "set your
password" stop, then to their questionnaire at `/onboard/<type>?ws=…&paid=1`, inside their
account. The questionnaire's submit provisions the agent, the build screen runs without a
password form, and the connect flow follows.

Before this, the questionnaire ran on a public page against the checkout session as a
token, and the password came last, on the build screen. Two things made that worse than
the college agent's order: ten pages of questions with nothing to come back to if the tab
closed, and a password screen at the end of the longest part.

**The session id crosses the line once.** `lib/license-session.ts` says a checkout session
id must never open the dashboard. This route is the one place it does, under the two
constraints `/api/onboard/set-password` already used: an account that has ever signed in
is sent to `/login` instead, and the id is spent on first use through
`license_password_claims`. A leaked or replayed id gets a login page.

**The plan is what allows the first build.** `/api/agent-setup` provisions for a customer
when the workspace's plan has room for another agent (`lib/agent-plan.ts`), the same rule
the dashboard's Create an Agent applies. The webhook records the plan and stops.

**The old path stays wired.** Every failure in the new route (webhook not landed, cookies
refused, link not minted) falls back to `/onboard?paid=1&session_id=…`, which still runs
the questionnaire on the session token and sets the password on the build screen. In-flight
checkouts from before the deploy return there directly.

## The questionnaire, one question at a time (Nov 5, 2026)

The second of the two things David asked for after seeing the college agent's intake. At
`/onboard/<type>` (where checkout now lands the buyer, signed in) the questionnaire is
asked one question at a time: the agent's face and name, one question in large type, one
control, Back and Continue, a progress bar for the whole and a "Your business · 2 of 6"
line for the section. Every answer is saved as it lands (`PUT /api/agent-setup/draft`),
so a closed tab or a refresh resumes at the same question.

**Same answers, new asking.** `lib/intake-questions.ts` walks the pages
`components/onboard/OnboardingForm.tsx` renders and turns each field into a question,
in the same order, with the same role and industry rules (dropped pages, the role's own
deep-dive and stack sections, `coversScope`, `businessDescField`). Its `toPayload()`
produces the object the form's `buildData()` sends, byte for byte, so `/api/agent-setup`,
USER.md, TOOLS.md and the intake email are untouched. The industry and role branches
were already data; the generic pages are listed once, in that file.

**Where drafts live.** In `agent_setup`, the row the finished questionnaire lands in,
with `intakeStep` inside the answers. One place answers live, and the page's existing
pre-fill reads a draft the same way it reads a finished questionnaire. The draft route
provisions nothing; only the final submit does.

**What the ten-page form still does.** Lead mode (`/onboard`'s free intake), the
white-glove links and the demo walkthrough, and `?classic=1` on `/onboard/<type>` for
comparison. Two things the form asks that the conversation does not yet: the file upload
on Final Details (Connections and chat can take files later) and a second company. Both
are rare on a first run and both can come back as questions.

## The two smaller questionnaire ideas (Nov 5, 2026)

Both from David's walk through the application, done after the conversational intake landed:

- **"What should I take off your plate first?" carries the industry's own tasks.** Every
  industry page asked "Biggest bottleneck" in that trade's words, and the take-on page
  asked the same thing again in generic words. It is asked once now: the industry's list
  first, then the generic one, on the take-on page. The picks that came from the industry
  list are still saved under the industry's own key, so USER.md's industry section reads
  as before. The chat opener and the checklist already handle a task they do not
  recognize (a keyword pass, then a plain "Hand over <task>" row), which is what made
  this safe. Recognized by key (`_bottlenecks`, `agent_focus`), see `takeOnField()`.
- **"What does winning look like" takes up to two.** A priority rather than everything
  ticked, so the agent knows what it is being judged on.

Both apply to the conversational intake and to the ten-page form.

## The College Agent sells through ApolloClaw (Nov 5, 2026)

David's call, on the question of what to do with the college agent's branding: "let's make
this a simpler infrastructure." thecollegeagent.ai ran its own checkout, Stripe webhook,
Supabase project, auth, questionnaire, provisioning, dashboard and admin, a second copy of
everything ApolloClaw has. It had zero customers at the cutover.

**What the college site is now.** A storefront, like every other agent's site
(Architecture, above): landing pages, blog, demo sandbox, ambassador pages. Its "Build"
button lands on `/onboard?agent=college`. Everything behind a sign-in runs here: the same
checkout, auto sign-in, conversational questionnaire, build, connect flow and dashboard
every other agent uses. The college site's own backend is retired in a follow-up PR in that
repo, with redirects from `/build`, `/login`, `/dashboard` and `/setup`.

**Pricing: the three student tiers, unchanged.** Essentials $25, Plus $50, Pro $100 a month
(`COLLEGE_PLANS`, config/agent-plans.ts), with the AI allowance each carried on the college
site. They are sold only in the college funnel and never appear on `/pricing`,
`/create-an-agent`, the terms page or a business dashboard's upgrade cards:
`plansForAgentType` and `plansBeside` pick the family by the agent. Fresh Stripe catalog
keys (`apollo_college_*`): reusing the college site's lookup keys would have let the seed
move a live price out from under its checkout. Annual billing is not sold here yet. Run the
Stripe catalog sync once after this deploys.

**The questionnaire.** The student flow is a role intake (lib/collegeIntake.ts,
`ROLE_INTAKES.college`): who they are, their semester, and how the agent works with them.
The business pages drop out, same as the Personal Agent. The college site's class builder,
majors dropdown, school typeahead and résumé upload became text questions; the résumé goes
in through Files once the agent exists.

**The persona** (config/personas.ts `college`) carries two boundaries that matter more for
a student than for any other buyer: the work they hand in is theirs, and real distress gets
a person (campus counseling, 988) before anything else. The same lines are the role's fixed
guard, so they reach the agent's own instructions whatever the questionnaire says.

**The box keeps Claude Code.** The college site's image was Hermes plus the Claude Code
CLI, so a student could open the terminal, type `claude` and sign in with their own account
("I like to have it"). The replacement (template/college/Dockerfile) is the stock OpenClaw
box plus Claude Code, registered as `apollo-college`, so provisioning and the file layout
are the same as every other agent. Until Donna publishes and registers that image, the type
provisions the stock box through its alias. The old `college-agent` Hermes template stays
registered for the boxes it owns.

**Hidden for now, David's call.** The ambassador program. Referral codes still apply at
checkout, but crediting the ambassador, the clearing window and payouts lived in the
college site's webhook and tables. Port it to ApolloClaw only if it comes back.

**On the picker, last.** The college slug was first left off `/onboard`'s picker, so a
business buyer would never be offered a college agent. David looked for it there on Nov 10
and expected it, so it is listed after the business agents (`LAST_SLUGS`,
lib/buildFunnel.ts). `internal` still keeps it out of the dashboard's create-agent modal,
which is for a business adding a second agent. The nav row for it still goes to
thecollegeagent.ai, which is its marketing page.

## Agent37 key on instance hosts goes in X-Agent37-Key (Nov 9, 2026)

Agent37 (Vishnu) asked every customer to stop sending the API key to instance hosts
(`*.agent37.app`, including `<id>-<port>` hosts) as `Authorization: Bearer` and send it as
`X-Agent37-Key` instead; the bearer form stops working on instance hosts later this year.
The hosting API, `api.agent37.com`, keeps the bearer.

Two places changed: `instanceFetch` in lib/agent37.ts (chat, files, the readiness probe and
everything else that talks to a box's Agents API), and the "apikey" way through the edge in
lib/gateway-chat.ts. The latter now also sends the gateway's own token in `Authorization`,
which the header split frees up. The sandbox exec host and scripts/multi-agent-test.mjs
already used the new header. The college repo's instance calls already did too.

## The student questionnaire, second pass (Nov 10, 2026)

David, after building a college agent through the new path:

- **"What classes are you taking this semester?" is the class-by-class builder again.** The
  first port made it one text box; the college site had asked for each class's name, course
  number, and every day and time it meets, with extra blocks for a lab or a discussion
  section. "It was much more detailed." Rebuilt as a field type, `classes`
  (components/onboard/ClassListInput.tsx), used by both questionnaires. Stored one line per
  class ("Marketing 301 (MKT 301): Mon / Wed 10:00 AM - 10:50 AM and Fri 1:30 PM - 3:20 PM"),
  so USER.md and the intake email print it with no change.
- **"What does a great semester look like?" is gone.** The agent's "how they'll judge whether
  you're working" line is left out for students, the same as for the Personal Agent.
- **The College Agent is on the `/onboard` picker**, last (see the Nov 5 entry above).
- **Every agent's checkout opens on its three plans.** A role agent's funnel used to preset
  Solo and go straight to Stripe. David bought a CEO Agent that way and found the college
  funnel, which shows its three plans, the better experience: "This should be for all the
  agents." Solo leads for a role agent, Plus for the college agent, Team on plain
  `/onboard`. A plan picked on `/pricing` (`?plan=`) still goes straight to checkout.


## Technical Setup is one page, without the corporate section (Nov 10, 2026)

David: remove the "Corporate / Enterprise Setup" part of the Technical Setup page (`/setup`),
put the rest on one page, and say "Email" rather than "Business Email".

The corporate section held an IT contact, known network restrictions, a checklist for IT, and
pre-written emails to a Google Workspace or Microsoft 365 admin. It is gone. The two steps,
"Your Setup" and "Credentials", are one form with one submit, which sends what the old second
step sent ("apollo_setup_2": the CRM deal at deployment_ready, the credentials encrypted for
Super Admin, the summary email, the Telegram ping). The Telegram bot username is suggested
live from the assistant's name and the email until the client types their own. The endpoint
still accepts the old first step and still prints IT contact fields, so a tab left open on the
old page submits cleanly.

## "Warming up" waits 30 seconds at most (Nov 10, 2026)

David: the build screen's "Warming up, so your first message gets an answer" step was the slow
part of building a college agent, whose box was created and written within 4 seconds. The
step waits for Agent37 to connect the agent's chat host and enters the dashboard regardless
after a ceiling, which was 90 seconds and is now 30 (`WARMING_CAP_MS`,
components/onboard/BuildScreen.tsx). Nothing is lost by entering early: the chat route quietly
retries a first message for up to about 55 seconds while the host comes up, and only then says
the agent is still starting up.

## Podcast clip cards are drawn, not YouTube frames (Nov 10, 2026)

The podcast clips were cut vertically from a title card laid out wide, so every frame of every
clip, and so every YouTube thumbnail of one, reads "o [Claw] st" instead of "Apollo [Claw]
Podcast". Two attempts to frame YouTube's image differently could not show words the clip
never had (David: "still not seeing the podcasts look correct"). A podcast clip's card on
`/podcast` is now the podcast's title card drawn in code (`ClipArt`,
components/podcast/PodcastParts.tsx): the clip's number, the wordmark, "Podcast", the clip
title with a red cursor, and a red waveform. A clip is a podcast clip when its YouTube title
ends "| David Oralevich"; its number comes from `CLIP_NUMBERS` in lib/podcast.ts, read off the
clips' own frames. The college promos keep their YouTube frame in a centred vertical strip.
The share image for a clip page is still YouTube's thumbnail.

## Technical Setup: Tavily out, a second Telegram account in (Nov 10, 2026)

David: remove section 06 (Tavily) from `/setup`, and add "Do you need an additional Telegram
account?" with a plus sign that opens a section for a second account.

- **Tavily is gone from the page.** The endpoint still reads `tavily_api_key` if an old tab
  sends one, and the field stays in the encrypted list for submissions already stored.
- **The second account** opens from a button under the Telegram section: who it is for, a
  username suggested from that name (seeded apart from the first so the two never collide),
  the bot token and the username. Opened means wanted, so its token and username are required
  and must differ from the first's; closing it clears it and sends nothing. The token is a
  secret like the first (`telegram_bot_token_2` in `BYO_SECRET_FIELDS`, stored encrypted for
  Super Admin), and the summary email, CRM notes and Attio note list it as given or not.

## Intake questions sit on a white card and run full width (Nov 10, 2026)

David: make the question go across, for every question, and put the question on a white card
with a 1px #DDDDDD border, 10px corners and 20px padding.

- **The card** (`ConversationalIntake.tsx`) holds everything that belongs to one question: the
  agent's name, the question, its help line, the answer, Back / Continue and "Skip this one".
  The section label stays above it and "Saves as you go" below. The column widened from 640 to
  680 so the content inside the padding keeps roughly its old width.
- **Full width.** The heading used `text-wrap: balance`, which splits even a short question
  into two half-width lines. It is now `pretty`, which fills each line and only avoids a lone
  last word, at 24-32px (was 26-38px) so the usual questions fit one line on desktop. On a
  phone they wrap where the width ends.

## Intake trimmed: eight questions out, four reworded, three moved, mascot shown whole (Nov 10, 2026)

David, walking the CEO Agent intake:

- **Removed as repeats** of the Your Business page a few questions earlier: "What's your role?"
  (`title`, repeats "What is your role there?") and "How big is the organization you run?"
  (`team_size`, repeats "How big is the team?").
- **Removed as unneeded:** "Which recurring meetings do you run or sit in?"
  (`recurring_meetings`) and "How many emails land in your inbox on a typical day?"
  (`inbox_reality`). No code read them; they only became deep-dive rows in USER.md, and the
  agent reads both from the calendar and mailbox once connected.
- Records already holding any of the four keep them; the summary still lists them.
- **Renamed:** "Describe your business in a few sentences." is now "Describe your Business",
  in David's words.
- **"Always check with me first before it..."** (`guardrails`) is off the form too: "This is
  assumed." Its whole list is now the CEO entry's fixed `standardGuard`, so every CEO agent's
  Boundaries section carries all of it, the way the Law and Personal Agents already work.
- **"What do you want your agent to own?"** on every role agent; each used to name the role
  ("your CEO agent", "your Law Agent").
- **"What should it tackle first?"** moves to the end of every role agent's intake, just
  before "Anything else", under its own "Where to start" heading. Same key, same payload.
- **Tech stack, every agent on the shared list:** Communication comes first (it decides which
  mailbox and calendar the agent connects to); "Documents and files" is off (nothing on the
  agent's side read it); "Who looks after the technical side after launch?" is off.
- **"How do you naturally sound?"** is off; "Whose voice do you sound most like?" sets the
  voice. Old answers to any removed question still reach the agent's files.
- **"Where is the real bottleneck to growth right now?"** moves out of "The year ahead" to
  just before the agent's "first" question, under the same heading, for every agent: the
  bottleneck decides where to start.
- **"How does your team feel about bringing me in?"** is now "How does your team adapt to
  technology changes?" with answers to match (early adopters through cautious, or just me).
  Same `teamSentiment` key. David wrote "new technology"; "new" is off-brand site-wide.
- **The closing question** is now headed "Last question" and reads "Is there anything else I
  should know or be aware of?" (was "Last thing" / "Anything else I should know?"). The
  Personal and College agents keep their own wording under the same heading.
- **Documents are back.** David: "We don't have a place for adding documents." The old form had
  an upload; the one-question-at-a-time intake never did. "Any documents your agent should
  read?" now comes just before the last question, for every agent, optional. Files ride the
  build request as `uploadedFiles`, the same field the old form sent, so lib/agent-setup.ts
  reads PDFs and text into BUSINESS-CONTEXT.md on the instance and attaches every file to the
  team's intake email. Bytes are never autosaved or stored in the database. The documents and a
  face upload share 3.2 MB, which keeps the base64 request under the 4.5 MB hosting limit.
- **The agent's face above each question** is larger (52px). A chosen photo fills its circle
  as before; the agent's own mascot, a full standing figure, is shown whole at 60px tall with no
  circle, because a circle either cut its arms off or shrank it to a speck.

## Every agent's intake trimmed the CEO way (Nov 10, 2026)

David: "trim the industry ones too, make them the same format" as the CEO Agent.

- **Repeats of the Your Business page are off.** Size: Medical "How big is the practice?",
  Insurance "How big is the agency?", and on the industry pages Legal "Firm size", Healthcare
  "Clinical and admin staff", Hospitality "Staff on payroll", Construction "Crew size" and
  Non-profit "Paid staff" (all repeat "How big is the team?"). Role: Real Estate "What is your
  role in real estate?" (repeats "What is your role there?"). AI: the Law Agent's "Where is your
  team with AI tools generally?" (repeats the shared AI questions).
- **"Always check with me first" / "Always hand to a person" are off for every agent**, as for
  the CEO ("This is assumed"): CFO, Real Estate, Sales, Marketing, Recruiting (both paths),
  Medical, Insurance, Property Management. Each list became that agent's fixed `standardGuard`
  in ROLE_INTAKES, every option written in, so every agent of that kind gets the whole list in
  its Boundaries section rather than whatever a buyer ticked.
- **Marketing and Recruiting keep their "how far may it go" question** (publish or draft;
  how far to screen), which is a real preference. Their fixed list now follows that answer in
  one Boundaries line (`lib/guard-line.ts`); before, a role had either an answer or a fixed
  line, never both. Every other role's line is unchanged in shape.
- Records holding answers to removed questions keep them; the summary still lists them.

## Voice list widened; /setup drops the Anthropic key (Nov 11, 2026)

- **"Whose voice do you sound most like?"** offers sixteen voices, up from eight (added Warren
  Buffett, Mark Cuban, Brené Brown, Mel Robbins, Ann Handley, Malcolm Gladwell, Ryan Holiday,
  Sara Blakely), each with the words the agent should take from it. In the intake the write-in
  is always on screen ("Or name anyone whose writing you like") instead of hiding behind an
  "Other" tick: typing ticks "Other" for it, and it holds one of the three places. The payload
  is unchanged, so agent-files.ts still swaps the name in for "Other".
- **/setup has no Anthropic API key section** (David picked option B): the model account is
  set up with the customer on the setup call, so nobody pastes a key into a form and the page
  stops being the one place we ask a customer for an API key. Telegram is section 04 now. The
  endpoint still accepts a key from a tab opened earlier, and the team email, CRM note and Attio
  note list it only when one was sent.

## A Careers page (Dec 25, 2026)

David: "Let's add a careers page", with three positions: AI Agent Engineer, Client Onboarding Lead and
Business Development. They are listed as open because David confirmed being ready to interview and hire
for them. Take a role down when it is filled. Location, hours and pay are not on the page because David
has not given them; pay ranges are due before it goes live, since New York's pay disclosure law may
apply. JobPosting markup waits for a location. Applications go to hello@apolloclaw.ai. Linked in the
footer under Company.

## No pricing on any public page (Nov 12, 2026)

David: "I don't want to show any pricing anywhere." This reverses the Oct 4 decision (plans priced
in public on /pricing and /create-an-agent) and the Oct 19 one (/pricing is the only page that
prints a dollar amount). Apollo Claw's rule is now: no dollar amount on any public, marketing,
indexed page; pricing is discussed on a discovery call.

- **/pricing** keeps its plan names and what each plan includes. The price on each card is now
  "Talk to us" and each card's button is "Book a call" (SCHEDULE_CONSULT_URL). The add-on price in
  the FAQ and under the cards is gone, "no setup fee" reads "setup included", and the page is
  retitled "Plans | Apollo Claw". The /pricing redirect to /contact (Oct 26) is NOT touched here:
  the page stays hidden until David removes that one entry in next.config.ts.
- **/create-an-agent** shows the plans without prices. "Get started" still goes to
  /onboard?plan=, whose first screen and Stripe Checkout state the real price before anyone pays;
  an "Or book a call" link sits under each button. Open question for David: whether that
  self-serve path should stay on a public page at all, since it is the only place a buyer sees a
  price before paying.
- **/terms** no longer lists plan prices or the "$25 buys $25" line. It already says current
  prices are shown at checkout and are what binds. Last-updated date moved to Nov 12, 2026.
- **Left alone on purpose:** every charge disclosure a person sees before paying or while logged
  in (checkout routes, onboarding paywall, add-agent and seat purchase, billing, plan, credits
  and usage views), admin pages, the Stripe webhook, and the numbers in config/agent-plans.ts and
  lib/pricing/catalog.ts that the till reads. The unused ENTERPRISE.privateServersFrom figure was
  deleted.
- **Not in this repo:** the blog post /blog/how-to-hire-an-ai-consultant lives in Sanity and
  still says "An engagement that costs $5,000 and recovers even half of that has a 1-month
  payback." It needs a content edit in Sanity.

## The public phone number is the AI receptionist's (Dec 25, 2026)

(516) 814-9976 replaced David's own cell everywhere the site shows a number: the footer, /contact,
/get-started, the structured data, /llms.txt, public/hello.html and public/karan.html. It lives in
config/contact.ts. The two standalone pages said "reach me directly" beside the number, which is no longer
what happens, so they now say "get in touch". The Google Business Profile and other listings have to change
to match, and that is done outside this repo.

## Uploaded Word, Excel and PowerPoint files are read in full (Nov 13, 2026)

Until now the agent read only PDFs and text files from an upload; a .docx brand guide or an
.xlsx price list reached it as a file name. lib/enrichment.ts now reads the modern Office
formats too. They are zip archives of XML, so the text comes straight out of the XML with
`fflate` (already in the tree under @react-pdf/renderer, now a direct dependency at the same
version): Word paragraph by paragraph, PowerPoint slide by slide in order, Excel sheet by sheet
under each sheet's name with cells separated by " | " (up to 2,000 rows a sheet). Each XML part
is capped at 25 MB unpacked, so a crafted zip cannot inflate without limit. The legacy binary
formats (.doc, .xls, .ppt) get a note asking for .docx/.xlsx/.pptx or PDF; a damaged file gets
the existing "couldn't read it" note and the rest of the upload carries on. The documents step's
help line now names the formats.

## Share icons on blog posts (Dec 25, 2026)

David: "I don't see share icons on the Apollo Claw website by the blog". Every post has them under the title
and again after the last paragraph: LinkedIn, X, Facebook, email and copy link
(components/blog/ShareLinks.tsx). They are plain links, with no third-party script or tracking. Posts
without a featured image used to share under the home page's title; they now carry their own. Posts show the
day they were published, and no longer a "Last updated" line (David, the same day); dateModified stays in
the structured data.

## Blog triage, Organization schema and the map pin (Nov 14, 2026)

David approved the blog triage CSV as written ("just post it and do it"). The posts live in
Sanity, so the decisions live in `lib/blog-triage.ts`: `BLOG_NOINDEX` (11 posts, live at their URL
with robots "noindex, follow" and a self canonical) and `BLOG_MERGES` (27 posts, each a 301 to its
target through next.config.ts). Merged and noindexed posts are out of the sitemap; merged posts
are also out of the /blog index and the Recent Posts sidebar, since linking to a redirect helps
nobody. Merge sources stay in Sanity so passages can be lifted into the target. Every target is a
KEEP or REFRESH page (or /compare/ai-agent-vs-chatbot), so there are no chains. To change a
decision, edit that one file.

Whether NOINDEX posts stay listed on /blog is left as it was (listed), pending David.

The Organization node: the description now carries the delivery language (a Mac Mini on your
network or a private virtual server), the offer catalog leads with the flagship offers, the
Google Business Profile share link is both `sameAs` and `hasMap`, and `geo` is the designsbydaveo.com
pin (40.7799, -73.6465; was 40.7998, -73.651), which David confirmed. /create-an-agent leads with
"Book a discovery call"; "Or get started now" remains for the self-serve path. /invite and /auth
gained noindex layouts.

## The lockfile is npm 11's, and a check holds it there (Nov 30, 2026)

`npm ci` failed on main, so the lockfile looked out of step with package.json after every weekly
Dependabot PR. It was not: Dependabot writes package-lock.json with npm 11, and npm 10 (this
environment's) reads that file as missing entries under puppeteer-core. The Nov 10 "fix" and
the lockfile in #458 were npm 10 rewrites, which the next Monday's update converted back. Under
npm 11, main's lockfile installs exactly (`npm ci`: 713 packages, no errors).

- **npm 11 is the project's npm.** README says so, with `npx npm@11 install` for anyone on 10.
  The lockfile is not regenerated.
- **A Lockfile check** (.github/workflows/lockfile.yml, David picked option A) runs `npm ci` with
  npm 11 on every PR and every push to main, read-only, scripts off. It passes Dependabot's PRs
  and goes red only on real drift, a package.json change that never reached the lockfile.
  Vercel installs with the forgiving `npm install` and would not catch that.

## CFO and personal injury pages say what people search (Nov 30, 2026)

From David's Search Console export (last 3 months), two pages that already reach page 1 for
their searches were titled in other words:

- **/ai-agents/cfo**: searched as "cfo agent" (position 7.6), "cfo ai agent" (9.3) and "ai cfo
  agent" (16.4, the one click). Title was "AI Agent for CFOs: ..."; now "AI CFO Agent: Cash and
  Invoices by 8 AM", and the description opens "An AI CFO agent for the finance desk".
- **/industries/personal-injury-law**: searched as "ai intake specialist for injury law"
  (position 5.1, 179 impressions, no clicks) and "best ai intake specialist for injury law"
  (8.8). Only the social preview said "intake specialist"; the title and description now do:
  "AI Intake Specialist for Personal Injury Law".
- The two links that point at the personal injury page from the law-firms page and the "three
  law firms" post now use that phrase as their link text. Headlines and body copy are unchanged.
- page-dates and sitemap lastmod for both pages moved to Nov 30, 2026.

Not changed on purpose: the Long Island page ranks about #3 for its searches and gets no clicks,
which points at Google's AI answer and the map listing taking the click (it had 121 AI-answer
appearances in the same period), not at its title. The blog posts with the most impressions on
page 2 (Claude Max and OpenClaw, setup time, hiring an AI consultant, AI assistant for a CEO) live
in Sanity and are Donna's to retitle.

## "The 'openclaw' harness is not available": a runtime check in Super Admin (Dec 8, 2026)

David hit the message again in December. It is the instance's own Agents API speaking (POST
/v1/responses on the box): the box is up, the OpenClaw runtime behind it is not. Our chat route
passes the sentence through. On Dec 8 no admin action had touched either live agent since early
October, so the Oct 4 cause (our config writes, now gated off) does not explain it, and nothing we
store says what does: the hosting API calls both boxes "running", and the hourly credit sweep
reads both fine.

So the first fix is being able to see. Super Admin has a **Runtime check** button on each agent
(GET /api/admin/agents/{id}/runtime-check, lib/runtime-check.ts). It reads the box and changes
nothing: whether an OpenClaw gateway process is running, whether openclaw.json parses, disk and
memory, and the newest OpenClaw log lines. It answers with plain findings first (crashed or never
started, bad config, disk 95%+ full, memory under 200 MB, an error named in the log) and the raw
sections under them. Every token-shaped string is masked on the box and again on our side, so the
output can be pasted anywhere. Each run is audit-logged (agent.runtime_checked).

Recovery stays with the existing buttons: Revert defaults (removes our keys and restarts the box,
which also brings back a crashed runtime) and Resize (a full disk or too little memory). Not
added: an automatic restart from the chat route. A restart would hide a full disk or a bad config
behind a loop; the check says which it is first.

## AEO brief, part 1: description, pricing sentence, schema, dates, blog template (Dec 21, 2026)

From the AEO brief David approved (decisions locked Dec 19, blog section added Dec 21). This PR
is the structural half; the copy half (hosting words out, answer-first rewrites) is a separate PR
so the copy can be read on its own.

- **One description, verbatim** (lib/seo.ts CANONICAL_DESCRIPTION): the organization schema, the
  default and home meta description, the /company intro and the /llms.txt summary. It leads with
  private and secure and says "HIPAA-ready where needed", never "compliant". The Apollo.io
  disambiguation (DISAMBIGUATION) is the schema's disambiguatingDescription, a line on /company and
  a line in /llms.txt. The home meta description runs past 160 characters because the brief asks
  for the sentence verbatim; the first 160 carry the claim.
- **Pricing sentence**: PRICING_FAQ_ANSWER is now "Custom agents start at $5K. Pricing is custom
  per engagement..." on every pricing FAQ and in a "What Does It Cost?" section on /how-it-works
  and /ai-agent-for-business (components/PricingAnswer.tsx), server-rendered, with the call as the
  next step. This reverses Nov 12's "no pricing anywhere" for this one sentence, per the brief;
  deleting its first sentence goes back to no figure. /llms.txt carries no price.
- **Schema**: Service nodes on the 11 agent and industry pages built on UseCaseTemplate, provider
  by ORG_REF (the hand-built ones already had them). sameAs drops the share.google link (hasMap
  keeps it). LinkedIn stays: it refuses automated requests, so a 404 to curl proves nothing.
- **Dates, one source**: lib/page-dates.ts now lists every static page. The sitemap lastmod, each
  page's dateModified (PageModified, or the page's own PageDates constant via pageDate()) and a
  new visible "Last updated: <date>" at the end of the page (components/seo/LastUpdated.tsx) all
  read the same entry. Before, the home page said Oct 25 in its schema and Oct 19 in the sitemap,
  and /accessibility Oct 3 and Oct 9. Pages whose words changed here moved to Dec 21.
- **Blog** (/blog/[slug]): one "live" rule on every post query, list, home strip, post page,
  static params and sitemap: coalesce(publishedAt, _createdAt) <= now(). A scheduled post 404s
  until its day and stays out of the sitemap; the two live posts with no publishedAt count from
  their creation date instead of dropping out of the list. The page shows the optional `summary`
  under the H1 (and uses it as the schema description), the optional `faqs` under the article with
  FAQPage markup from the same text, and "Last updated" from _updatedAt, the same instant as
  dateModified and the sitemap lastmod. The two fields must be added to the post schema in the
  Sanity Studio, which is not in this repo.

## AEO brief, part 2: private and secure instead of where it runs; answers first (Dec 22, 2026)

The copy half of the AEO brief (sections 3 and 4), on top of part 1.

- **Hosting words are off the marketing pages.** "Private server", "virtual server", "VPS" and
  "Mac Mini" are gone from every public page except /security, which keeps the hardware for the
  buyer who asks (its section now opens with the plain fact: a dedicated private virtual server,
  or a Mac Mini in your own building, chosen at setup). In their place: "private and secure", and
  "HIPAA-ready" or "built for HIPAA environments" on medical and law-firm pages. Nothing says
  "compliant". The dashboard, /setup and admin keep their wording; they are the product, not
  marketing.
- **/compare/mac-mini-vs-private-virtual-server is gone**, 308 to /security, the one page the
  brief keeps hardware on. It is out of the sitemap, page-dates, /llms.txt and the business page's
  comparison links ("The Two Decisions Buyers Weigh" now).
- **Answers first.** Where a section opened with a scene or the pain before saying what the agent
  does, the "The X Agent handles..." sentence moved to the front: the CEO, CFO and Law Agents, and
  insurance, law firms, medical and real estate. The private equity and professional services
  heroes, the consultant-vs-in-house intro, the home hero subline ("We build private, secure AI
  agents for businesses and law firms...") and /security's intro now lead with the answer too.
- **FAQ markup** was checked on every page the brief names: each visible FAQ block has FAQPage
  JSON-LD with the same words, built from the same data.
- /security's nine em dashes are gone.

- **Dec 22, 2026: David confirmed the $5K figure stays** ("keep"), so PRICING_FAQ_ANSWER keeps
  its first sentence. Part 2 reached main as its own PR because #473 had been stacked on #472's
  branch and merged there, not into main.

## GA4 lead events (Dec 22, 2026)

- **`book_call_click`**: any link to `/book` or cal.com, caught by one delegated listener
  (components/BookCallTracking.tsx). public/hello.html is static and carries its own copy of the
  tag, consent defaults and listener. A click is not a booking.
- **`generate_lead`** with `form_name` = `contact`, `enterprise`, `chat` (the name and email form
  in the bubble and on /demo) or `newsletter`, fired only after the server accepts the submission.
- **Not counted:** /pre-call (emailed to people who already booked), /white-glove-onboarding
  (already sold), /setup (post-sale) and /onboard (a checkout, not a lead form).
- No personal data in event parameters. Events use the existing gtag shim and Consent Mode, so
  visitors who have not accepted send cookieless pings only, as page views already do.

## Online signup is off the public site (Dec 27, 2026)

David: clients should not register and build an agent online. Every page now leads to a discovery call.

- "Build My Agent" is gone from the agent, industry and law comparison pages (`components/AgentHero.tsx`), and
  /create-an-agent is deleted and redirects to /ai-agents. The login and /pre-call links book a call.
- **No checkout (Dec 29, 2026, David).** `/onboard` now redirects to /contact unless `?paid=1`, and both new-purchase
  checkout routes return 403 (`lib/checkout-status.ts`). This replaces the private pay link.
- The standalone agent sites followed on Dec 28, 2026, all but College. See "Calls to action" near the top.

## ChatGPT Ads: booked calls (Dec 26, 2026)

The pixel, consent handling and policy wording came in with #519 (`lib/openai-pixel.ts`), which sends
`book_call_click` and `lead_created`. This adds `appointment_scheduled`, the event David set up.

- **It counts bookings, not clicks.** People book on `/book`. When cal.com's embed reports a booking, the page goes to
  `/call-booked?from=cal&uid=...`, which hashes the booking id and forwards to `/call-booked/thanks`, where the event
  fires once. A rescheduled call is a separate signal and is not counted. A booking made on cal.com itself is not
  counted: its "Redirect on booking" setting needs the paid Teams plan, and David is not upgrading for it.
- **`/call-booked/thanks` is the confirmation page**: the booked time, an "Add to Calendar" file and the Zoom link (David,
  Dec 28, 2026), three next steps with the pre-call form, and who the call is with. No links to browse (David, Dec 28, 2026, of "While You Wait": "that's not nice").
  The time and link come from this tab's session storage, never the address, so analytics does not see them. The Zoom
  button is a button and not a link for the same reason: the link can carry the meeting passcode.
- Automatic advanced matching stays available, as #519 discloses on /cookies and /privacy.

## Answer-engine pass on the New York and legal pages (Dec 22, 2026)

David's request: the New York City, law firms, personal injury, family law and estate planning
pages answer their target question in the first lines, show a step-by-step workflow, and carry a
short FAQ with matching FAQPage markup.

- The New York page stays at `/ai-consulting-nyc`. It says the office is in Roslyn Heights and does not
  remark that it is not in Manhattan (David, Dec 22).
- The personal injury page renders PERSONAL_INJURY_FAQS, so it marks them up again (the Oct 12
  rule is unchanged: markup only where the questions render). Its title keeps "AI Intake
  Specialist" (Nov 30); "AI intake agent" is in the first lines and the description.
- Clio and Filevine are described only as the site already did: the agent connects to them, and
  every engagement is scoped.
- All new copy is approved by David before merge.

## Blog images carry the title (Dec 26, 2026)

David: "use the blog post images for the image header ... and then a pre-text, now there are duplicate titles."
Each featured image has its post's title printed on it, so the image IS the heading, on the post, on
/blog and in the home page row (`components/blog/PostImage.tsx`, alt text = title). Then the pre-text: the
summary, or the excerpt when the article does not already open with it. Posts with no image, or a square one
with no title on it, keep a written heading. An image without its title on it should not be uploaded wide.

## Custom Software page, Blog back in the nav and on the home page (Dec 25, 2026)

- **/custom-software** (David): software we build for clients, starting with law firms' case
  management, billing and CRM systems. Those three client builds are in progress, so they show as
  "In Progress" cards with no firm names and no numbers; each gets a full case study once it is
  live and the firm approves it. The "Built In-House" section is the proof available today, and
  every line of it is true of this repository: the platform (storefront, onboarding, dashboard,
  seats), Stripe billing with credit monitoring and auto top-ups, the Command Center CRM that
  website forms feed, and the agent admin tools. No price; the FAQ says it is quoted per project.
  Service and FAQPage JSON-LD, built from the same array as the visible FAQ.
- **Top nav** (David): Custom Software after Enterprise, Blog after Case Studies. The full menu
  still fits at 1280px, where it starts showing; narrower screens get the menu button. Footer
  carries Custom Software too.
- **From the Blog on the home page** (David): the three newest posts, between Proof and the FAQ.
  If Sanity is down or empty the section renders nothing rather than an empty shelf. The home
  page now revalidates hourly, like /blog.

## The home page, shorter and more visual (Dec 25, 2026)

David: "too much content, not enough imagery, not engaging enough, just too much going on." The
home page was about 1,100 words and 19 cards with one large image. It is now under 300 words:

- **Hero:** the same H1, one sentence, one button, and a large robot standing in the logo's
  brackets. The chat card came out; the chat bubble stays.
- **See it work:** the Donna demo plays on the page in a phone frame, muted, only while on screen,
  with a pause button. Visitors who ask for reduced motion press play themselves.
- **Agents:** large robots on their own brand colours, one short line each. A swipeable row on
  phones. The tenth tile, "Your Agent", goes to /create-an-agent.
- **Robot files:** the home page uses public/agents/robots/*.webp, made from David's full-size
  originals in Google Drive (Apollo Claw, one folder per agent). The small PNGs in
  public/agents/mascots stay: customers' agents save those paths as their avatars.
- **Results:** three outcomes, using figures the four stories already carried.
- **Blog:** picture, title and date. **Close:** a red band with the thumbs-up robot.
- **What came off** has a page of its own: the steps on /how-it-works, the questions and their
  FAQPage markup on /faq (the same HOME_FAQS list), the longer stories on /use-cases, "What We
  Make" on /company.
- **Menu:** at 1280px the eight links pushed Book a Discovery Call past the page margin (the
  Dec 25 note above says it fit; it did not). The gap and type are tighter from 1280 to 1400px.

**Later the same day, changes from David:**

- **Hero:** it shows one agent at a time, starting with the CEO, then the CFO, then the Medical. The
  robot and the words fade out and in together. The H1 keeps its exact words as the line above the
  agent's name, so search sees one steady headline. All nine agents' words are in the page source.
  There is a pause button, and reduced motion holds it on the CEO Agent.
- **Hero again:** the rotating robot came out and the banner from before the rebuild is back, words on
  the left and the chat panel on the right (David: "I kind of like my top banner from the original").
  Two lines changed: the call is 30 minutes to an hour, and the panel no longer quotes a build time.
- **Agents section again:** back to the nine small cards from before the rebuild, three across, a small
  robot beside each description. The large robots were "too big". The sentences live in
  components/home/agents.ts.

- **How It Works:** the page is gone and /how-it-works redirects to the four steps, now beside the
  Donna demo on the home page. Its cost section still runs on /ai-agent-for-business.
- **AI for Nonprofits:** the page is gone; /industries/nonprofit redirects to /ai-agents. The forms still
  offer Nonprofit as an answer, so an inquiry from one is recorded correctly.
- **Four more industry pages gone:** e-commerce, financial services, private equity and professional
  services had no agent behind them. Redirects are in next.config.ts. The three professional
  services client stories stay on /use-cases, and /enterprise still names PE-backed companies and
  professional services firms. Law, personal injury, medical, insurance, real estate and accounting
  keep their pages, because people search by industry.
- **Menus:** Security and Integrations moved out of the top menu; both are in the footer under
  Resources. The footer columns lost the gap between links.

## The Enterprise page, rebuilt (Dec 25, 2026)

**Now shorter, the same evening** (David: "I also don't like the enterprise page", and asked whether it is needed).
Kept, because "Enterprise" in the menu tells larger companies they are served. Two sections now: five
departments, one robot each, and four security facts. The rollout story, the seven-line checklist and the
"thirty days of training" line are gone. If it still does not earn its place, take it out of the menu and
redirect /enterprise to /what-we-do.

David: "Does the enterprise page make sense?", then "Rebuild Enterprise". Four card grids for four kinds
of organization became three parts: the rollout (one robot, then three, then five), what a security
review gets, and five departments with their agents. "Live in about two weeks" came out with the rest of
the site's build times, and "Trusted Across Leadership, Portfolios, and Campuses" because nothing backs it.
Hosting is described only as a private environment or hardware in the client's building; the detail is on
/security.

## Black text, and no "Last updated" lines (Dec 25, 2026)

David: "make the font on the site black. It's a little grayish now." Every word on a light background on the
public site is #000000, headings that were navy included. Text on navy stays light, form placeholders stay
grey, and the signed-in app keeps its own palette.

David, on the "Last updated" lines: "I don't like" them. They came from the AEO brief. The dates stay where
search and answer engines read them, dateModified and the sitemap, both from lib/page-dates.ts. Only the
legal pages (LegalPage.tsx) still show one, because a policy has to say when it last changed. The founder
byline stays where it was.

The AI Agents page, the same day: the cards are white on the light tan ground, four across, for contrast with the navy
banner, and "The Same Underneath" (Different jobs, one build) is gone with its four boxes.

The Weekly Claw, the same day: off the footer ("bad there") and into a small corner pop-up,
components/layout/NewsletterPopup.tsx. It shows once per visitor, after 20 seconds and 40% of a page, once
the cookie banner is answered, and never on the contact, booking, checkout, legal or signed-in pages. A
plain footer link under Resources opens it again. The cookie policy lists the one thing it stores.

## The Company page, shorter (Dec 25, 2026)

David asked for a review: no mention of Apollo.io, the redundant sections merged, "Let's Find Out What
an AI Agent Can Do for Your Business" removed, and the top in the same format as the other pages.
/company is now the standard hero ("The Team Behind Your AI Agent"), the founder, a row of the
AI agents, three steps and the FAQ link. The Apollo.io line stays in structured data and /llms.txt, where
only search engines and AI tools read it. Two claims came out because nothing supports them: that this
kind of agent "first became usable with us", and "30 days of support" (the 30 days are training).
The page lists only real people, with real names and roles; agents are always labeled as AI.

**Later the same day:** the row of agents came off, because under the founder's photo it read as staff
(David: "it looks like I'm putting them as part of my company"). The last Industries list went with it, a
footer column of four. Three of those pages stay live without a menu link (accounting firms, education,
human resources). The fourth, the AI Receptionist, is now in the agents list, so it is in the Agents menu,
on /ai-agents and in the footer (David: "keep AI receptionist options out there"). The footer shows
the agents in two short columns, because one list of twelve was too long, and
The Weekly Claw sign-up moved from a full-width row to a small field under Let's Talk.

**Fuller again, the same evening** (David: "we need to do more on our company page", and "How We Work" and
the FAQ link should not be on it). After the founder: What We Stand For, the home page's three client
results (components/home/Proof.tsx), and two panels, headquarters and open roles. Team members still
wait for real names, roles and photos.

**A team of four, the same night** (David: "We need to put four people who work there"). David, Donna and two
of the agents that work with her, each agent tagged "AI Agent", under "We Run on What We Build." David has no
staff to list and asked for made-up people; the page does not carry any, because clients look people up. A
real employee, contractor or partner can take one of the spots.

**The team is off again** (Dec 26, David: "the company page looks horrible with the agents. Put me back on
top"). David alone, large photo beside the bio, right under the hero. No agents on this page again.

**Fuller, with a road from 1999 to today** (Dec 26, David: remove "What We Stand For", "more extensive page
content", "a timeline from 1999 to current", "more of a roadmap than a straight line"). The page is now David's
story, the winding road (`components/company/Roadmap.tsx`), What We Build, Who We Serve, headquarters and
careers. Every stop on the road is real and sourced in that file; milestones are never invented, since clients
can check them. The heading says "Nearly Thirty Years" because the road beside it starts in 1999.

**The team is on, the road is off** (Dec 29, David). Three people under David's story, in black and white: Sonia
Gupta Anand (Strategic Advisor), Avidor Rabinovich (Chief Technologist) and Atachart (James) Changtroraleke
(Senior Software Engineer). David confirmed on Dec 30 that all three agreed. Anyone added later has to agree first.
David's bio still gives 1999 and 2007.

## Large robots on the agent pages (Dec 25, 2026)

After the home page went out, the same large robots went onto every page with the shared agent hero
(components/AgentHero.tsx) and onto the /ai-agents cards:

- **The robot stands in the logo's brackets**, in the agent's own colour, and shows on phones too.
  It was hidden there before. `robot` in lib/agentBrand.ts is the large file, `mascot` the small one.
- **Text in a brand colour on navy** goes through `vividOnDark()`. The CFO's navy badge and punch
  line were all but unreadable on the navy hero.
- Marketing and College have no large file yet, so they fall back to `mascot`.
- **The rotating banner is on /ai-agents** (David, later the same day: "put the scrolling image of the
  agents on the main AI agents page"). It is components/agents/AgentRotator.tsx, the home page's earlier
  hero with a smaller robot and the AI Receptionist added. The intro and the date sit above the cards.

## What We Do, rebuilt (Dec 25, 2026)

David: "What we do is a horrible page. It needs to be updated completely." It was twelve text cards
about a "bot" and four strips of tool logos. It is now a lineup of the robots and four jobs (the
inbox, leads, paperwork, money), each with one robot, one sentence, links to the job pages and one
message labeled as an example. About 300 words. The logo host it used, cdn.simpleicons.org, came out
of the content security policy with it.

The tools section showed the twelve names as text for a day; David wanted logos, so it is twelve logo tiles
from logos.composio.dev, the source /integrations already uses.

## No setup time, and no "month to month, setup included" (Dec 25, 2026)

David: "we need to remove the 15 minute sale throughout the site. That's just for VPS." The claim
that an agent is built in about 15 minutes was on the agent and industry pages, the comparison
pages, /pricing and thirteen FAQ lists. It only ever described the online build.

- No marketing page gives a build time. SETUP_TIME_ANSWER in config/faqs.ts is still the one answer
  to "how long does setup take?": it depends on the tools and the work, scoped first, tested
  before go-live. The three steps on the agent pages are Setup, First Week Live and Month 1+.
- The onboarding form still says it takes about 15 minutes, because that is how long the form
  takes to fill in.
- "Within minutes" about answering a lead or an inquiry is a different claim and stays.

"Month to month, with setup included" came off the same day (David: "That's not right. Off the
site completely"). It also contradicted PRICING_FAQ_ANSWER, which says a one-time setup plus a flat
monthly rate. Agent pages, comparison pages, FAQs and llms.txt name no contract length and never
call setup included. This replaces the wording set on Oct 19, 2026. /terms followed on Dec 30, 2026.

## The results section is gone (Dec 26, 2026)

David: "take this out 10 to 20 Hours a Week, Back in Your Hands. That whole section." The three client figures
came off the home page and /company, and components/home/Proof.tsx with them. The stories stay on /use-cases.

## Notes from Dave O (Dec 25, 2026)

David: "a history of all of the newsletters we've ever done." /notes lists all 30 issues of The Weekly Claw,
April 20 to December 21, 2026, one page each, linked from the footer. The words are as sent, from the mailbox.
Taken out: booking pitches, setup times, agent costs, compliance and hosting claims, and names of private people.
"Hit reply" became an email link. Issues are markdown files in content/letters, so adding one means adding a file.
The sign-up sits beside the latest issue, and the pop-up links to past issues.

## "Questions Buyers Ask" lives on /faq (Dec 25, 2026)

David: "Questions before Users Buy, shouldn't that go in FAQ?" The question lists on /ai-agents,
/ai-consulting-nyc and /ai-consulting-long-island are gone (/company: its own rebuild), with their FAQPage markup. Each
page has one line and a link (components/FaqLink.tsx) to its group on /faq, which already carried
every one of those questions. This replaces the Oct 27 rule that those pages show their own list.
Pages for one agent, one industry or one comparison keep theirs.
Dec 28, 2026: /ai-consulting-nyc shows its own list again; see the end of this file.

## The FAQ page is an accordion (Dec 26, 2026)

David: "make the FAQ page accordion style." Each question is one line that opens on click, several can be open
at once, and the topics are a menu that stays in view on desktop. The section ids (/faq#law-agent and so on),
the questions and the FAQPage markup did not change; closed answers are still in the HTML.

## One button style (Dec 25, 2026)

David: "The button on the homepage bottom is horrible." Every booking button on the marketing pages is plain
sentence-style type, 8px corners, no capitals, no typewriter face and no glow. On the red band that closes the
home page it is navy. The industry and agent pages that said "Schedule Your Consultation" now say "Book a
Discovery Call" like the rest.

## No agent price on marketing pages (Dec 25, 2026)

David: "Cost is OK in general, but not the cost of agents." This reverses the Dec 22 decision to
keep the $5K figure. PRICING_FAQ_ANSWER, components/PricingAnswer.tsx and every "What does it
cost?" question about our agents are gone, from the pages, /faq and the FAQ JSON-LD, along with the
cost starter on /demo and the cost mentions in two meta descriptions and on the CFO Agent page.
Marketing and content pages state no agent price. General cost topics stay. /pricing, plan data,
checkout, billing, Stripe and the signed-in app are unchanged.

Added the same day (#499): the custom software price FAQ, "How it is sold" on the Harvey and Lexis
comparisons, the pricing line in the /contact description and a few cost phrases in copy are gone too.
Two posts, "AI vs. Hiring: The Real Cost Comparison" and "AI Automation ROI: Real Numbers", redirect
through BLOG_MERGES (lib/blog-triage.ts); their Sanity source stays. /terms keeps its billing section.

## The Long Island page answers automation searches (Dec 26, 2026)

/ai-consulting-long-island got about 394 impressions and 1 click at position 15, on searches for implementation,
automation, "business audit", phone answering and appointment booking.

- Title and description now say automation and implementation, and drop "on your own hardware" (Dec 22 rule).
- One new section under the hero, built from the existing link cards. No new FAQ block (Dec 25 rule).
- There is no audit product. "AI business audit" is answered with discovery: we map your workflows.
- Phone answering and booking say only what /ai-agents/receptionist says.
- The New York and contact pages link to it from their existing "Long Island" wording.
- The chatbot comparison says "environment reserved for you", not "hardware".

## ChatGPT ads: a cookie-free count of our own (Dec 27, 2026)

GA4 and the OpenAI pixel report nothing until a visitor presses Accept, so most ad visitors were
invisible. `lib/ad-visit.ts` counts three events whatever the banner says: landing, booking click
and lead form (not newsletter). Consent, GA and the pixel are unchanged.

- Stored: daily totals only (New York day, ad id, event, landing path, count), in
  `ad_event_counts` (migration 0037). No cookie, storage or visitor id.
- Only links with `utm_source=chatgpt` and a real ad id in `utm_content` are counted.
- "Came from an ad" is held in memory. A full page load (reload, plain `<a>` link, new tab,
  public/hello.html) forgets it, so clicks and leads are an undercount.
- Counts are events, not people: a reload or a second click counts again.
- The shared rate limiter keys rows by IP. The counting function deletes this endpoint's rows
  older than an hour, the next time anything is counted.
- Read with `node scripts/ad-counts.mjs`.

## The New York City page is built out, with its own FAQ (Dec 28, 2026)

David asked for /ai-consulting-nyc to be built out and expansive, because New York City is a big market.

- The page renders NYC_FAQS in full and carries matching FAQPage markup. This is an exception to the Dec 25 rule
  ("Questions Buyers Ask" lives on /faq) for this page only. The list still lives in config/faqs.ts, so /faq shows
  the same words.
- Service claims restate what other pages already say. It names no clients, results or prices, and it gives the
  office as Roslyn Heights.
- Local Law 144 and the SHIELD Act are described from the city's and the Attorney General's own pages, both
  linked. Recheck them when the page is next edited.
- Components: SeoLanding accepts links inside column text, section intros and the closing line.
- Links in: the footer, /contact, /company and the Long Island page now link to it.

## Receptionist and accounting robots, hours and training wording (Dec 28, 2026)

David: "Yes, robots for accounting and receptionist." "30 days of hands-on training for the Mac Mini." "24/7 is a
bit much."

- /ai-agents/receptionist and /industries/accounting-firms open with the agent banner and a robot. The accounting
  robot is David's own art. The receptionist is his CEO robot adapted: orange, a headset mic, a phone on the chest.
- Accounting has a robot, not an agent: there is still no Accounting Agent in the menus or on /ai-agents.
- No marketing page says "24/7" or "around the clock". After hours, evenings and weekends are fine.
- The 30 days of hands-on training belong to the Mac mini, so they are stated only on /security, in its box.
  Everywhere else the copy says we train your team, with no length.
- The ten agent sites dropped their last cost and setup-time wording the same day.
