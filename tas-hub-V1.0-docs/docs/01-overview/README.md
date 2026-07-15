# 01 · Overview

## The Problem

Nigeria — sits on a specific, painful contradiction: a large, technically capable, crypto- and tech-aware youth population, with almost none of the reliable physical infrastructure needed to turn that awareness into building.

Three gaps compound each other:

1. **Unreliable electricity.** Chronic grid instability forces reliance on petrol generators, which are expensive, loud, polluting, and themselves unreliable at the fuel-supply level.
2. **Weak, inconsistent internet.** Even where power exists, connectivity is often too slow or unstable for real technical work — remote collaboration, node operation, structured online learning.
3. **No stable shared physical space.** Students and builders lack a secure, always-on location equipped for deep work, experimentation, and community learning — as distinct from a lecture hall or a cybercafé.

The result: talent exists, awareness exists, but neither compounds into capability because there is nowhere reliable to do the work.

## The Model: A TAS Hub

A **TAS (Tech & Sun) Hub** is a direct, physical answer to all three gaps at once, packaged into a single deployable unit: a solar-powered, internet-connected, furnished shipping-container facility placed at a high-density site — typically a university campus.

Each hub is designed to be:

- **Energy-independent.** Off-grid solar generation and battery storage mean the hub runs on sunlight, not the grid or diesel.
- **Connectivity-independent.** Starlink gives the hub broadband regardless of local ISP quality or campus network congestion.
- **Revenue-generating.** An on-site Ethereum staking node turns idle uptime into a funding stream that offsets hub operating costs.
- **Programmatically active.** The hub isn't just infrastructure — it hosts workshops, co-working sessions, and structured education (ReFi, Web3, blockchain fundamentals.IoT.climate)
- **Transparently measured.** Impact and spend are tracked through Green Goods for public, verifiable reporting.

This combination — energy, connectivity, revenue, programming, and transparency in one physical unit — is what distinguishes a TAS Hub from a generic "innovation hub" or co-working space.

## Who this documentation is for

This repository is written for:

- **TAS HUB stewards** who want to replicate a TAS Hub in a new location.
- **Community organizers** who want to bring reliable power, internet, and shared space to their own city, campus, or neighborhood.
- **Regen / ReFi / public-goods builders** who want a physical, verifiable infrastructure anchor for their coordination work.
- **DIY builders and makers** who want a technically complete reference for an off-grid solar + connectivity + compute deployment, independent of the community-programming layer.
- **Funders and partners** evaluating the model who want the real technical and operational detail behind the pitch.

You do **not** need to be part of Greenpill Nigeria or the TAS team to use this. The entire point of the CC BY-SA 4.0 license is that you can copy this blueprint outright, adapt it to your own site, budget, and climate, and deploy your own hub — as long as you share your improvements back under the same terms.

## How this repo is organized

- Start with [`02-architecture-blueprint`](../02-architecture-blueprint/README.md) if you want the physical build: container, foundation, solar, battery, Starlink, staking node, electrical, furniture, and full bill of materials.
- Go to [`03-operational-playbook`](../03-operational-playbook/README.md) once the hub is built, to understand how it's actually run day-to-day: access, staffing, maintenance, safety, programming.
- Read [`04-integrations`](../04-integrations/README.md) for the software/tooling layer: documentation and impact tracking (GreenGoods), smart metering (Switch Electric), and Ethereum staking setup.
- Read [`05-funding-and-impact`](../05-funding-and-impact/README.md) for the budget model and transparent-reporting approach.
- If you just want the condensed "build your own" path without reading every deep-dive doc first, go straight to [`06-replication-guide`](../06-replication-guide/README.md).

## Licensing, in plain language

This documentation is released under **CC BY-SA 4.0**. That means:

- You can copy this whole repo, rename it, and build your own hub with it — including for commercial or institutional purposes.
- You must credit Tech & Sun / Greenpill Nigeria as the origin of the blueprint.
- Whatever you publish based on this (a modified version of these docs, a new region-specific fork) has to carry the **same open license** — you can't take this open work and lock your version behind a closed or more restrictive license.

The intent is simple: this blueprint should be able to spread to as many communities as possible, and every improvement made anywhere should be shareable back to everyone else building the same thing.

## A note on scope and honesty

TAS Hubs are a young, actively evolving model — the first full deployment (NAU/UNIZIK, Awka) only reached operational readiness in Q1 2026, and a second hub (Nsukka, Enugu) is being built out as funding allows. This documentation reflects the **real reference build**, not an idealized one. Where a spec is a placeholder, a regional default, or still being finalized, that will be flagged explicitly rather than presented as settled fact. See [`CONTRIBUTING.md`](../../CONTRIBUTING.md) for how to help close those gaps.
