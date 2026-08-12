# Reference-Build Status

This page prevents a documented field detail from being mistaken for a reusable construction specification. The repository currently preserves reported information about the NAU/UNIZIK Awka hub, but it does not yet contain a complete signed drawing set, equipment data-sheet bundle, inspection record, or commissioning report.

## Status labels

- **Reported:** recorded in repository prose or a referenced historical ledger, but not sufficiently evidenced here.
- **Verified as-built:** linked to a dated source artefact and the relevant review or commissioning evidence.
- **Local design decision:** selected for another deployment; it must not overwrite the Awka record.

## Current reference record

| Area | Current status | Reported value or claim | Required evidence before verification |
|---|---|---|---|
| Container | Reported | 20ft in the BOM; earlier repository text also mentioned a 40ft variant | Container identification, dimensions, structural drawings, foundation interface, inspection record |
| PV array | Reported | 7 × 600W modules, 4.2kWp | Module and inverter data sheets, string design, roof assessment, shading or irradiance basis, commissioning results |
| Battery | Reported | 7.2kWh; nominal versus usable capacity is unknown | Battery and BMS data sheets, allowable depth of discharge, thermal limits, protection design, commissioned autonomy test |
| Inverter | Reported | 6kVA hybrid inverter | Model, continuous and surge ratings, PV input limits, protection coordination, commissioning results |
| Connectivity | Reported | Starlink Gen 3 / V4 standard | Installed hardware, mount, service plan, power draw, network diagram, account and support ownership |
| Optional compute | Reported | Two mini-PCs with 16GB RAM, 2TB NVMe, sixth-generation i5 | Node roles, client requirements, software versions, support, monitoring, recovery, and custody boundary |
| Costs | Historical record | Q1 2026 expense ledger | Source invoices or redacted cost record, currency and date, scope, supplier assumptions, and approval |

## Promotion to verified as-built

Create a source-controlled project record containing:

1. Approved site, structural, electrical, earthing, protection, and network drawings.
2. Current manufacturer data sheets and selected model numbers.
3. Installation photos that identify the subsystem without exposing private information.
4. Inspection and commissioning results, including a dated load and autonomy test where relevant.
5. Asset owner, operator, maintenance owner, and backup contact roles.
6. A short variance log that explains every material deviation from the reported reference.

Use the **As-Built Record** issue template for new evidence. When the source record is public and safe to share, a maintainer can update this page and the relevant technical document together.
