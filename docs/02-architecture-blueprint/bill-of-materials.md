# Bill of Materials (BOM)

This is a planning BOM, not a procurement-ready specification. It lists the reported functional categories from the NAU/UNIZIK Awka build, but this repository does not yet contain the approved model numbers, data sheets, installed ratings, invoices, or commissioning record needed to reproduce them safely. Use it to scope a local design, not to place an order.

The [UNIZIK TAS Hub expense ledger](https://docs.google.com/spreadsheets/d/1rVuluGEHjYyfBlQBzQ9BLfrqYZKD2YAMtG3MvSawgmI/edit?usp=drivesdk) records reported Q1 2026 expenditure. It is historical context, not an approved design, a current quote, or a substitute for local procurement review.

## Before procurement

For every item selected for a real deployment, record the manufacturer, model, data-sheet URL, quantity, electrical or structural rating, supplier quote date, warranty, compatibility decision, and approver. Keep invoices, drawings, inspection records, and commissioning results with the project's as-built documentation. See [`REFERENCE-BUILD-STATUS.md`](../REFERENCE-BUILD-STATUS.md) and [`DOCUMENTATION-STANDARDS.md`](../DOCUMENTATION-STANDARDS.md).

## Structure

| Item | Reference spec | Qty | Unit cost (local) | Notes |
|---|---|---|---|---|
| Shipping container | 20ft, used, structurally sound | 1 | _____ | Inspect frame/floor before purchase |
| Structural reinforcement steel (openings, roof mounts) | Angle/box section, per fabricator spec | As needed | _____ | |
| Wall/roof/floor insulation | Closed-cell, climate-appropriate | Per m² | _____ | Confirm thickness against local climate |
| Exterior wood cladding | Weather-treated | Per m² | _____ | |
| Windows | Per fabrication drawing | ___ | _____ | |
| Door(s) | Security-rated exterior door | ___ | _____ | |
| Exterior paint/finish | Weatherproof | Per m² | _____ | |

## Foundation

| Item | Reference spec | Qty | Unit cost (local) | Notes |
|---|---|---|---|---|
| Concrete | Per structural engineer's mix spec | Per m³ | _____ | |
| Rebar | Per structural drawing | Per kg/length | _____ | |
| Formwork materials | | As needed | _____ | |

## Solar & Power

| Item | Reference spec | Qty | Unit cost (local) | Notes |
|---|---|---|---|---|
| Solar panels | 600W monocrystalline reported | 7 reported | _____ | 4.2kWp reported; verify module data and string design |
| Roof mounting rail system | Rated for local wind load | 1 set | _____ | |
| MPPT charge controller | Sized to array (or integrated in inverter) | 1 (or 0 if integrated) | _____ | |
| Hybrid inverter | 6kVA reported | 1 reported | _____ | Verify model, continuous/surge rating, PV input, and protections |
| Battery bank | Lithium, 7.2kWh reported | 1 reported system | _____ | Verify nominal versus usable capacity, BMS, and thermal limits |
| DC cable, connectors, fusing | Sized to array current | As needed | _____ | |
| AC distribution panel + breakers | Per local code | 1 set | _____ | |
| Smart meter + gateway | Switch Electric | 1 | _____ | See [integrations](../04-integrations/switch-smart-metering.md) |
| Earthing/grounding system | Per local electrical code | 1 set | _____ | |

## Connectivity & Compute

| Item | Reference spec | Qty | Unit cost (local) | Notes |
|---|---|---|---|---|
| Satellite internet kit | Reported as Starlink Gen 3 / V4 standard | 1 reported | _____ | Verify service availability, current hardware, mount, and power draw |
| Roof/pole mount | Rated for wind load | 1 | _____ | |
| Network router/switch (segmentation) | Managed, VLAN-capable | 1 | _____ | Recommended addition beyond stock Starlink router |
| Optional compute nodes | 16GB RAM, 2TB NVMe, 6th-gen i5 reported | 2 reported | _____ | Validate client requirements, storage growth, monitoring, and support plan |
| Networking cable, mounts, enclosure, Mitrokit or other internet metering | | As needed | _____ | |

## Interior & Furniture

| Item | Reference spec | Qty | Unit cost (local) | Notes |
|---|---|---|---|---|
| Work desks | Custom-fitted or off-the-shelf | ___ | _____ | Size to your interior clear dimensions |
| Collaborative table(s) | | ___ | _____ | |
| Ergonomic chairs | | ___ | _____ | |
| Storage units | | ___ | _____ | |
| Lighting fixtures (LED) | | ___ | _____ | |
| Fan/AC unit (optional) | Sized against electrical load calc | ___ | _____ | Include in load sizing if added |

## Safety & Miscellaneous

| Item | Reference spec | Qty | Unit cost (local) | Notes |
|---|---|---|---|---|
| Fire extinguisher (Class C) | Rated for electrical fires | ___ | _____ | Position near, not on, power system |
| Security fencing/lock system | | As needed | _____ | Site-dependent |
| Signage | Hub branding, safety notices | As needed | _____ | |
| First aid kit | | 1 | _____ | |

## Labor & Services (not materials, but essential to budget)

| Item | Notes |
|---|---|
| Site survey & structural engineering sign-off | |
| Container fabrication labor (welding, cutting) | |
| Electrical installation labor | Must be a qualified electrician for solar/battery/inverter work |
| Foundation excavation & concrete labor | |
| Delivery/crane for container placement | |
| Ongoing maintenance labor | See [operational playbook](../03-operational-playbook/maintenance-schedule.md) |

---

### How to use this BOM

1. Copy this table into your own build's tracking sheet (spreadsheet recommended for live cost tracking — this Markdown table is the documentation reference, not the live working file).
2. Fill in unit costs from your local suppliers.
3. Attach the selected equipment data sheets, local-code requirements, structural calculations, and installer approval before ordering.
4. Cross-check every quantity against your own [`sizing-worksheet.md`](sizing-worksheet.md) output before ordering — do not order to a reported reference quantity when your approved design differs.
5. Consider contributing a redacted, region-labeled as-built BOM with sources and verification status so future builders have trustworthy planning data.
