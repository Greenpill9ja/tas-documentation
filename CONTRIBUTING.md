# Contributing to the TAS Hub Documentation

This repo is a living blueprint. It gets better the more builders use it, correct it, and adapt it to their own site conditions. Contributions are welcome from anyone — you don't need to be affiliated with Tech & Sun or Greenpill Nigeria.

## Ways to contribute

- **Corrections** — Spec error, outdated part number, broken link, math mistake in a sizing calculation. Open an issue or a PR directly.
- **Build reports** — If you replicate a TAS Hub (fully or partially), open an issue using the *Build Report* template. Include photos, deviations from the reference build, and what you'd change. These are gold for improving the docs.
- **Region-specific adaptations** — Sizing worksheets, part sourcing, or climate notes for a region outside Nigeria. Add these as a new subsection rather than overwriting the reported Awka reference record.
- **As-built evidence** — Approved drawings, data sheets, measured load data, commissioning results, and redacted procurement records that can promote a reported detail to a verified reference.
- **Diagrams** — Cleaner wiring diagrams, floor plans, or system schematics (SVG or high-res PNG preferred) are especially valuable. Drop them in `images/diagrams/`.
- **Translations** — Translated versions of any doc are welcome. Create a parallel file, e.g. `docs/02-architecture-blueprint/README.fr.md`.
- **Photos** — See the "Images" section of the root [README](README.md) for naming and folder conventions.

## Before you open a PR

1. Check open issues/PRs to avoid duplicate work.
2. Keep one change-set per PR (one section, one fix, one photo batch) — easier to review.
3. If you're changing a number (panel wattage, battery capacity, budget figure), cite its source, date, and whether it is reported, verified as-built, or a local design decision.
4. Update [`docs/REFERENCE-BUILD-STATUS.md`](docs/REFERENCE-BUILD-STATUS.md) when the confidence of a material reference claim changes.
5. Match the existing tone: professional, technical, plain language, and no marketing fluff.
6. Compress images before committing and use lowercase, hyphenated filenames (see README).
7. Run `node scripts/check-docs.mjs` before opening a pull request.

## Content standards

- **Be specific.** State the required evidence, model, rating, or calculation rather than relying on a broad label. Do not invent a precise value when the source record is incomplete.
- **Show your math and assumptions** on sizing decisions (solar array size, battery capacity, load calculations) so others can adapt and independently review the result.
- **Flag assumptions.** If a spec is a placeholder or region-specific default rather than a hard requirement, say so explicitly.
- **No unattributed claims.** If a section reflects one hub's specific build (for example, NAU/UNIZIK Awka) rather than a general principle, say so and use the appropriate status label.
- **Protect people and systems.** Do not publish private contact details, credentials, validator material, unsafe wiring instructions, or identifiable photos without consent.

## License of contributions

By contributing, you agree that your contribution is licensed under the same [CC BY-SA 4.0](LICENSE.md) license as the rest of the repository.

## Questions

Open a *Question* issue, or reach out via [techandsun.com](https://techandsun.com) or [@techandsunhub](https://x.com/techandsunhub).
