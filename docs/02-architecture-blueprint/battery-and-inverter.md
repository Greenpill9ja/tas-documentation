# Battery Storage & Inverter

## 1. Reference spec

| Component | Spec | Notes |
|---|---|---|
| Battery chemistry | Reported as lithium | Select the final chemistry and battery-management system from an approved data sheet |
| Battery capacity | 7.2kWh reported | The repository does not yet establish whether this is nominal or usable capacity; do not use it as a sizing input |
| Inverter | 6kVA reported hybrid inverter | Verify continuous power, surge rating, input limits, and protection requirements from the installed model's data sheet |
| Backup/autonomy target | Site-specific | Define critical loads and the no-generation window with the [`sizing-worksheet.md`](sizing-worksheet.md) before making an uptime claim |

## 2. Why lithium (LiFePO4) over lead-acid

For an unattended, high-cycle-count, off-grid installation like a TAS Hub, lithium — specifically LiFePO4 (Lithium Iron Phosphate) — is specified over traditional lead-acid/AGM batteries for several concrete reasons:

- **Cycle life:** LiFePO4 typically supports several thousand charge/discharge cycles at deep discharge depths, versus a few hundred for lead-acid at similar depth — this matters enormously for a system cycling daily.
- **Usable depth of discharge:** LiFePO4 can be safely discharged to 80–90% of capacity regularly; lead-acid degrades quickly if regularly discharged beyond ~50%, meaning you'd need roughly double the *nameplate* lead-acid capacity to get the same *usable* capacity.
- **Weight and footprint:** Meaningfully lighter and more compact per kWh, which matters inside a space-constrained container.
- **Maintenance:** No watering, minimal off-gassing, and generally lower maintenance burden than flooded lead-acid.
- **Total cost of ownership:** Higher upfront cost than lead-acid, but the cycle-life and usable-capacity advantages typically make LiFePO4 cheaper per kWh delivered over the system's lifetime for a daily-cycling application like this.

If your budget genuinely cannot support lithium upfront, lead-acid/AGM is a workable fallback — but size the *nameplate* capacity roughly 1.8–2× higher than the lithium spec to get equivalent usable storage, and budget for more frequent replacement.

## 3. Reported capacity and autonomy

The existing documentation recorded 7.2kWh as usable capacity while also using an illustrative daily load larger than that value. Those statements cannot support a one-day autonomy claim together. Until the installed battery's nominal capacity, allowable depth of discharge, inverter losses, critical-load schedule, and commissioned test are recorded, treat 7.2kWh only as a **reported field value**.

For a new hub, size storage from the critical-load energy required during the selected no-generation window. Use the worksheet to separate critical loads from discretionary loads, then record the result and its source in the as-built record. See [`REFERENCE-BUILD-STATUS.md`](../REFERENCE-BUILD-STATUS.md) for the evidence required to promote a reported value to a reusable reference.

## 4. Inverter selection

A **hybrid inverter** is specified (rather than a separate inverter + separate charge controller + separate transfer switch) because it integrates:

- DC-to-AC inversion (battery/solar DC power → usable 230V AC for the hub's outlets and equipment)
- Battery charge management (from both solar input and, if present, grid/generator backup input)
- Automatic transfer/switching logic between power sources

This integration reduces point-of-failure count and simplifies both installation and troubleshooting versus a stack of separate components — a meaningful advantage for a facility that won't always have a specialist electrician on hand.

The reported 6kVA figure is not accompanied here by the load study or equipment data sheet needed to justify it. Select inverter continuous and surge ratings from the documented simultaneous-load scenario, motor-start profile, battery limits, PV input design, local voltage, protection coordination, and manufacturer requirements. Confirm both continuous and surge performance before approval.

## 5. System wiring topology

```
Solar Array (DC) ──► MPPT Charge Controller ──► Battery Bank (DC)
                                                        │
                                                        ▼
                                              Hybrid Inverter (DC→AC)
                                                        │
                                                        ▼
                                         Distribution Panel / Smart Meter
                                                        │
                              ┌─────────────────────────┼─────────────────────────┐
                              ▼                         ▼                         ▼
                        Lighting circuit         General outlets           Dedicated circuit:
                                                                            Starlink + staking nodes
```

> Route the Starlink and staking-node compute on a protected, ideally dedicated circuit — these are the two loads that must not experience interruption, since the staking node's uptime is directly tied to hub revenue (see [`../04-integrations/ethereum-staking-integration.md`](../04-integrations/ethereum-staking-integration.md)).

**📷 Image checkpoint:** `images/03-solar-and-electrical/` — battery bank installation, inverter mounting and wiring, distribution panel.

## 6. Safety essentials

- **DC and AC overcurrent protection** at every stage (array→controller, controller→battery, battery→inverter, inverter→distribution panel).
- **Battery enclosure ventilation** appropriate to the chemistry in use (LiFePO4 has low off-gassing risk relative to lead-acid, but ventilation and thermal management are still required per manufacturer spec).
- **Fire safety:** an appropriately rated fire extinguisher (Class C for electrical, check local code) should be present in the hub, positioned near — but not directly on top of — the battery/inverter installation.
- **Grounding/earthing:** the entire system (array frame, inverter chassis, distribution panel) must be properly earthed per local electrical code. This is not optional and is one of the most commonly skipped steps in informal solar installs.
- **Isolation and maintenance:** provide clearly labelled DC and AC isolators, a documented shutdown sequence, and lockout/tagout controls where required by local practice. Do not service live battery or PV conductors.
- **Residual-current protection:** select RCD/RCBO or equivalent protection and surge protection according to the approved local design and equipment instructions.
- **Qualified installation:** battery and inverter wiring should be done or signed off by a qualified electrician familiar with solar/battery systems, not assumed from this document alone.

## 7. Checklist

- [ ] Battery nominal and usable capacity, BMS limits, and commissioning evidence recorded
- [ ] Critical-load autonomy calculated from measured or documented loads
- [ ] Inverter continuous and surge ratings confirmed against actual peak simultaneous load
- [ ] Dedicated protected circuit for Starlink + staking node compute
- [ ] Overcurrent protection at every stage of the DC and AC system
- [ ] System properly earthed per local code
- [ ] Isolation, shutdown procedure, and required residual-current/surge protection installed and labelled
- [ ] Fire extinguisher installed near (not on top of) the power system
- [ ] Installation reviewed/signed off by a qualified electrician
