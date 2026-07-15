# Safety Protocols

## Electrical safety

- Only qualified electricians should perform any work on the solar, battery, inverter, or distribution system — this applies to repairs and modifications, not just original installation.
- Never bypass or disable overcurrent protection (fuses/breakers) to "solve" a nuisance trip — a repeated trip is a signal of a real fault that needs diagnosis, not a signal to remove protection.
- Keep the battery/inverter area clear of stored materials, especially flammable items.
- Post basic electrical safety signage near the distribution panel and battery/inverter installation.

## Fire safety

- Class C (electrical) fire extinguisher present, inspected on the schedule in [`maintenance-schedule.md`](maintenance-schedule.md).
- Clear, unobstructed path to all exits at all times.
- No open flame (candles, unauthorized cooking equipment) inside the hub, given the electrical/battery systems present.

## General facility safety

- First aid kit stocked and accessible, location known to all staff.
- Emergency contact list (nearest hospital/clinic, campus security if applicable, key staff numbers) posted visibly.
- Structural hazards (loose fittings, trip hazards from cabling) addressed immediately, not deferred.

## Staking node / IT security

- Physical access to networking and compute equipment restricted to authorized staff/technical operators — general users should not have physical access to the staking-node enclosure.
- Network segmentation (see [`../02-architecture-blueprint/connectivity-starlink.md`](../02-architecture-blueprint/connectivity-starlink.md)) maintained and periodically re-verified — don't let a "temporary" flat network setup become permanent.
- Validator keys and any custody-sensitive material handled per official Ethereum staking security guidance, never stored insecurely on general-access hub equipment.

## Incident reporting culture

Safety protocols only work if issues get reported. Make it explicitly easy and low-friction for any staff member, volunteer, or user to flag a safety concern — a near-miss reported and logged is far more valuable than an incident discovered only after it causes harm. See [`incident-response.md`](incident-response.md) for the reporting and response process itself.
