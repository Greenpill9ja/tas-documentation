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
- **Sustainability-oriented.** A hub can pursue an optional revenue model, such as a staking deployment, only after its operational, security, and financial assumptions have been validated.
- **Programmatically active.** The hub isn't just infrastructure — it hosts workshops, co-working sessions, and structured education (ReFi, Web3, blockchain fundamentals.IoT.climate)
- **Transparently measured.** Operations, maintenance, spending, and impact can be tracked in tools appropriate to the local team and funder requirements.

This combination — energy, connectivity, revenue, programming, and transparency in one physical unit — is what distinguishes a TAS Hub from a generic "innovation hub" or co-working space.

## Who this documentation is for

This repository is written for:

- **TAS Hub stewards** who want to replicate a TAS Hub in a new location.
- **Community organizers** who want to bring reliable power, internet, and shared space to their own city, campus, or neighborhood.
- **Regen / ReFi / public-goods builders** who want a physical, verifiable infrastructure anchor for their coordination work.
- **Qualified installers and technical reviewers** who need a documented starting point for an off-grid solar, connectivity, and optional compute deployment.
- **Funders and partners** evaluating the model who want the real technical and operational detail behind the pitch.

You do **not** need to be part of Greenpill Nigeria or the TAS team to use this. The entire point of the CC BY-SA 4.0 license is that you can copy this blueprint outright, adapt it to your own site, budget, and climate, and deploy your own hub — as long as you share your improvements back under the same terms.

## How this repo is organized

- Start with [`00-start-here`](../00-start-here/README.md) to choose a path for your role and understand the required safety and evidence gates.
- Check [`REFERENCE-BUILD-STATUS.md`](../REFERENCE-BUILD-STATUS.md) before relying on a reported reference value.
- Continue to [`02-architecture-blueprint`](../02-architecture-blueprint/README.md) for the physical build: container, foundation, solar, battery, connectivity, optional compute, electrical, furniture, and the bill of materials.
- Go to [`03-operational-playbook`](../03-operational-playbook/README.md) once the hub is built, to understand how it's actually run day-to-day: access, staffing, maintenance, safety, programming.
- Read [`04-integrations`](../04-integrations/README.md) for operating capabilities, reference tools, and the optional Ethereum staking path.
- Read [`05-funding-and-impact`](../05-funding-and-impact/README.md) for the budget model and transparent-reporting approach.
- If you want the condensed "build your own" path after the initial gates, go to [`06-replication-guide`](../06-replication-guide/README.md).

## Licensing, in plain language

This documentation is released under **CC BY-SA 4.0**. That means:

- You can copy this whole repo, rename it, and build your own hub with it — including for commercial or institutional purposes.
- You must credit Tech & Sun / Greenpill Nigeria as the origin of the blueprint.
- Whatever you publish based on this (a modified version of these docs, a new region-specific fork) has to carry the **same open license** — you can't take this open work and lock your version behind a closed or more restrictive license.

The intent is simple: this blueprint should be able to spread to as many communities as possible, and every improvement made anywhere should be shareable back to everyone else building the same thing.

## A note on scope and honesty

TAS Hubs are a young, actively evolving model. This documentation distinguishes **reported reference details**, **verified as-built evidence**, and **local design decisions**. A statement is not a reusable specification until its source, date, and validation status are recorded. See [`REFERENCE-BUILD-STATUS.md`](../REFERENCE-BUILD-STATUS.md) and [`CONTRIBUTING.md`](../../CONTRIBUTING.md) for how to improve the record.
