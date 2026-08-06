# 06 · Replication Guide — Build Your Own TAS Hub

This is the condensed path for a team building its first hub. Begin with [`00-start-here`](../00-start-here/README.md) and the [`REFERENCE-BUILD-STATUS.md`](../REFERENCE-BUILD-STATUS.md) record, then use this guide to sequence local design, construction, and operating decisions.

## Phase 0 — Before you commit

- [ ] Confirm there's a real community need (unreliable power/internet, lack of shared learning/building space) that this model actually addresses at your target site.
- [ ] Identify a host site and secure institutional/community buy-in *before* fundraising or design work goes further — see [`../02-architecture-blueprint/site-selection-and-foundation.md`](../02-architecture-blueprint/site-selection-and-foundation.md#1-site-selection-criteria).
- [ ] Research your local electrical code, building permit, and satellite-equipment regulations. This varies by country and is not covered in depth in this repo — treat it as a required local research task.
- [ ] Read the full [`02-architecture-blueprint`](../02-architecture-blueprint/README.md) and [`03-operational-playbook`](../03-operational-playbook/README.md) sections end to end at least once before budgeting, so your cost estimate reflects the real scope (construction *and* ongoing operations, not just hardware).
- [ ] Name an asset owner, operator, maintenance owner, incident lead, and backup for each role before procurement.

## Phase 1 — Design and budget

1. Run the [`sizing-worksheet.md`](../02-architecture-blueprint/sizing-worksheet.md) against your actual site conditions and expected load — do not copy the reference build's numbers directly.
2. Fill in your own [`bill-of-materials.md`](../02-architecture-blueprint/bill-of-materials.md) with local sourcing and costs.
3. Add labor, permitting, and a contingency margin (commonly 10–15% of total budget) — construction budgets that don't include contingency reliably run over.
4. Decide your funding model — see [`../05-funding-and-impact/README.md`](../05-funding-and-impact/README.md) for approaches and the transparency practice worth adopting from day one.

## Phase 2 — Site and foundation

Follow [`site-selection-and-foundation.md`](../02-architecture-blueprint/site-selection-and-foundation.md) in full: site survey, structural foundation design and pour, and the pre-delivery checklist.

## Phase 3 — Structure

Follow [`container-and-structure.md`](../02-architecture-blueprint/container-and-structure.md): container sourcing/inspection, fabrication (openings, reinforcement), insulation, cladding, exterior finish.

## Phase 4 — Power system

Follow, in order:
1. [`solar-power-system.md`](../02-architecture-blueprint/solar-power-system.md)
2. [`battery-and-inverter.md`](../02-architecture-blueprint/battery-and-inverter.md)
3. [`electrical-and-metering.md`](../02-architecture-blueprint/electrical-and-metering.md)

Get a qualified electrician involved from the wiring design stage, not just for final sign-off.

## Phase 5 — Connectivity and compute

1. [`connectivity-starlink.md`](../02-architecture-blueprint/connectivity-starlink.md)
2. [`ethereum-staking-node.md`](../02-architecture-blueprint/ethereum-staking-node.md), only if the separate revenue, custody, security, support, and operational-risk review approves it. Skip it otherwise; the hub does not depend on staking.

## Phase 6 — Interior fit-out

Follow [`furniture-and-interior.md`](../02-architecture-blueprint/furniture-and-interior.md).

## Phase 7 — Software/integrations layer

Set up named ownership for operational records, impact or funder reporting, energy alerts, account recovery, and, only if approved, staking-node operations. The [operating capabilities guide](../04-integrations/README.md) maps the reference tools to those responsibilities.

## Phase 8 — Staffing and launch

1. Assign the roles in [`staffing-and-roles.md`](../03-operational-playbook/staffing-and-roles.md), even if one person holds several at first.
2. Write and post your access policy — see [`access-and-scheduling.md`](../03-operational-playbook/access-and-scheduling.md).
3. Run through [`safety-protocols.md`](../03-operational-playbook/safety-protocols.md) and [`incident-response.md`](../03-operational-playbook/incident-response.md) with everyone who'll operate the hub, before opening.
4. Set your preventive [`maintenance-schedule.md`](../03-operational-playbook/maintenance-schedule.md) and put it on a real calendar.
5. Plan your first programming cycle — see [`workshop-and-programming.md`](../03-operational-playbook/workshop-and-programming.md).

## Phase 9 — Open, operate, and document

Run daily operations per [`daily-operations.md`](../03-operational-playbook/daily-operations.md), log everything, and treat your build as a contribution back to this repo:

- Photograph every phase and drop images into the matching `images/` subfolder.
- If your specs, costs, or design choices differed from the reported reference, create an as-built record explaining the source and reason — see [`CONTRIBUTING.md`](../../CONTRIBUTING.md).
- Consider publishing a safe, region-labeled as-built BOM and sizing worksheet output with its assumptions and evidence status for the next builder.

---

**The point of this guide is momentum with rigor** — enough structure to not miss something critical (foundation, electrical safety, staffing continuity), without pretending every detail can be fully specified in advance for every possible site. Adapt deliberately, document what you changed, and share it back.
