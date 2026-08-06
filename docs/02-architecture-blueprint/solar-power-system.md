# Solar Power System

## 1. Reported reference array

| Component | Spec | Notes |
|---|---|---|
| Panels | 7 × 600W monocrystalline reported | 4.2kWp reported; module model and electrical characteristics are not recorded here |
| Mounting | Roof-mounted rail system reported | Verify the mounting system, roof reinforcement, wind design, and connections for the actual site |
| Charge controller | MPPT (Maximum Power Point Tracking) | Sized to array voltage/current — confirm compatibility with inverter's built-in controller or use standalone, depending on inverter choice |
| Tilt/orientation | Site-specific | Oriented for maximum annual solar exposure at the site's latitude; roof-integrated mounting may constrain tilt angle — factor this into sizing headroom |

## 2. Selecting panel quantity and wattage

The reported Awka array is 7 × 600W, but this repository does not contain the load study, irradiance basis, module data sheet, string design, or structural calculation needed to reproduce it. Select panel quantity and wattage from the approved local design and the [`sizing-worksheet.md`](sizing-worksheet.md).

If your site has different sun-hours, a different roof area, or a different device load, **recalculate rather than copying the panel count directly.**

## 3. Mounting and roof load

- Panels are mounted using a rail system anchored into the roof structural reinforcement added during fabrication (not into the bare container roof skin, which is not designed to carry point loads).
- Mounting hardware must account for **wind uplift**, not just static panel weight — this is a common failure point in tropical/coastal climates with strong seasonal winds or storms. Confirm mounting hardware rating against local wind-load code or a structural engineer's guidance.
- Leave a small air gap between the panel underside and the roof surface where possible — this improves panel cooling and therefore efficiency (panel output drops as panel temperature rises).

**📷 Image checkpoint:** `images/03-solar-and-electrical/` — panel mounting rail installation, panels mounted on roof, wiring runs from array to charge controller.

## 4. DC wiring from array to charge controller

- Use appropriately rated DC cable (sized to the array's maximum current, with voltage-drop calculated for the actual cable run length from roof to charge controller).
- All DC connections should use weatherproof connectors (commonly MC4-type or equivalent) rated for outdoor exposure.
- Include appropriately rated DC fusing/circuit protection between the array and charge controller, and between the charge controller and battery bank — **do not omit overcurrent protection to save cost.** A DC fault in an unprotected system is a fire risk.

## 5. Charge controller

The charge controller regulates the raw DC output from the panel array into a safe, efficient charge profile for the battery bank. An MPPT controller is specified over a simpler PWM controller because MPPT significantly improves energy harvest, especially in partly cloudy or variable-light conditions common in tropical climates — the efficiency gain typically justifies the extra upfront cost within the system's operating lifetime.

Some hybrid inverters (see [`battery-and-inverter.md`](battery-and-inverter.md)) include an integrated MPPT charge controller — confirm whether your inverter choice needs a standalone controller or has one built in before budgeting for a separate unit.

## 6. Maintenance considerations

- **Cleaning:** Establish a cleaning cadence from local soiling conditions, manufacturer instructions, access safety, and measured output trends. Record the chosen interval in the [operational playbook](../03-operational-playbook/maintenance-schedule.md).
- **Visual inspection:** Check for cracked panels, loose mounting hardware, and connector corrosion on a regular schedule.
- **Output monitoring:** If your smart meter/gateway (see [`electrical-and-metering.md`](electrical-and-metering.md)) exposes per-string or array-level generation data, use it to catch gradual output degradation before it becomes a full outage.

## 7. Checklist

- [ ] Array sized against actual/estimated load (see sizing worksheet)
- [ ] Mounting rails anchored to reinforced roof structure, rated for local wind load
- [ ] DC wiring correctly sized and fused
- [ ] Weatherproof connectors used on all outdoor DC connections
- [ ] MPPT charge controller installed and configured for the battery chemistry in use
- [ ] Cleaning and inspection cadence added to the maintenance schedule
