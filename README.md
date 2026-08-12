<p align="center">
  <img src="images/diagrams/tas-logo.png" alt="Tech and Sun (TAS) logo" width="160"/>
</p>

<h1 align="center">Tech & Sun (TAS) Hubs — Documentation & Blueprint</h1>

<p align="center">
  An open-source, replicable blueprint for solar-powered, internet-connected community hubs. This is the V1.0 reference; future verified revisions will be published as new versions.<br/>
  Built by <a href="https://github.com/Greenpill9ja">Greenpill Nigeria</a> · Live pilot at NAU/UNIZIK, Awka · <a href="https://techandsun.com">techandsun.com</a>
</p>

<p align="center">
  <img alt="License: CC BY-SA 4.0" src="https://img.shields.io/badge/License-CC%20BY--SA%204.0-lightgrey.svg"/>
  <img alt="Status" src="https://img.shields.io/badge/status-active--pilot-brightgreen"/>
  <img alt="Maintained" src="https://img.shields.io/badge/maintained-yes-blue"/>
</p>

---

## What is a TAS Hub?

A **Tech & Sun (TAS) Hub** is a solar-powered shipping-container facility that provides a community, most often a university campus, with three things **steady electricity, steady internet, and a safe physical space to learn and build.**

Each hub combines:

- **Off-grid solar power** (panels, charge controllers, inverter, lithium battery bank)
- **Satellite internet** (Starlink)
- **Optional Ethereum staking infrastructure** (a separately approved revenue-compute path)
- **A furnished co-working / co-learning interior** (desks, chairs, storage, workshop space)
- **Smart metering and impact-tracking integrations** (Switch Electric, GreenGoods, Karma GAP)

The result is infrastructure that keeps running when the grid, the ISP, or the fuel supply doesn't — and a physical anchor for community programming: workshops, ReFi/Web3 education, and local builder support.

This repository is the open documentation framework for that model: architecture, a planning BOM, construction sequence, operations, and evidence standards. It helps a community begin a disciplined local design; it does not let anyone safely replicate a hub without site-specific engineering, procurement, permits, and commissioning.

> **Origin:** The TAS model was piloted in Owerri, Nigeria, and is being scaled to university campuses through the **[TAS Round](https://hub.regencoordination.xyz/t/tech-sun-round-by-greenpill-nigeria/393)**, a Localism Fund community grant program . The first full deployment is live at Nnamdi Azikiwe University (NAU/UNIZIK), Awka; a second hub at the University of Nigeria, Nsukka (Enugu) is in progress.

---

## Why this repo exists

Infrastructure gaps like unreliable power and internet are one of the biggest blockers to community-led learning and building, especially in university towns across Nigeria and similar contexts globally. TAS proves a working model — but a working model that lives only in one team's heads and one country's build logs doesn't scale. This repo exists to turn that model into a **documented, licensed, forkable public good**, so that:

- A community group in another state or country can build their own hub without reinventing the design.
- Funders and partners can evaluate the model on its technical merits, not a pitch deck.
- Contributors can improve the design over time — better wiring diagrams, cheaper BOMs, region-specific adaptations — and those improvements flow back to everyone.

---

## Start here

Choose the path that matches the decision you need to make:

- **Planning a new hub:** begin with the [Start Here guide](docs/00-start-here/README.md), then work through the [replication guide](docs/06-replication-guide/README.md).
- **Installing or reviewing infrastructure:** read the [reference-build status](docs/REFERENCE-BUILD-STATUS.md) before the [architecture blueprint](docs/02-architecture-blueprint/README.md). It distinguishes reported field details from a verified, reusable specification.
- **Running a hub:** use the [operational playbook](docs/03-operational-playbook/README.md).
- **Contributing evidence or corrections:** follow [Contributing](CONTRIBUTING.md) and the [documentation standards](docs/DOCUMENTATION-STANDARDS.md).

This repository is guidance, not a construction permit, electrical design, or safety sign-off. A qualified local structural and electrical professional must approve each deployment.

---

## Repository structure

```
tas-documentation/
├── README.md                          # This file
├── LICENSE.md                         # CC BY-SA 4.0 full license text
├── CONTRIBUTING.md                    # How to propose edits, additions, corrections
├── CODE_OF_CONDUCT.md                 # Community standards for contributors
├── docs/
│   ├── 00-start-here/                # Audience-specific entry points and safety gates
│   ├── 01-overview/                   # Mission, model, who this is for
│   ├── 02-architecture-blueprint/     # Full technical blueprint (solar, battery,
│   │                                    Starlink, staking node, container, furniture)
│   ├── 03-operational-playbook/       # Running the hub day-to-day: access, staffing,
│   │                                    maintenance, safety, programming
│   ├── 04-integrations/               # Operating capabilities and optional tools
│   ├── 05-funding-and-impact/         # Budget model, funding transparency, impact
│   │                                    tracking methodology
│   ├── 06-replication-guide/          # Step-by-step "build your own hub" guide
│   ├── REFERENCE-BUILD-STATUS.md       # Evidence status for reported reference values
│   └── DOCUMENTATION-STANDARDS.md      # Source, review, and maintenance rules
├── images/
│   ├── 01-site-and-foundation/
│   ├── 02-fabrication-and-cladding/
│   ├── 03-solar-and-electrical/
│   ├── 04-connectivity-and-staking/
│   ├── 05-furniture-and-interior/
│   ├── 06-completed-hub/
│   └── diagrams/                      # Wiring diagrams, floor plans, system schematics
└── .github/
    ├── ISSUE_TEMPLATE/                # Templates for build reports, corrections, questions
    └── workflows/                     # Automated documentation quality check
```

---

## Table of Contents

| Section | What's inside |
| --- | --- |
| [00 · Start Here](docs/00-start-here/README.md) | Role-based paths, decision gates, and the limits of this reference |
| [01 · Overview](docs/01-overview/README.md)                               | The problem, the model, who a TAS Hub is for                                                                                                                            |
| [02 · Architecture & Blueprint](docs/02-architecture-blueprint/README.md) | Technical starting point: site, structure, power, connectivity, optional compute, interior, and planning BOM |
| [03 · Operational Playbook](docs/03-operational-playbook/README.md)       | Daily operations, access control, staffing model, maintenance schedule, safety protocols, incident response, programming calendar                                       |
| [04 · Operating Capabilities & Options](docs/04-integrations/README.md) | Required operating capabilities, reference tools, and the optional staking path |
| [05 · Funding & Impact](docs/05-funding-and-impact/README.md)             | Budget breakdown, funding transparency model, impact reporting methodology                                                                                              |
| [06 · Replication Guide](docs/06-replication-guide/README.md)             | A condensed, step-by-step DIY path for a new team building their first hub                                                                                              |

---

## Reported reference details (TAS Hub, NAU/UNIZIK Awka)

| System                                 | Spec                                                                                    |
| -------------------------------------- | --------------------------------------------------------------------------------------- |
| Structure                              | Container dimensions and structural details require as-built verification                |
| Solar array                            | 7 × 600W panels (4.2kWp) reported                                                       |
| Inverter                               | 6kVA hybrid inverter reported                                                            |
| Battery storage                        | 7.2kWh reported capacity; verify usable capacity and autonomy from as-built records    |
| Connectivity                           | Starlink Gen 3 / V4 standard kit reported                                                |
| Compute / staking                      | Optional: 2 reported mini-PC nodes; verify client and hardware requirements before use |
| Metering                               | Switch Electric smart meter + gateway reported                                            |
| Furniture                              | Custom desks, collaborative tables, ergonomic seating, and storage reported             |
| Documentation and impact tooling        | GreenGoods reported; choose tools and data controls locally                              |
| Capacity                               | 13 reported; verify against the current layout and operating plan                         |

> The table records reported reference details, not a turnkey design. Before using any value, check its evidence status and local applicability in the [reference-build status](docs/REFERENCE-BUILD-STATUS.md), then complete the [sizing worksheet](docs/02-architecture-blueprint/sizing-worksheet.md).

---

## Images

This repo is meant to be a _visual_ build log as much as a written one. All photos and diagrams live under [`/images`](images/), organized by build phase so they map directly onto the construction sequence in the blueprint docs. If you're contributing:

- Drop photos into the matching subfolder (e.g. a foundation-pour photo goes in `images/01-site-and-foundation/`).
- Use descriptive, lowercase, hyphenated filenames, such as `foundation-rebar-placement.jpg`.
- Reference images in docs with a relative path and factual alt text.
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

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Corrections, translations, region-specific adaptations, measured as-built data, and better wiring diagrams are all welcome — open an issue or a pull request.
