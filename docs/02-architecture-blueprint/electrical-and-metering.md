# Electrical Distribution & Smart Metering

## 1. Internal distribution

From the inverter's output, power is routed through a distribution panel into separate circuits:

| Circuit | Load | Priority |
|---|---|---|
| Lighting | Interior LED lighting throughout the hub | Standard |
| General outlets | Laptop chargers, phones, general equipment | Standard |
| Connectivity and optional compute | Select from the approved service-level and critical-load plan | Dedicated and protected only when the approved design requires continuity |
| Workshop/tool outlets (if applicable) | Power tools for maintenance or programming | Standard, consider a separate breaker given higher surge draw |

Use LED lighting throughout — it's a small load individually, but lighting runs for many hours daily and its efficiency meaningfully affects the battery sizing margin.

## 2. Smart metering (Switch Electric)

The reference build reportedly integrates a **Switch Electric smart meter and gateway**. Before using any meter, verify its wiring position, ratings, compatibility, data ownership, alert ownership, and installer requirements from the approved design and current manufacturer documentation.

- **Real-time and historical energy consumption data** — what's actually being drawn, by circuit or in aggregate, depending on the metering configuration.
- **Remote visibility** — operators can monitor hub energy status without being physically on-site, which matters for early fault detection (e.g. a sudden consumption spike indicating a fault, or a generation drop indicating a panel/wiring issue).
- **Usage-based cost/revenue tracking** — useful both for internal operational budgeting and for community models where hub usage might eventually be metered/allocated (e.g. shared hub costs across multiple resident teams or startups).

See [`../04-integrations/switch-smart-metering.md`](../04-integrations/switch-smart-metering.md) for setup and integration detail.

## 3. Wiring standards

- All wiring should meet the electrical code applicable in your jurisdiction — this document is not a substitute for that code.
- Use appropriately rated conduit for all exposed wiring runs, both for physical protection and fire safety.
- Label every circuit clearly at the distribution panel — a hub that will be operated day-to-day by staff who are not electricians needs to be legible at a glance during a fault.
- Keep a **wiring diagram** (see [`images/diagrams/`](../../images/diagrams/)) posted near the distribution panel or filed in the hub's operational binder (see [`../03-operational-playbook/`](../03-operational-playbook/README.md)) — this is one of the highest-leverage pieces of documentation for fast troubleshooting.

**📷 Image checkpoint:** `images/03-solar-and-electrical/` — distribution panel, smart meter/gateway installation, circuit labeling.

## 4. Checklist

- [ ] Circuits separated logically (lighting / general / connectivity+compute / workshop)
- [ ] Connectivity & compute circuit protected and prioritized
- [ ] Smart meter and gateway installed and reporting correctly
- [ ] All wiring meets local electrical code
- [ ] Distribution panel clearly labeled
- [ ] Wiring diagram documented and accessible on-site
