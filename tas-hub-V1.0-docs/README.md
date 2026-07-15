<p align="center">
  <img src="images/diagrams/TASlogo.png" alt="Tech and Sun (TAS) logo" width="160"/>
</p>

<h1 align="center">Tech & Sun (TAS) Hubs — Documentation & Blueprint</h1>

<p align="center">
  An open-source, replicable blueprint for solar-powered, internet-connected community hubs , We will call this V1.0, new hubs may give rise to V2 and updated versions.<br/>
  Built by <a href="https://github.com/Greenpill9ja">Greenpill Nigeria</a> · Live pilot at NAU/UNIZIK, Awka · <a href="https://techandsun.com">techandsun.com</a>
</p>

<p align="center">
  <img alt="License: CC BY-SA 4.0" src="https://img.shields.io/badge/License-CC%20BY--SA%204.0-lightgrey.svg"/>
  <img alt="Status" src="https://img.shields.io/badge/status-active--pilot-brightgreen"/>
  <img alt="Maintained" src="https://img.shields.io/badge/maintained-yes-blue"/>
</p>

---

## What is a TAS Hub?

A **Tech & Sun (TAS) Hub** is a self-contained, solar-powered shipping-container facility that provides a community — most often a university campus — with three things it usually cannot rely on: **steady electricity, steady internet, and a safe physical space to learn and build.**

Each hub combines:

- **Off-grid solar power** (panels, charge controllers, inverter, lithium battery bank)
- **Satellite internet** (Starlink)
- **On-site Ethereum staking node infrastructure** (revenue-generating compute)
- **A furnished co-working / co-learning interior** (desks, chairs, storage, workshop space)
- **Smart metering and impact-tracking integrations** (Switch Electric, GreenGoods, Karma GAP)

The result is infrastructure that keeps running when the grid, the ISP, or the fuel supply doesn't — and a physical anchor for community programming: workshops, ReFi/Web3 education, and local builder support.

This repository is the **open, exhaustive, technical documentation** of that model — architecture, bill of materials, wiring and system design, construction sequence, and day-to-day operations — written so that **any community, cooperative, or regen-space builder anywhere can read it and replicate a TAS Hub outright**, adapting it to local conditions, budget, and code.

> **Origin:** The TAS model was piloted in Owerri, Nigeria, and is being scaled to university campuses through the **[TAS Round](https://hub.regencoordination.xyz/t/tech-sun-round-by-greenpill-nigeria/393)**, a Localism Fund community grant program . The first full deployment is live at Nnamdi Azikiwe University (NAU/UNIZIK), Awka; a second hub at the University of Nigeria, Nsukka (Enugu) is in progress.

---

## Why this repo exists

Infrastructure gaps like unreliable power and internet are one of the biggest blockers to community-led learning and building, especially in university towns across Nigeria and similar contexts globally. TAS proves a working model — but a working model that lives only in one team's heads and one country's build logs doesn't scale. This repo exists to turn that model into a **documented, licensed, forkable public good**, so that:

- A community group in another state or country can build their own hub without reinventing the design.
- Funders and partners can evaluate the model on its technical merits, not a pitch deck.
- Contributors can improve the design over time — better wiring diagrams, cheaper BOMs, region-specific adaptations — and those improvements flow back to everyone.

---

## Repository Structure

```
tas-hub-docs/
├── README.md                          # This file
├── LICENSE.md                         # CC BY-SA 4.0 full license text
├── CONTRIBUTING.md                    # How to propose edits, additions, corrections
├── CODE_OF_CONDUCT.md                 # Community standards for contributors
├── docs/
│   ├── 01-overview/                   # Mission, model, who this is for
│   ├── 02-architecture-blueprint/     # Full technical blueprint (solar, battery,
│   │                                    Starlink, staking node, container, furniture)
│   ├── 03-operational-playbook/       # Running the hub day-to-day: access, staffing,
│   │                                    maintenance, safety, programming
│   ├── 04-integrations/               # GreenGoods, Karma GAP, Switch smart metering,
│   │                                    Ethereum staking integration
│   ├── 05-funding-and-impact/         # Budget model, funding transparency, impact
│   │                                    tracking methodology
│   └── 06-replication-guide/          # Step-by-step "build your own hub" DIY guide
├── images/
│   ├── 01-site-and-foundation/
│   ├── 02-fabrication-and-cladding/
│   ├── 03-solar-and-electrical/
│   ├── 04-connectivity-and-staking/
│   ├── 05-furniture-and-interior/
│   ├── 06-completed-hub/
│   └── diagrams/                      # Wiring diagrams, floor plans, system schematics
└── .github/
    └── ISSUE_TEMPLATE/                # Templates for build reports, corrections, questions
```

---

## Table of Contents

| Section                                                                   | What's inside                                                                                                                                                           |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [01 · Overview](docs/01-overview/README.md)                               | The problem, the model, who a TAS Hub is for                                                                                                                            |
| [02 · Architecture & Blueprint](docs/02-architecture-blueprint/README.md) | Full technical spec: container, foundation, solar array, battery bank, inverter, Starlink, staking node, electrical/metering, furniture, and the full Bill of Materials |
| [03 · Operational Playbook](docs/03-operational-playbook/README.md)       | Daily operations, access control, staffing model, maintenance schedule, safety protocols, incident response, programming calendar                                       |
| [04 · Integrations](docs/04-integrations/README.md)                       | GreenGoods documentation tooling, Karma GAP impact tracking, Switch Electric smart metering, Ethereum staking setup                                                     |
| [05 · Funding & Impact](docs/05-funding-and-impact/README.md)             | Budget breakdown, funding transparency model, impact reporting methodology                                                                                              |
| [06 · Replication Guide](docs/06-replication-guide/README.md)             | A condensed, step-by-step DIY path for a new team building their first hub                                                                                              |

---

## Quick Facts (Reference Build — TAS Hub, NAU/UNIZIK Awka)

| System                                 | Spec                                                                                    |
| -------------------------------------- | --------------------------------------------------------------------------------------- |
| Structure                              | Repurposed 20ft/40ft shipping container, insulated, wood-clad exterior                  |
| Solar array                            | 7 × 600W panels (4.2kW array)                                                           |
| Inverter                               | 6kVA hybrid inverter                                                                    |
| Battery storage                        | 7.2kWh lithium battery bank                                                             |
| Connectivity                           | Starlink Gen 3 (V4 standard kit)                                                        |
| Compute / staking                      | 2 × mini-PC nodes (16GB RAM, 2TB NVMe SSD, 6th-gen i5), customized by Nodebridge Africa |
| Metering                               | Switch Electric smart meter + gateway                                                   |
| Furniture                              | Custom desks, collaborative tables, ergonomic seating, storage                          |
| Documentation Impact Reporting tooling | GreenGoods (build/session/workshop logs and impact metrics)                             |
| Capacity                               | 13                                                                                      |

> Full specs, sizing rationale, and part-by-part reasoning live in [`docs/02-architecture-blueprint/`](docs/02-architecture-blueprint/). Treat the numbers above as the **canonical reference build** — adapt panel count, battery capacity, and inverter size to your own site's sun-hours and load profile using the sizing worksheet in that section.

---

## Images

This repo is meant to be a _visual_ build log as much as a written one. All photos and diagrams live under [`/images`](images/), organized by build phase so they map directly onto the construction sequence in the blueprint docs. If you're contributing:

- Drop photos into the matching subfolder (e.g. a foundation-pour photo goes in `images/01-site-and-foundation/`).
- Use descriptive, numbered filenames: `02-foundation-rebar-placement.jpg`, not `IMG_2189.jpg`.
- Reference images in docs using relative paths: `![Foundation rebar placement](../../images/01-site-and-foundation/02-foundation-rebar-placement.jpg)`.
- Keep individual images under ~2MB where possible (compress before committing — GitHub repos are not built for storing raw, unoptimized photo dumps). For large photo/video archives, link out to an external album instead of committing the files.

---

## License

This work is licensed under a **[Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)](LICENSE.md)**.

In short: you are free to copy, adapt, and build on this documentation — including commercially — as long as you **credit Tech & Sun / Greenpill Nigeria** and **license your derivative under the same terms**. See [`LICENSE.md`](LICENSE.md) for the full legal text and [`docs/01-overview/README.md`](docs/01-overview/README.md#licensing-in-plain-language) for a plain-language explanation.

---

## Links

- Website: [techandsun.com](https://techandsun.com)
- Build log / funding thread: [Tech & Sun Round — Greenpill Nigeria (Regen Coordination Hub)](https://hub.regencoordination.xyz/t/tech-sun-round-by-greenpill-nigeria/393)
- GitHub org: [github.com/Greenpill9ja](https://github.com/Greenpill9ja)
- X/Twitter: [@techandsunhubs](https://x.com/techandsunhubs)

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Corrections, translations, region-specific adaptations, and better wiring diagrams are all welcome — open an issue or a pull request.
