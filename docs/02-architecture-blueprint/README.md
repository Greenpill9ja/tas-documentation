# 02 · Architecture & Blueprint

This section is a structured technical starting point for a TAS Hub. It is organized in build order. It is not a construction-ready design: every deployment needs a local structural review, electrical design, permits, and an approved as-built record.

## Reference build

The values in this section are reported from the NAU/UNIZIK Awka reference build. Their evidence status, known gaps, and promotion criteria are recorded in [`REFERENCE-BUILD-STATUS.md`](../REFERENCE-BUILD-STATUS.md). Do not copy a reported value into a new installation without completing the sizing worksheet, selecting approved equipment, and obtaining local professional sign-off.

## Contents, in build order

1. [`site-selection-and-foundation.md`](site-selection-and-foundation.md) — Choosing a site, surveying, drainage, and the concrete foundation
2. [`container-and-structure.md`](container-and-structure.md) — Container spec, structural fabrication, cladding, insulation
3. [`solar-power-system.md`](solar-power-system.md) — Panel array, mounting, charge control
4. [`battery-and-inverter.md`](battery-and-inverter.md) — Battery bank, inverter, DC/AC system design
5. [`electrical-and-metering.md`](electrical-and-metering.md) — Internal wiring, distribution, smart metering
6. [`connectivity-starlink.md`](connectivity-starlink.md) — Starlink installation and network setup
7. [`ethereum-staking-node.md`](ethereum-staking-node.md) — Optional compute and staking infrastructure
8. [`furniture-and-interior.md`](furniture-and-interior.md) — Interior layout, furniture, ergonomics
9. [`bill-of-materials.md`](bill-of-materials.md) — Full BOM with reference quantities and cost notes
10. [`sizing-worksheet.md`](sizing-worksheet.md) — How to rescale every system above for your own site

## System overview diagram

```
                         ┌─────────────────────────┐
                         │   PV ARRAY (reported)     │
                         │   4.2kWp / 7 × 600W       │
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
        │ 7.2kWh reported │  │  6kVA reported         │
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
All values shown in this diagram are reported unless linked as verified in [`REFERENCE-BUILD-STATUS.md`](../REFERENCE-BUILD-STATUS.md). Contributions are welcome; see [`CONTRIBUTING.md`](../../CONTRIBUTING.md).

## Design principles behind the blueprint

- **Resilience is designed, not assumed.** Define which loads are critical, their measured consumption, the expected solar resource, and the required no-generation window before sizing equipment or making an off-grid claim.
- **Measured before specified.** Every component is selected against documented loads, local climate, code, equipment data sheets, and approved design calculations. A reported field value is never a substitute for those inputs.
- **Serviceable with local parts and skills.** Components are chosen to be sourceable and repairable by local electricians and technicians, not dependent on a single specialist team flying in.
- **Modular and repeatable.** The container form factor is intentional — it's transportable, standardized, and lets a second or third hub be built from largely the same BOM and drawings.
- **Documented as it's built, not after.** Every phase below corresponds to a point in the actual construction sequence where photos and notes should be captured — see the `images/` folder structure in the root README.
