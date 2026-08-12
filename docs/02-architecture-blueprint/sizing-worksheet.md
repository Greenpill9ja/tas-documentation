# Sizing Worksheet — Adapting the Reference Build to Your Site

The reported reference values in this repository are not a finished electrical design. If you are replicating a hub, complete this worksheet from measured or documented equipment data, then have a qualified local professional approve the final design before ordering hardware. See [`REFERENCE-BUILD-STATUS.md`](../REFERENCE-BUILD-STATUS.md) for the status of the Awka reference data.

## Step 1 — List your actual loads

| Load | Priority | Measured or data-sheet draw | Hours/day active | Daily Wh |
|---|---|---|---|---|
| Lighting | Decide locally | _____ | _____ | _____ |
| General outlets | Decide locally | _____ | _____ | _____ |
| Connectivity | Critical only if the local operating plan requires it | _____ | _____ | _____ |
| Optional compute | Critical only if the local operating plan requires it | _____ | _____ | _____ |
| Thermal comfort | Decide locally | _____ | _____ | _____ |
| Workshop/tool loads | Normally discretionary | _____ | _____ | _____ |

> Record the source and measurement date for every number. Do not estimate from memory. The table is a structure to fill in, not a source of truth.

**Total daily energy need (Wh/day) = sum of the "Daily Wh" column.**

## Step 2 — Convert to required battery capacity

```
Required usable battery capacity (Wh) = Critical-load energy during the no-generation window (Wh)
```

- Define the **no-generation window** from the local solar resource, desired service level, and backup strategy. It may be an overnight window, a longer outage scenario, or a deliberately limited critical-load mode.
- Do not assume a depth-of-discharge value. Obtain the battery manufacturer's limits, the inverter's losses, temperature derating, and required reserve from approved equipment data sheets.
- Record both the full-site daily energy need and the critical-load autonomy calculation. They answer different design questions.

## Step 3 — Convert to required solar array size

```
Required array size (W) = Daily energy need (Wh) ÷ (Peak sun hours × System efficiency factor)
```

- **Peak sun hours** for your specific location (not just "hours of daylight" — look up your location's actual solar irradiance data; this varies significantly by latitude, season, and local climate/cloud cover).
- **System efficiency factor** — account for real-world losses (wiring, inverter conversion, panel soiling, temperature derating, imperfect angle). A commonly used planning factor is ~0.75–0.8 (i.e., divide by 0.75–0.8, or equivalently multiply your raw need by 1.25–1.33) to size the array with realistic margin rather than nameplate-ideal assumptions.

## Step 4 — Determine inverter size

```
Required inverter continuous rating (VA) ≥ Sum of all loads that could run simultaneously
Required inverter surge rating ≥ Highest realistic simultaneous peak, including any motor/fan start-up surge
```

Always check the **surge** rating, not just continuous rating, against your peak load scenario — this is the single most common inverter undersizing mistake.

## Step 5 — Sanity-check against the reference build

| System | Reported Awka value | Your calculated value | Evidence / notes |
|---|---|---|---|
| Full-site daily energy need | Not verified in this repository | _____ | Meter readings or equipment schedule |
| Critical-load energy during no-generation window | Not verified in this repository | _____ | Load schedule and service target |
| Battery capacity | 7.2kWh reported; capacity basis unknown | _____ | Data sheet, BMS limits, commissioning test |
| Solar array | 4.2kWp reported (7×600W) | _____ | Module data sheet, irradiance basis, shading study |
| Inverter | 6kVA reported | _____ | Model data sheet, continuous and surge load calculation |

~This table is a template — leave blank in this repo. Fill in "Your calculated value" only when replicating a new hub at a different site.~

If your calculated numbers differ from a reported reference value, do not assume either is wrong. Check the service level, critical-load definition, sun-hour data, measurement period, equipment data sheets, and local code before choosing a design.

## Step 6 — Budget headroom

Document an explicit design margin appropriate to the equipment, climate, budget, and expected load growth. The margin is a local engineering decision, not a substitute for measured inputs or professional review.

---

**This worksheet is deliberately a starting framework, not a certified engineering calculation.** For any deployment involving significant budget or serving a public community space, have your final sizing and wiring plan reviewed by a qualified solar/electrical professional familiar with your local climate, code, and equipment availability.
