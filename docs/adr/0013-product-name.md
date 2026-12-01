# ADR-0013: Product name

> **Document control:** Version 1.0 | Status: Accepted | Decision owner: Founder | Approver(s): Founder | Date: 2026-12-01 | Last updated: 2026-12-01

## Related work

- Backlog task IDs: F0.3 (claims and terminology approval), F3.1–F3.3
- Related records: [OC-1 in the document index](../README.md), [claims matrix](../product/claims-matrix.md) (C-005), [ADR-0010](0010-public-claims-ceiling.md), [website copy register](../product/website-copy-register.md)
- Supersedes / superseded by: None. This record settles the name half of OC-1 only; terminology approval under F0.3 stays open.

## Context

The site and documents carried the working name **AuraSync**. OC-1 already flagged the product name as an open conflict, because the imported HEW drafts call the product "Human Energy Wearable" and this repository never adopted that framing. Naming was therefore treated as a founder decision (F0.3) rather than an engineering choice.

A clearance check on 2026-12-01 found the working name was **not clear**:

- **`AURASYNC`, US Reg. 99566670** — live and registered 14 July 2026, owner Xiamen Junnong Agricultural Supplies Sales Co., Class 14 goods including "wrist watches; timepieces".
- **ASUS "AURA SYNC", US Reg. 5,431,309** — Class 9, live, with §8 and §15 accepted in 2024, plus UK registrations (2018, 2026) and a 2026 US filing covering classes 9, 11 and 28 (suspension letter 30 July 2026).
- **Same-name third parties:** AuraSync by Genesis Technologies (aurasync.ai, AI hiring), AuraSync ERP (Brazil), aurasync.biz, useaurasync.com.
- **Same-category, near-name:** Light Mandalas "Light Alchemy AuraSync" (a wellness light and biofeedback device) and **Aurasyn** at aurasyn.in (HealthTime Bio Engineering, Dubai — a health wearable).
- **Domains:** `aurasync.com` registered 2014 and listed for sale at USD 45,000; `aurasync.net` serves an "Asus Aura Sync Utility" download page; `.co` and `.in` registered; `.io` and `.health` appeared unregistered.

The founder then directed a rename toward the human-energy sync/transfer idea. Two of the most literal readings of that direction were rejected on evidence:

- **"HumanSync"** is occupied in the same category: `humansync.com` is a live US longevity/executive-health clinic (acquired by Cenegenics), and Laboratorios Bagó del Ecuador runs an active "HumanSync" health brand.
- A name built on **energy transfer** would pull the brand toward **C-005**, which the claims matrix marks Prohibited ("responds to human energy", "transfers energy into your body"). The site had just been re-centred on the person specifically to stay clear of that wording.

## Decision drivers

- Be free of a directly conflicting registration in the goods and services this concept would use.
- Carry the sync/attunement idea without asserting that anything is transferred into the body.
- Be registrable on a domain the project can actually hold.
- Stay consistent with the person-first reframe and ADR-0010's ceiling.

## Options considered

| Option | Benefits | Costs / risks | Evidence |
|---|---|---|---|
| A. **Rhythma** | Sync-as-rhythm without a transfer claim; short and pronounceable; no branded product found in the category | `.com` is parked (would need purchase); `.health` is registered; brand must be established from zero | `rhythma.io` unregistered on 2026-12-01; `rhythma.health` registered |
| B. Resonova | Coined, low collision risk | `.com` registered; only `.io` free | `resonova.io` unregistered |
| C. Ritmia | Coined and short | `.com` and `.io` both registered; brand would live on `.health` | `ritmia.health` unregistered |
| D. Keep AuraSync | No change work | Direct Class 14 registration, an ASUS Class 9 registration, four same-name software brands, and a same-category wellness device; `.com` priced at USD 45,000 | Clearance check above |
| E. HumanSync | Closest literal reading of the founder's direction | Live same-category clinic and an active pharma health brand | `humansync.com`, Laboratorios Bagó |

## Decision

**Accepted 2026-12-01 at the founder's direction: the product and site are named Rhythma.**

- `AuraSync` is retired as the public name; `Rhythma` replaces it on the site, in the metadata and footer, in the page copy, in `package.json`, and in the document titles.
- The wordmark reads `RHYTHMA`; the accessible label is "Rhythma home".
- The rename is a brand-string change only. **No copy was reworded and no claims-matrix row changed state**; C-005 and C-006 remain Prohibited, and ADR-0010's ceiling is unchanged.
- The preserved storefront mock-up keeps its original filename (`docs/prototypes/aurasync-6-sense-harmonizer-store.html`) so its provenance and the links to it stay intact.
- `rhythma.io` is the intended domain, subject to purchase and registration.

## Consequences

- Any future naming change is a new ADR; this record is not edited in place.
- **Trademark clearance is not complete.** Only USPTO and UK public records plus registry RDAP were checked; no search was run at IP India or EUIPO, and no legal opinion exists. Registering "Rhythma" in the intended classes needs that work first.
- **Terminology approval under F0.3 remains open.** The name is decided; the vocabulary the product uses is not.
- The domain is not yet owned. Publishing before purchase means the site lives on its hosting subdomain.

## Evidence

- Registry checks (RDAP) on 2026-12-01 for `rhythma.io`, `rhythma.health`, `rhythma.com`, `resonova.io`, `ritmia.health` and others in the comparison set; DNS lookups cross-checked each result.
- Public trademark and web searches on 2026-12-01 for AURASYNC (US Reg. 99566670), ASUS Aura Sync (US Reg. 5,431,309), HumanSync, SyncBody and the candidate names.
- Founder decision recorded in chat on 2026-12-01, choosing Rhythma from the shortlist.

## Review triggers

- Before any trademark filing, or before the name is used on paid material.
- If a conflicting "Rhythma" mark or product is found in the intended classes.
- If the intended domain cannot be acquired at an acceptable price.
- When F0.3 terminology approval is taken up.
