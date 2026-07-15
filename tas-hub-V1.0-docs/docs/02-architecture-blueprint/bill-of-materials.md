# Bill of Materials (BOM)

This is the reference BOM for the NAU/UNIZIK Awka TAS Hub build. **Cost figures are intentionally left blank/marked as placeholders** — prices vary too much by region, state, country, supplier, and time to publish a single global figure responsibly. Fill in your local sourcing costs as you quote your own build, and consider contributing your filled-in BOM back as a region-specific reference (see [`CONTRIBUTING.md`](../../CONTRIBUTING.md)).

> Here is A GOODLE SHEET of UNIZIK TAS HUB EXPENSES(https://docs.google.com/spreadsheets/d/1rVuluGEHjYyfBlQBzQ9BLfrqYZKD2YAMtG3MvSawgmI/edit?usp=drivesdk) as at Q1 2026 WHEN it was erected, you will realized itwas estimated down to the lowest pin needed, it may be less or more for you 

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
| Solar panels | 600W monocrystalline | 7 | _____ | 4.2kW total |
| Roof mounting rail system | Rated for local wind load | 1 set | _____ | |
| MPPT charge controller | Sized to array (or integrated in inverter) | 1 (or 0 if integrated) | _____ | |
| Hybrid inverter | 6kVA | 1 | _____ | |
| Battery bank | LiFePO4, 7.2kWh usable | 1 system | _____ | |
| DC cable, connectors, fusing | Sized to array current | As needed | _____ | |
| AC distribution panel + breakers | Per local code | 1 set | _____ | |
| Smart meter + gateway | Switch Electric | 1 | _____ | See [integrations](../04-integrations/switch-smart-metering.md) |
| Earthing/grounding system | Per local electrical code | 1 set | _____ | |

## Connectivity & Compute

| Item | Reference spec | Qty | Unit cost (local) | Notes |
|---|---|---|---|---|
| Starlink kit | Gen 3, V4 standard | 1 | _____ | Includes dish + router and hanger |
| Roof/pole mount | Rated for wind load | 1 | _____ | |
| Network router/switch (segmentation) | Managed, VLAN-capable | 1 | _____ | Recommended addition beyond stock Starlink router |
| Mini-PC nodes | 16GB RAM, 2TB NVMe, i5 6th-gen | 2 | _____ | Customized by Nodebridge Africa in reference build |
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
3. Cross-check every quantity against your own [`sizing-worksheet.md`](sizing-worksheet.md) output before ordering — don't order to the reference quantities if your sizing calculation produced different numbers.
4. Consider contributing a filled-in, region-labeled version of this BOM back to the repo (e.g. `bill-of-materials.nigeria-2026.md`) so future builders in similar contexts have real cost data to plan against.
