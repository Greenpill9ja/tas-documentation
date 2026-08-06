# Documentation Standards

These standards keep the repository useful to real builders, operators, contributors, and funders over time.

## Writing for the reader in control

Every page should make clear:

1. **Who decides or acts next.** Name the role, not an abstract team.
2. **What evidence they need.** Link to a data sheet, drawing, measurement, approval, or source record when the claim matters.
3. **What is optional.** Do not present one vendor, revenue model, or reference-site choice as a universal requirement.
4. **What must not be improvised.** Flag professional, safety, regulatory, custody, and privacy boundaries early.
5. **What changes over time.** Date time-sensitive figures and use reported or verified status labels.

## Source and status rules

- Label reference details as **reported**, **verified as-built**, or **local design decision**.
- Do not present a cost, capacity, or performance claim as verified without its source and date.
- Keep historical spending, current quotes, and approved procurement records distinct.
- Preserve uncertainty rather than filling a gap with an estimate disguised as a fact.
- Update the [reference-build status](REFERENCE-BUILD-STATUS.md) whenever a source changes the confidence of a material technical claim.

## Structure and links

- Start reader journeys in `docs/00-start-here/` and retain concise section indexes.
- Prefer lowercase, hyphenated file and image names.
- Use relative links for repository content and descriptive link text for external sources.
- Run `node scripts/check-docs.mjs` before opening a pull request. It checks required structure, internal links, anchors, image naming, and retired repository names.

## Review cadence

Review pages after a build milestone, a material incident, a changed supplier or data sheet, a policy or service change, or at least annually. Record the source and date in the affected as-built or project record. If a page cannot be verified, mark it as reported rather than silently leaving it stale.
