# STR Design Quote Studio - Team Handoff

Prepared: May 19, 2026

## Project Links

Open these locally:

- Package overview: `http://127.0.0.1:4173/index.html`
- Quote Studio: `http://127.0.0.1:4173/pricing.html`
- Direct file path: `/Users/michaelmire/Documents/Codex/2026-05-19/i-need-you-to-turn-this/pricing.html`

If the local server is not running, open the HTML file directly or run a simple static server from this folder.

## What This Build Is

This is a short-term rental interior design package and quote tool. It started as a package comparison page plus a pricing calculator based on the Design Fee & Furniture Budget Calculator workbook.

The pricing page has now been reframed into a client-facing Quote Studio. The goal is to make the experience more useful than Showplace's estimator by showing value before lead capture, while keeping the internal pricing math available for review.

## Current Pages

### `index.html`

This is the package overview page. It explains:

- Full Service
- Remote Design
- Design Refresh
- Standard, Theme, Theme+, and Immersive tiers
- Scope comparisons
- Service path differences

The main calls to action now point to the Quote Studio.

### `pricing.html`

This is the Quote Studio. It includes:

- Project/client inputs
- Primary goal
- Launch timing
- Revenue scenario assumptions
- Fulfillment choices
- Service model
- Package tier
- Square footage, bedrooms, sleep spaces
- Furnished-property inputs
- Immersive room inputs
- Live quote output
- Client-facing recommendation
- Tier comparison
- Proposal preview modules
- Internal pricing breakdown
- Structured quote JSON
- Saved estimate records in local browser storage

## Main Files

- `index.html` - package overview page
- `pricing.html` - Quote Studio page structure
- `pricing.js` - pricing logic, proposal rendering, JSON payload, save/copy actions
- `script.js` - package comparison rendering for `index.html`
- `styles.css` - shared site styling and Quote Studio styling
- `assets/hero-interior.svg` - hero visual asset

## What Was Added

### 1. Quote Studio Framing

The pricing page is no longer presented as only a calculator. It now guides the user from scope to recommendation to proposal.

New page framing:

- Scope
- Recommend
- Propose

### 2. Client-Friendly Inputs

Added:

- Project Name / Client
- Property Address
- Primary Goal
- Target Launch Window
- Current ADR
- Current Occupancy
- Nightly Rate Lift
- Occupancy Lift
- Receiving / Delivery
- Installation
- Photography

### 3. Client-Facing Quote Summary

The top quote now shows:

- Total planning estimate
- Design fee
- Furniture budget
- Fulfillment allowance
- Projected annual lift
- Timeline
- Payback scenario

### 4. Package Recommendation

The tool now recommends a package based on service mode, guest capacity, immersive scope, furnished-property status, and project goal.

Current recommendation rules are in `pricing.js` inside:

```js
function recommendedTier(inputs) { ... }
function recommendationCopy(inputs, selected) { ... }
```

### 5. Fulfillment Allowance

The tool now adds a separate planning allowance for:

- Delivery / receiving
- Installation
- Photography / launch staging

Current logic is in `pricing.js` inside:

```js
function fulfillmentBreakdown(inputs, result) { ... }
```

### 6. ROI / Payback Scenario

The tool now models:

- Current annual revenue
- Projected annual revenue
- Annual lift
- Payback window

Current logic is in `pricing.js` inside:

```js
function revenueScenario(inputs, clientTotal) { ... }
```

### 7. Proposal Preview Modules

The Quote Studio now includes client-facing proposal modules:

- Property & ROI
- Design Journey
- Ordering & Procurement
- Logistics & Launch
- Room Scope

These are rendered in `pricing.js` inside:

```js
function renderProposalModules(inputs, selected, fulfillment, scenario) { ... }
```

### 8. Room-by-Room Furnishing Allocation

The tool now converts the furniture budget into a high-level room allocation:

- Bedrooms
- Living and dining spaces
- Garage / game room
- Outdoor amenities
- Essentials, decor, and styling

Current logic is in `pricing.js` inside:

```js
function roomScopeRows(inputs, selected) { ... }
```

## Current Example Output

Using the default inputs, the Quote Studio produces approximately:

- Selected tier: Immersive
- Total planning estimate: `$104,206`
- Design fee: `$29,000`
- Furniture budget: `$64,056`
- Fulfillment allowance: `$11,150`
- Projected annual lift: `$23,207`
- Payback scenario: `53.9 months`

Remote Design mode was tested and recalculates correctly:

- Selected tier switches to Theme Plus
- Immersive option is disabled
- Total planning estimate recalculates to approximately `$79,556`

## Verification Completed

The following checks were completed:

- `pricing.js` syntax check passed
- `script.js` syntax check passed
- `index.html` parsed successfully
- `pricing.html` parsed successfully
- Browser check passed for `index.html`
- Browser check passed for `pricing.html`
- No local console errors found
- No horizontal page overflow found
- Remote Design interaction recalculates quote and disables Immersive

Note: Browser screenshot capture timed out in the current environment, but DOM, rendering, calculations, and console checks passed.

## What Still Needs To Be Built

These are the next user experience improvements to prioritize.

### High Priority

1. Add a true step-by-step wizard mode

The current form is improved, but still long. A guided wizard would make it easier for non-technical users.

Suggested steps:

- Property
- Revenue
- Package
- Rooms
- Fulfillment
- Proposal

2. Add detailed room editing

The current room scope is an allocation model. It should become editable.

Build:

- Bedroom rows
- Living room row
- Dining row
- Game room row
- Outdoor row
- Essentials row
- Immersive space controls per room
- Furniture keep/remove per room

3. Add proposal export

The tool should generate a clean client proposal.

Build:

- Print-friendly proposal view
- Download as PDF
- Copy proposal summary
- Shareable quote payload

4. Separate client view from internal view

The internal breakdown is useful for the team, but a client should see a cleaner proposal.

Build:

- Client View tab
- Internal Review tab
- Admin / Pricing Logic tab

5. Improve saved quotes

Saved quotes currently use browser local storage.

Build:

- Rename saved quote
- Load saved quote back into form
- Duplicate quote
- Delete individual quote
- Compare saved quote versions

### Medium Priority

6. Improve package recommendation logic

The recommendation is currently rule-based. It should become more explainable.

Add:

- Confidence score
- Why this package
- What would move the user up/down a tier
- Warning when selected package does not match project scope

7. Add Showplace-style education tabs

To fully match or beat Showplace, add tabs or modules for:

- Property & Market Analysis
- Design Journey
- Ordering & Procurement
- Logistics & Delivery

The current proposal modules are a first version of this.

8. Add market assumptions

Current ROI inputs are manual.

Future version could include:

- Market ADR
- Occupancy range
- Comparable listing notes
- Seasonality
- Risk notes
- Regulatory disclaimer

9. Add visual design polish

Improve:

- Sticky quote panel proportions
- Mobile wizard layout
- Proposal-card hierarchy
- Button placement
- Print styling
- Empty states

### Lower Priority

10. Add CRM/database integration

The quote JSON is already structured. A future backend can save it to:

- Airtable
- Supabase
- HubSpot
- Google Sheets
- Custom CRM

11. Add authentication or admin lock

Internal pricing assumptions should eventually be protected.

12. Add assumption editor

Pricing constants are currently in code. Future version should let an admin edit:

- Design rates
- Tier floors
- Furniture assumptions
- Fulfillment allowances
- ROI defaults

## Important Product Direction

Do not copy Showplace's gated-estimate behavior.

The better experience is:

1. Give the user a useful estimate first.
2. Show what is driving the number.
3. Explain the package fit.
4. Show what happens next.
5. Then ask them to save, book, or request a full proposal.

This makes the product feel more generous, more transparent, and more premium.

## Collaboration Workflow

Use GitHub as the shared source of truth. Do not pass around zip files or manually replace folders, because that makes it too easy to overwrite another person's work.

Recommended structure:

```text
main = latest approved version
feature branches = each person's work
pull request = review + merge point
auto-deploy = live team preview
```

Best practice:

1. Put this project folder into a GitHub repository.
2. Protect `main` so no one edits it directly.
3. Each person creates a new branch for their task.
4. Each person opens a pull request when ready.
5. Review and merge the pull request into `main`.
6. Auto-deploy `main` to a shared preview URL with GitHub Pages, Netlify, Vercel, or Cloudflare Pages.
7. Everyone pulls the latest `main` before starting new work.

Suggested file ownership:

- Pricing/math changes: `pricing.js`
- Quote page UX and structure: `pricing.html`
- Visual design and responsive behavior: `styles.css`
- Package overview/content: `index.html` and `script.js`
- Team process and project notes: `QUOTE_STUDIO_TEAM_HANDOFF.md`

Avoid having two people make large edits to the same file at the same time, especially `pricing.js`.

## Codex Safety Prompt For Teammates

Use this at the start of any Codex editing session:

```text
Before editing, check git status and pull the latest main. Create a new branch for my changes. Do not overwrite unrelated changes. After editing, summarize changed files and run syntax checks for pricing.js and script.js.
```

## Suggested Codex Prompt For Continuing

Copy and paste this into Codex when continuing the project:

```text
You are continuing work on the STR Design Quote Studio.

Project folder:
/Users/michaelmire/Documents/Codex/2026-05-19/i-need-you-to-turn-this

Local pages:
http://127.0.0.1:4173/index.html
http://127.0.0.1:4173/pricing.html

Current goal:
Continue improving the Quote Studio so it beats the Showplace estimator in features, design clarity, and usability.

Do not rebuild from scratch. Preserve the existing pricing logic in pricing.js unless there is a clear bug. Work with these files:
- index.html
- pricing.html
- pricing.js
- script.js
- styles.css

Current state:
- index.html explains package paths and tiers.
- pricing.html is now framed as a Quote Studio.
- pricing.js contains workbook pricing logic plus fulfillment allowances, ROI/payback scenario, package recommendation, proposal modules, room allocation, saved quote JSON, and local saved estimates.
- styles.css contains the shared design system and Quote Studio layout.

Next task:
Build a more user-friendly step-by-step wizard inside pricing.html/pricing.js without removing the existing full form. The wizard should guide users through:
1. Property
2. Revenue
3. Package
4. Rooms
5. Fulfillment
6. Proposal

Requirements:
- Keep the live quote visible.
- Keep the internal breakdown available below or behind an Internal Review section.
- Add editable room rows for bedrooms, living/dining, game room, outdoor, essentials, and immersive spaces.
- Add a cleaner client proposal view.
- Add a print/export-friendly proposal section.
- Keep the UI responsive and avoid horizontal overflow.
- Verify in the browser at http://127.0.0.1:4173/pricing.html.
- Run syntax checks on pricing.js and script.js before finishing.
- Do not add external dependencies unless necessary.
```

## Suggested Next Build Order

1. Build wizard navigation without changing pricing math.
2. Add editable room rows and connect them to the quote.
3. Add client proposal / internal review tabs.
4. Add print proposal styling.
5. Add load/delete for saved quotes.
6. Move pricing assumptions toward an editable admin model.

## Notes For The Team

This is currently a static front-end prototype. It can be shared as a folder or hosted as static files.

The most important file for quote logic is:

`pricing.js`

The most important file for page layout is:

`pricing.html`

The most important file for visual design is:

`styles.css`

When editing, avoid changing pricing constants casually. If pricing assumptions change, document them in this handoff or in a future changelog.
