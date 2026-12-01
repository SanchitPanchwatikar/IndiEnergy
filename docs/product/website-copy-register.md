# Website Copy Register — Claims Matrix Mapping

> **Document control:** Version 0.5 | Status: Draft audit — no claim approved | Owner: Founder / product copy owner | Last reviewed: 2026-12-01 (re-audit after the product rename to Rhythma)

This register maps the public copy on the P1 website to the [claims matrix](claims-matrix.md), as required by [ADR-0010](../adr/0010-public-claims-ceiling.md) ("every public claim must map to a claims-matrix row"). It is an audit record, not an approval. No claim in the matrix has an evidence link, an approver, or a market recorded, so **no benefit, outcome, diagnostic, or measurement claim is approved for publication**.

## Scope and method

- **Pages audited:** `/` (home), `/how-it-works`, `/concept-status`, `/privacy`, `/terms`, and `/contact` (added 2026-12-01 under F3.3).
- **State audited:** the working tree on 2026-11-21, before commit and before any deployment. At audit time nothing had been pushed or published; the work has since been committed and pushed to `main` (`69b3e74`, CI passing) and remains undeployed.
- **Ceiling applied:** ADR-0010 Option A — concept-only factual description, explicit non-claims, C-002-type feature description, and C-001-type measurement description with a quality caveat. Benefit language (C-003) is excluded entirely.
- **Re-audit, 2026-12-01 (F3.3):** the `/contact` route was added, the footer gained a Contact link, and the privacy notice's Contact paragraph was corrected to link to it instead of stating no route exists. The new page was scanned and mapped below; it asserts no claim, and no matrix row changed state.
- **Re-audit, 2026-12-01 (human-first reframe):** the site was re-centred on the person rather than the device, at the founder's direction. `/` gained a "What we mean by human energy" definition section and a matching FAQ; the hero, steps and principles were rewritten person-first; `/how-it-works` and `/concept-status` gained a one-line terminology definition; the metadata description and footer were reworded. **No matrix row changed state.** `C-005` remains **Prohibited**, and the everyday-sense definition is written so that the affirmative use of "energy" cannot be read as the transfer or measurement claim.
- **Re-audit, 2026-12-01 (product rename):** the site name changed from AuraSync to Rhythma at the founder's direction, after a clearance check found the old name occupied (`AURASYNC`, US Reg. 99566670, Class 14; ASUS Aura Sync, Class 9). Only the brand string changed — the wordmark, metadata, footer, page copy and the two FAQ answers below. **No other copy was reworded and no matrix row changed state**; the C-005 position is unchanged, and the new name carries the sync-as-rhythm sense without asserting transfer.
- **Method:** each block of claims-bearing copy was read on the page and mapped to a matrix row, to "non-claim", or to "no claim" (governance/status/navigation text). Copy was also scanned for the terms `energy, detect, diagnose, treat, cure, prevent, stress, anxiety, depression, burnout, calm, proven, clinical, reduce, improve, relieve, benefit, guarantee, track, monitor, measure`. Every hit was then classified as an assertion, a negation, or a stated limitation.

## Result

| Result | Count |
|---|---|
| Copy blocks asserting a claim that needs matrix approval | 0 |
| Copy blocks mapping to an unapproved matrix row, written within the concept ceiling | 10 |
| Copy blocks that are explicit non-claims (negations) | 17 |
| Copy blocks that make no claim (status, governance, navigation, legal) | remainder |
| C-003 benefit wording found | 0 |
| C-005 / C-006 assertions found | 0 (prohibited phrases appear only inside negations) |
| Unresolved copy items | 2 (see Open items) |

## Mapping by page

Status column uses the matrix's own states. "Within ceiling" means the copy stays inside ADR-0010 Option A and does not need a new approval; it does **not** upgrade the matrix row.

### `/` — home

| Copy block | Matrix mapping | Status | Note |
|---|---|---|---|
| Eyebrow "Concept · In development"; H1 "Start with the person, not the reading." | No claim | — | Framing only: names the person as the subject. Asserts no measurement, benefit, or outcome. |
| Hero paragraph: "built around your energy, your attention, and your rest — not around a dashboard… quiet instruments in that, and nothing more." | Concept description; touches C-002 | C-002 — Proposed | "Energy" names the experience the concept is organised around, not a quantity the product reads. The sensor is explicitly demoted to an instrument. |
| "No product for sale. No medical claims. No data collected here." | Non-claim | — | Prevents an offer-for-sale reading. |
| Strip "What this is not": "It does not diagnose, treat, or measure 'energy', and it does not transfer or harmonise it either — the word is used here only in its everyday sense." | Non-claim; C-005, C-006 | Prohibited (stated as negation) | Defines the term at the same point it denies the mechanism, so the affirmative uses below cannot be read as a transfer claim. |
| "Why we start with the person" H2 and body: "…testing whether a quiet instrument and a short breathing practice can ask for less of yours." | No claim — hypothesis | — | Written as a question under test, not a result. |
| Body: "We are not claiming it reduces stress or improves health…" | Non-claim; C-003 | Evidence needed (deliberately not asserted) | Explicit disclaimer of the C-003 benefit claim. |
| Terms H2 "What we mean by human energy." and intro | No claim — definition heading | — | Announces a definition rather than a capability. |
| Terms 1: "An everyday word" — "not a force, a field, or a charge in the body" | No claim — definition | — | Excludes the mechanical readings of "energy" that C-005 prohibits. |
| Terms 2: "Not a measurement" — "Nothing in this concept measures, transfers, or harmonises energy." | Non-claim; C-005 | Prohibited (as negation) | Restates the C-005 denial inside the section that introduces the term. |
| Terms 3: "You are the subject, not the output" — "No score about you, no label, no prediction." | Non-claim | — | Denies every inference the matrix would otherwise require approval for. |
| Step 01 Sense: "intended to read pulse, skin conductance, skin temperature, and movement… estimates with a quality flag, never as a diagnosis." | C-001 | Evidence needed | Intent tense + required quality qualifier + explicit denial of diagnosis. |
| Step 02 Notice: "You see your own signals, plainly, and you decide what they mean to you. No mood label, no stress score…" | C-004 partial + non-claim | Evidence needed (not asserted as delivered) | Puts interpretation with the person and names what is excluded. |
| Step 03 Breathe: "a guided breathing session gives your attention somewhere simple to rest. You start it, and you can stop it at any time." | C-002 | Proposed | User control, no guaranteed effect. |
| Principles H2 "The person comes before the feature." + "Your permission", "Local-first", "Honest signals" | No claim — design intent | — | Privacy and honesty intent; no capability assertion. |
| "Where we are" list (Concept defined / This website / app / device / trial) | No claim — project status | — | Status labels only; the trial row says "usability only". |
| FAQ 1: "Can I buy an Rhythma device?" → "No. There is no product for sale…" | Non-claim | — | |
| FAQ 2: "You say 'human energy'. Do you measure it?" → "No. The phrase is used in its everyday sense…" | C-005 | Prohibited (as negation) | New. Answers the exact question the reframe invites, and the answer is a denial that also re-lists what the sensor does read. |
| FAQ 3: "Is this a medical device?" → "No. Rhythma is not intended to diagnose, treat, cure, or prevent any condition." | Non-claim; C-006 | Prohibited (as negation) | |
| FAQ 4: "…may display pulse and HRV estimates… They do not establish whether you are stressed, calm, anxious, or unwell." | C-001 | Evidence needed | Both halves of the ADR-0010 requirement: qualified measurement wording plus denial of the emotional-state inference. |
| FAQ 5: "What does this website collect about me?" → "Nothing." | Non-claim | — | Matches the site as built (no forms, cookies, or analytics). |
| CTA "The build log is public." | No claim | — | **Open item 1.** Factually unverified — see Open items. |

### `/how-it-works`

| Copy block | Matrix mapping | Status | Note |
|---|---|---|---|
| Intro: "This page describes the intended interaction of a concept, not a finished product… a person first, a practice second, and hardware last. 'Energy' is used on this site in its everyday sense… and nothing here measures it." | Non-claim / status | — | Sets intent tense for the whole page and carries the same terminology definition as `/`. |
| Signal table, row 1: pulse and HRV — "may show" changes over time; "cannot tell you" whether you are stressed, calm, anxious, or unwell | C-001 | Evidence needed | The "may show / cannot tell you" pairing is the required qualification. |
| Signal table, rows 2–4: skin conductance, skin temperature, movement | Descriptive sensor wording; no matrix row | — | Each row pairs a surface observation with an explicit "cannot" limit. No row claims an emotional or clinical inference. |
| Note: "Signals vary with activity, fit, skin contact, temperature… A value being displayed does not make it meaningful." | C-001 qualification | Evidence needed | Supplies the caveat ADR-0010 requires beside measurement copy. |
| 02 Notice: "Because the person is the subject, attention comes before interpretation… good, limited, or unavailable… does not convert a reading into a mood, a stress score, or a prediction." | Feature description, adjacent to C-004 | Evidence needed (not asserted as built) | Person-first framing plus the existing denial of interpretation; no score or prediction offered. |
| "Self-reported check-ins, if they are added later… You would be able to edit or delete them…" | C-004 | Evidence needed | Conditional future wording plus consent/edit/delete qualification. |
| 03 Breathe: five session steps, and "the part that depends most on you rather than on a reading" | C-002 | Proposed | Control-first description ("Pause and stop are always visible"); no effect claim. |
| "A note on safety" | Non-claim; C-006 | Prohibited (as negation) | Wellness concept, not a crisis service or medical device. |
| "Privacy by default" | No claim — design intent | — | |
| "Accessible by design" | No claim — design intent | — | **Open item 2.** Intent wording ("are intended to work…"), not a verified conformance statement. |

### `/concept-status`

| Copy block | Matrix mapping | Status | Note |
|---|---|---|---|
| Intro: "It starts with the person — what someone wants to notice about their own energy, attention, and rest — and treats hardware as optional." | No claim — positioning | — | Affirmative use of "energy" as lived experience only; no capability attached. |
| Status table (website, app, device, waitlist, pilot, sales) | No claim — status facts | — | Says waitlist is closed, sales "None", no price or delivery date. |
| Note: "'In review' means the work is complete enough to be reviewed, not approved or launched." | No claim — governance | — | Prevents reading a status label as approval. |
| Roadmap P1–P5 | No claim — sequence | — | P5 states "No efficacy claim." |
| Non-claims list (7 items) | C-001, C-004, C-005, C-006 exclusions | Prohibited / Evidence needed (as negations) | "We do not claim to measure, transfer, or harmonise 'energy'; the word is used here only in its everyday sense"; "We do not turn 'energy' into a score, a label, or a prediction about you" (new); "We do not diagnose, treat, cure, or prevent"; "We do not detect anxiety, depression, or burnout"; "We do not infer your emotions from a sensor reading"; no launch/price/delivery promise; no simulated login, payment, or stock. |
| "How decisions get made" | No claim — governance | — | "A design document is not approval. A working URL is not launch." |

### `/privacy` and `/terms`

| Copy block | Matrix mapping | Status | Note |
|---|---|---|---|
| Privacy: "We collect nothing here today"; waitlist intent; local-first app intent | Non-claim | — | Marked "Draft for review"; makes no compliance claim for any market. |
| Terms: "No offer for sale"; "Not medical advice"; content may change; no warranty | Non-claim; C-006 | — | Reinforces that nothing on the site is an offer or medical advice. |

### `/contact`

| Copy block | Matrix mapping | Status | Note |
|---|---|---|---|
| H1 "No inbox is open yet." and the intro paragraph | Non-claim — availability | — | States the support route is closed; makes no offer and no capability claim. |
| "What will open here" | Non-claim — governance | — | Names a precondition (a monitored address with a named owner) before any waitlist or pilot. |
| "Health and safety" | Non-claim; C-006 | Prohibited (as negation) | "Nothing here is medical advice… does not provide care"; directs to a professional, a local emergency number, or a crisis service. |
| "Reporting something wrong on this site" | Non-claim — governance | — | Treats overstated copy as a defect rather than a marketing claim. |
| "What this page does not do" | Non-claim | — | No form, capture, chat or analytics; matches the site as built. |
| "Status" | Non-claim — status | — | Route inactive; says where it will be published when it opens. |
| Footer "Contact" link; privacy-notice Contact paragraph | No claim — navigation | — | Adds a link and corrects a now-stale sentence; no capability wording. |

### Shared surfaces

| Copy block | Matrix mapping | Status | Note |
|---|---|---|---|
| Root metadata description | Concept description; touches C-002 | C-002 — Proposed | Reworded person-first; still carries "Not a medical device. No product for sale." |
| Footer description | Non-claim; C-005, C-006 | Prohibited (as negation) | "It starts with the person — your energy, your attention, your rest — and treats hardware as optional." Affirmative "energy" here is the same everyday sense defined on `/`, and the same paragraph denies diagnosis and treatment. |

## Prohibited-language scan

The scan ran over `app/` and `components/`. The raw grep returned **56 lines**, but 36 of them matched only because the term `track` also matches Tailwind's `tracking-*` type utilities (e.g. `tracking-[0.22em]`, `tracking-wide`); one further line was the `prefers-reduced-motion: reduce` rule in `app/globals.css`, which is not copy. After removing those, **19 lines of page copy** remained, holding **39 term occurrences**. Classification of every group:

| Term | Lines | Occurrences | Classification |
|---|---|---|---|
| energy | 2 | 2 (`/` strip, `/concept-status` non-claim) | Negation only — "does not measure", "do not claim to measure, transfer, or harmonise". No C-005 mechanism claim. |
| diagnose / treat / cure / prevent | 8 | 20 (`/`, `/how-it-works`, `/terms`, footer) | Negation only — "not intended to diagnose, treat, cure, or prevent". No C-006 claim. |
| detect / anxiety / depression / burnout | 1 | 4 (`/concept-status` non-claim) | Negation only. |
| stress / calm / anxious | 7 | 11 (`/` FAQ and step 02, `/how-it-works` table row and readout note) | Used either to deny inferring an emotional state or to name a prohibited inference. No stress score, mood label, or emotion inference is offered. |
| reduce / improve | 2 | 2 (`/` hypothesis disclaimer) | Negation — "We are not claiming it reduces stress or improves health". No C-003 benefit claim. |
| proven / clinical / guarantee | 0 | 0 | — |

The declared term set also included `measure`, `monitor`, `relieve` and `benefit`. Those add four further lines (`/` measurement caveat, `/how-it-works` local-storage and stop notes, `/privacy`), all neutral engineering or privacy wording with no efficacy claim, for 23 copy lines in total.

One further "treat" occurrence is engineering prose, not a health claim: `/how-it-works` says offline use and a sensor-free path "are treated as first-class" — it is counted above but carries no medical meaning.

**Re-run after `/contact` (2026-12-01).** The scan was repeated over `app/` and `components/` with the full declared term set, including `measure`, `monitor`, `relieve` and `benefit`. It returned **26 copy lines holding 46 occurrences**, against 24 lines and 44 occurrences immediately before the `/contact` change. Both new hits are on `/contact`: `monitored` ("a monitored support address"), which is support-ownership prose with no measurement claim, and `treated` ("treated as a defect"), governance prose with no medical meaning — the same class as the "treated as first-class" note above. No C-005 or C-006 phrase appears outside a negation on the new page, and the page has no form, field, or submit path.

**Re-run after the human-first reframe (2026-12-01).** The same scan now returns **37 copy lines holding 62 occurrences**, up from 26 lines and 46 occurrences. The increase is the reframe itself: the site now names the term it is built around instead of avoiding it. Per term: `energy` 12, `measure` 11, `treat` 10, `stress` 6, `diagnose` 6, `prevent` 3, `cure` 3, `calm` 3, `monitor` 2, `reduce` 1, `improve` 1, `detect` 1, `anxiety` 1, `depression` 1, `burnout` 1.

All 12 `energy` lines were classified individually, because this is the term the change moves:

| Classification | Lines | Where |
|---|---|---|
| Definition | 3 | `/` "human energy means the ordinary thing… not a force, a field, or a charge in the body"; `/` H2 "What we mean by human energy"; `/` terms intro |
| Affirmative framing, no capability attached | 4 | `/` hero "built around your energy"; `/concept-status` "notice about their own energy"; footer "your energy, your attention, your rest"; root metadata |
| Question that the copy then answers with a denial | 1 | `/` FAQ 2 "You say 'human energy'. Do you measure it?" |
| Negation | 5 | `/` strip; `/` terms "Not a measurement"; `/` FAQ 2 answer; `/concept-status` non-claim; `/concept-status` "do not turn 'energy' into a score" |

Every affirmative use sits inside a page that also defines the term and denies the mechanism, and the two negations on `/` bracket the definition section. No line says the product responds to, measures, transfers, or harmonises energy, and no line attaches an outcome, score, or reading to the word. **C-005 remains Prohibited and unviolated.**

No C-005 or C-006 phrase appears outside a negation. No testimonial, study, endorsement, price, launch date, stock level, or simulated authentication/payment flow exists anywhere in the app.

## Open items

1. **"The build log is public."** (`/` closing CTA) — the copy asserts repository visibility, which has not been verified and cannot be until the project is pushed. Before launch: confirm the repository is public, or reword to "The build log will be public."
2. **"Accessible by design."** (`/how-it-works`) — the paragraph is written as intent, and no accessibility audit has been run. Keep the intent tense, or replace it with a specific, verified statement once an audit exists.

Neither item is a claims-matrix violation; both are accuracy items to resolve before deployment.

## Sign-off

| Role | Decision | Date | Notes |
|---|---|---|---|
| Founder / business approver | Pending | | Confirms the mapping, the everyday-sense definition of "energy", and the two open items |
| Qualified claims reviewer for the launch market | Pending | | Required before any benefit or outcome wording is added |
| Product copy owner | Pending | | Re-runs this audit on every copy change |

## Re-review triggers

- Any new sentence that describes a capability, benefit, outcome, measurement, or comparison.
- A new page, waitlist, or app screen with public copy.
- A matrix row moving from Evidence needed to Review required or Approved.
- A change to sensor, device, or app behaviour that the copy describes.
- Any deployment of these pages to a public URL.
