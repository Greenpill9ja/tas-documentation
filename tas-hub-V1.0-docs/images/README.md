# Images

This folder holds all photos and diagrams for the TAS Hub documentation, organized by build phase so they map directly onto [`docs/02-architecture-blueprint/`](../docs/02-architecture-blueprint/README.md).

## Folder guide

| Folder | Corresponds to |
|---|---|
| `01-site-and-foundation/` | [`site-selection-and-foundation.md`](../docs/02-architecture-blueprint/site-selection-and-foundation.md) — survey, excavation, rebar, concrete pour |
| `02-fabrication-and-cladding/` | [`container-and-structure.md`](../docs/02-architecture-blueprint/container-and-structure.md) — opening cuts, welding, insulation, cladding, paint |
| `03-solar-and-electrical/` | [`solar-power-system.md`](../docs/02-architecture-blueprint/solar-power-system.md), [`battery-and-inverter.md`](../docs/02-architecture-blueprint/battery-and-inverter.md), [`electrical-and-metering.md`](../docs/02-architecture-blueprint/electrical-and-metering.md) — panel mounting, battery/inverter install, distribution panel, smart meter |
| `04-connectivity-and-staking/` | [`connectivity-starlink.md`](../docs/02-architecture-blueprint/connectivity-starlink.md), [`ethereum-staking-node.md`](../docs/02-architecture-blueprint/ethereum-staking-node.md) — dish mounting, network cabinet, mini-PC nodes |
| `05-furniture-and-interior/` | [`furniture-and-interior.md`](../docs/02-architecture-blueprint/furniture-and-interior.md) — desks, seating, final interior layout |
| `06-completed-hub/` | Final exterior/interior shots of the operational hub, launch/opening photos |
| `diagrams/` | Wiring diagrams, floor plans, system schematics (SVG/high-res PNG preferred) — not photos |

## Adding images

1. Drop your file into the matching folder above.
2. Use descriptive, numbered filenames: `03-foundation-rebar-placement.jpg`, not `IMG_2189.jpg` or `Screenshot_20260222.png`.
3. Compress before committing — aim for under ~2MB per image. Git repos are not built for storing raw, unoptimized photo dumps, and large binary history bloats every future clone of this repo.
4. Reference the image in the relevant doc using a relative path, e.g. from `docs/02-architecture-blueprint/site-selection-and-foundation.md`:
   ```markdown
   ![Foundation rebar placement](../../images/01-site-and-foundation/03-foundation-rebar-placement.jpg)
   ```
5. Add a short, factual caption/alt text — describe what's shown, not a marketing tagline.

## Large archives / video

For full-resolution photo archives or video walkthroughs too large for a git repo, host them externally (e.g. a shared drive or album) and link to that album from the relevant doc, rather than committing large files here.

## License note

Images contributed to this repo are licensed under the same [CC BY-SA 4.0](../LICENSE.md) terms as the written documentation, unless otherwise noted. If you're uploading photos that include identifiable people, make sure you have their consent for public, openly-licensed use before committing.
