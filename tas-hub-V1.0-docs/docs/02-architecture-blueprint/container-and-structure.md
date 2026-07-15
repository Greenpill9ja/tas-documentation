# Container & Structure

## 1. Base unit

The TAS Hub shell is built from a **repurposed steel shipping container**. Using a shipping container rather than building from scratch gives three advantages that matter for a replicable model:

- **Structural integrity out of the box** — steel shipping containers are engineered to carry heavy stacked loads and survive transport stress, which is far more structural capacity than a single-story building needs.
- **Transportability** — the finished (or semi-finished) unit can be delivered by flatbed/crane, which shortens on-site construction time versus a ground-up build.
- **Cost and sourcing predictability** — used containers are a globally available, price-transparent commodity, unlike custom-built structures.

| Spec | Reference build |
|---|---|
| Container size | 20ft (standard reference) — 40ft variant usable for hubs needing more floor area, at proportionally higher solar/battery sizing (see [`sizing-worksheet.md`](sizing-worksheet.md)) |
| Condition | Used, structurally sound (no significant frame rust/damage) — inspect corner castings and floor structure before purchase |
| Base modifications | Window and door openings cut, structural reinforcement added around all cut openings, mounting points prepared for solar/electrical/interior fit-out |

## 2. Fabrication sequence

1. **On-site fabrication** — where possible, cutting and heavy welding work is done at the location, so to tailor this to reality.
2. **Opening cuts** — window, door, and ventilation openings are cut into the steel shell. Every cut opening removes structural strength from that section of the panel, so:
3. **Frame reinforcement** — steel angle/box-section framing is welded around every cut opening to restore structural rigidity and give a solid mounting surface for windows/doors.
4. **Structural supports for roof-mounted load** — the solar array adds meaningful roof load (7 × 600W panels plus mounting rail hardware). Roof framing must be reinforced to carry this load plus wind/uplift forces, not just the panels' static weight.
5. **Ventilation** — passive or active ventilation openings are cut to manage interior heat buildup, since a steel box in direct sun without ventilation becomes an oven regardless of insulation quality.

**📷 Image checkpoint:** `images/02-fabrication-and-cladding/` — opening cuts, frame reinforcement/welding, roof mounting point preparation.

## 3. Insulation

Steel has almost no inherent insulating value and is a strong thermal conductor — an uninsulated container in direct tropical sun becomes unusable by early afternoon. Insulation is not optional.

| Layer | Purpose |
|---|---|
| Wall insulation | Thermal comfort, reduces cooling load on any fans/AC |
| Roof insulation | Roof takes the most direct solar heat gain — prioritize this layer if budget-constrained |
| Floor insulation | Reduces heat transfer from the ground-facing steel floor and improves acoustic comfort |
| Acoustic layer | Reduces interior noise from rain-on-steel-roof and exterior ambient noise, important for a learning/focus space |

Use a closed-cell insulation material appropriate to your climate and budget (rigid foam board, spray foam, or mineral wool are all viable — pick based on local cost and moisture exposure). Document your specific product choice and thickness in your build log for future reference.

## 4. Interior cladding

Wood cladding is applied over the insulated shell for three reasons:

- **Weather protection** — an additional protective layer over the insulation and steel skin.
- **Thermal performance** — an air gap between cladding and shell further reduces heat transfer versus bare painted steel.
- **Aesthetic integration** — a wood-clad interiro reads as a purpose-built community space rather than an industrial container, which matters for a facility meant to invite students and community members in.

## 5. Exterior finish

The final exterior color/finish is a deliberate branding and identity choice as much as a technical one — the reference build uses a green finish consistent with the Tech & Sun / Greenpill visual identity. If you're replicating this for your own community, this is a good point to establish your own visual identity while keeping the underlying structural spec.

**📷 Image checkpoint:** `images/02-fabrication-and-cladding/` — insulation installation, cladding installation, final exterior paint/finish.

## 6. Structural checklist

- [ ] Container structural inspection complete (no disqualifying rust/frame damage)
- [ ] All cut openings reinforced with welded framing
- [ ] Roof structure reinforced for solar array static + wind-uplift load
- [ ] Ventilation openings installed
- [ ] Wall, roof, and floor insulation installed
- [ ] Interior cladding installed
- [ ] Exterior weatherproofing/paint finish applied
