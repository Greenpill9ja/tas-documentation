# Sizing Worksheet — Adapting the Reference Build to Your Site

The reference build (7 × 600W panels, 6kVA inverter, 7.2kWh battery) is sized for **one specific site, load profile, and climate.** If you're replicating this in a different location, work through this worksheet before ordering hardware rather than copying the reference numbers directly.

## Step 1 — List your actual loads

| Load | Typical draw (confirm against your actual equipment) | Hours/day active | Daily Wh |
|---|---|---|---|
| LED lighting (whole hub) | e.g. 10 × 10W = 100W | 8–10 hrs | ~800–1,000 |
| General outlets (laptops, phones) | e.g. 10 concurrent users × 60W avg | 8–10 hrs | ~4,800–6,000 |
| Starlink | ~50–75W continuous (confirm current-gen spec) | 24 hrs | ~1,200–1,800 |
| Staking-node compute (×2 mini-PCs) | e.g. 2 × 65W (confirm actual TDP under load) | 24 hrs | ~3,120 |
| Fan/AC (if included) | Varies significantly | Varies | Calculate separately |
| Workshop/tool loads (occasional) | Varies | Occasional | Add as a peak-load consideration, not baseline |

> Replace every "e.g." value with your actual equipment's rated draw — check the nameplate/spec sheet, don't estimate from memory. This table is a structure to fill in, not a source of truth.

**Total daily energy need (Wh/day) = sum of the "Daily Wh" column.**

## Step 2 — Convert to required battery capacity

```
Required usable battery capacity (Wh) = Daily energy need (Wh) × Autonomy days
```

- **Autonomy days** = how many consecutive low-sun days the battery alone should cover without solar recharge. 1–1.5 days is a common baseline for a site with generally reliable sun; increase for sites with longer cloudy/rainy seasons.
- For LiFePO4, usable capacity ≈ nameplate capacity × 0.8–0.9 (confirm your specific battery's rated depth of discharge). Divide your required usable capacity by this factor to get the nameplate capacity to purchase.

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

| System | Reference build value | Your calculated value | Notes |
|---|---|---|---|
| Daily energy need | ~9,000–10,000 Wh (approx., derived from reference loads) | _____ | |
| Battery (usable) | 7.2kWh | _____ | |
| Solar array | 4.2kW (7×600W) | _____ | |
| Inverter | 6kVA | _____ | |

~This table is a template — leave blank in this repo. Fill in "Your calculated value" only when replicating a new hub at a different site.~

If your calculated numbers land far outside the reference build's range for a similarly-loaded hub, double check your peak sun hour data and equipment nameplate values before ordering hardware — a large discrepancy usually means an input error rather than a genuinely different design requirement.

## Step 6 — Budget headroom

Whatever your calculation produces, consider adding **10–20% headroom** to both battery and array sizing rather than sizing to the exact calculated minimum. Real-world loads grow over time (more users, more equipment, added programming), and panels/batteries degrade gradually with age — a system sized to the bare minimum on day one is undersized within a year or two.

---

**This worksheet is deliberately a starting framework, not a certified engineering calculation.** For any deployment involving significant budget or serving a public community space, have your final sizing and wiring plan reviewed by a qualified solar/electrical professional familiar with your local climate, code, and equipment availability.
