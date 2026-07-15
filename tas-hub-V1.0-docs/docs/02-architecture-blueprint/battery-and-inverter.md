# Battery Storage & Inverter

## 1. Reference spec

| Component | Spec | Notes |
|---|---|---|
| Battery chemistry | Lithium (LiFePO4 recommended) | 7.2kWh usable capacity |
| Inverter | 6kVA hybrid inverter | Combines DC-to-AC inversion, battery charge management, and (commonly) an integrated MPPT solar charge controller |
| Backup/autonomy target | 24/7 uninterrupted supply through overnight hours and cloudy days | Sized against the load profile in [`sizing-worksheet.md`](sizing-worksheet.md) |

## 2. Why lithium (LiFePO4) over lead-acid

For an unattended, high-cycle-count, off-grid installation like a TAS Hub, lithium — specifically LiFePO4 (Lithium Iron Phosphate) — is specified over traditional lead-acid/AGM batteries for several concrete reasons:

- **Cycle life:** LiFePO4 typically supports several thousand charge/discharge cycles at deep discharge depths, versus a few hundred for lead-acid at similar depth — this matters enormously for a system cycling daily.
- **Usable depth of discharge:** LiFePO4 can be safely discharged to 80–90% of capacity regularly; lead-acid degrades quickly if regularly discharged beyond ~50%, meaning you'd need roughly double the *nameplate* lead-acid capacity to get the same *usable* capacity.
- **Weight and footprint:** Meaningfully lighter and more compact per kWh, which matters inside a space-constrained container.
- **Maintenance:** No watering, minimal off-gassing, and generally lower maintenance burden than flooded lead-acid.
- **Total cost of ownership:** Higher upfront cost than lead-acid, but the cycle-life and usable-capacity advantages typically make LiFePO4 cheaper per kWh delivered over the system's lifetime for a daily-cycling application like this.

If your budget genuinely cannot support lithium upfront, lead-acid/AGM is a workable fallback — but size the *nameplate* capacity roughly 1.8–2× higher than the lithium spec to get equivalent usable storage, and budget for more frequent replacement.

## 3. Why 7.2kWh

This is sized to carry the hub's evening/overnight load (lighting, staking-node compute — which runs continuously, not just during hub hours — Starlink, and device charging) through a full night without solar input, plus a buffer for one or two consecutive low-sun days. See the load calculation in [`sizing-worksheet.md`](sizing-worksheet.md) before copying this number directly to a different site or load profile.

## 4. Inverter selection: why "hybrid," why 6kVA

A **hybrid inverter** is specified (rather than a separate inverter + separate charge controller + separate transfer switch) because it integrates:

- DC-to-AC inversion (battery/solar DC power → usable 230V AC for the hub's outlets and equipment)
- Battery charge management (from both solar input and, if present, grid/generator backup input)
- Automatic transfer/switching logic between power sources

This integration reduces point-of-failure count and simplifies both installation and troubleshooting versus a stack of separate components — a meaningful advantage for a facility that won't always have a specialist electrician on hand.

**6kVA** is sized against peak simultaneous load (not average load) — the moment when lighting, both staking-node mini-PCs, Starlink, and several users' laptop chargers/power tools are all drawing at once, with headroom for motor-starting loads (e.g. any inductive loads like fans) which draw a brief surge well above their running wattage. Undersizing the inverter's peak (surge) rating is a common failure point — confirm your actual peak load against the inverter's **surge**, not just continuous, rating.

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
- **Qualified installation:** battery and inverter wiring should be done or signed off by a qualified electrician familiar with solar/battery systems, not assumed from this document alone.

## 7. Checklist

- [ ] Battery bank sized against actual overnight + buffer load
- [ ] Inverter surge rating confirmed against actual peak simultaneous load
- [ ] Dedicated protected circuit for Starlink + staking node compute
- [ ] Overcurrent protection at every stage of the DC and AC system
- [ ] System properly earthed per local code
- [ ] Fire extinguisher installed near (not on top of) the power system
- [ ] Installation reviewed/signed off by a qualified electrician
