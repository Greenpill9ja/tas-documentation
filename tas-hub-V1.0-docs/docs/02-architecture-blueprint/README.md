# 02 · Architecture & Blueprint

This section is the full technical build spec for a TAS Hub. It's organized in build order — read it top to bottom the first time, then use it as reference documentation afterward.

## Reference build

All specs in this section describe the **canonical reference build**: the TAS Hub at Nnamdi Azikiwe University (NAU/UNIZIK), Awka, Anambra State, Nigeria — the first fully operational deployment. Sizing decisions (solar array, battery bank, inverter) are shown with their underlying math so you can rescale them for your own site's sun-hours, load profile, and budget. See [`sizing-worksheet.md`](sizing-worksheet.md).

## Contents, in build order

1. [`site-selection-and-foundation.md`](site-selection-and-foundation.md) — Choosing a site, surveying, drainage, and the concrete foundation
2. [`container-and-structure.md`](container-and-structure.md) — Container spec, structural fabrication, cladding, insulation
3. [`solar-power-system.md`](solar-power-system.md) — Panel array, mounting, charge control
4. [`battery-and-inverter.md`](battery-and-inverter.md) — Battery bank, inverter, DC/AC system design
5. [`electrical-and-metering.md`](electrical-and-metering.md) — Internal wiring, distribution, smart metering
6. [`connectivity-starlink.md`](connectivity-starlink.md) — Starlink installation and network setup
7. [`ethereum-staking-node.md`](ethereum-staking-node.md) — Compute hardware and staking infrastructure
8. [`furniture-and-interior.md`](furniture-and-interior.md) — Interior layout, furniture, ergonomics
9. [`bill-of-materials.md`](bill-of-materials.md) — Full BOM with reference quantities and cost notes
10. [`sizing-worksheet.md`](sizing-worksheet.md) — How to rescale every system above for your own site

## System overview diagram

```
                         ┌─────────────────────────┐
                         │   SOLAR ARRAY (4.2kW)    │
                         │   7 × 600W panels        │
                         └────────────┬─────────────┘
                                      │ DC
                                      ▼
                         ┌─────────────────────────┐
                         │  CHARGE CONTROLLER (MPPT) │
                         └────────────┬─────────────┘
                                      │ DC
                                      ▼
        ┌────────────────┐  ┌─────────────────────┐
        │ BATTERY BANK    │◄─┤  HYBRID INVERTER      │
        │ 7.2kWh lithium  │  │  6kVA                 │
        └────────────────┘  └───────────┬───────────┘
                                         │ AC (230V)
                                         ▼
                         ┌─────────────────────────┐
                         │  SMART METER / GATEWAY   │
                         │  (Switch Electric)        │
                         └────────────┬─────────────┘
                                      │
                  ┌───────────────────┼───────────────────┐
                  ▼                   ▼                   ▼
          ┌───────────────┐  ┌────────────────┐  ┌────────────────┐
          │ Lighting &     │  │ Starlink dish + │  │ Staking node    │
          │ general outlets│  │ router          │  │ mini-PCs (×2)   │
          └───────────────┘  └────────────────┘  └────────────────┘
```
Contributions welcome. See [`CONTRIBUTING.md`](../../CONTRIBUTING.md).

## Design principles behind the blueprint

- **Off-grid first, grid-optional.** The hub is designed to run entirely without mains power. A grid or generator tie-in can be added as backup, but the system is sized to not need it under normal conditions.
- **Right-sized, not over-built.** Every component is sized against an actual measured/estimated load (see [`sizing-worksheet.md`](sizing-worksheet.md)), not arbitrarily oversized. Oversizing wastes budget that could fund a second hub.
- **Serviceable with local parts and skills.** Components are chosen to be sourceable and repairable by local electricians and technicians, not dependent on a single specialist team flying in.
- **Modular and repeatable.** The container form factor is intentional — it's transportable, standardized, and lets a second or third hub be built from largely the same BOM and drawings.
- **Documented as it's built, not after.** Every phase below corresponds to a point in the actual construction sequence where photos and notes should be captured — see the `images/` folder structure in the root README.
