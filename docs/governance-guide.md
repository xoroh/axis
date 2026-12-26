# Repository guidance v1

The repository maintainers own this adoption. The portable check and common rules originate
in the [public engineering hub](https://github.com/xoroh/xoroh/tree/main/docs/standards).
Local safety, review and release rules continue to apply. This page records the guidance
convention only. It does not claim adoption of every public standard.

## Decide which source to edit

| Question | Authority |
| --- | --- |
| What runs today? | Code, manifests and verified operational evidence for the relevant revision |
| What should change? | Accepted decision with applicability, owner and effective revision |
| What may an agent do? | Task authorization and [local instructions](../AGENTS.md) |
| How do I perform a task? | [Skill index](../.agents/skills/README.md) and the owning runbook |
| What changed and why? | Decision record and review history |

When sources disagree, reproduce the problem and identify the responsible owner. Stop the
affected action if authorization or safety is unclear. Update the source, tests, routes and
examples together. For unrelated issues follow the local findings policy. Keep sensitive
information in the approved private process.

## Documentation lifecycle

Use Draft, Proposed, Accepted, Implemented, Deprecated, Superseded or Archived for durable
decisions and operational guides. Record scope, owner and evidence. Only mark Implemented
after verification. A proposal cannot authorize production changes. Link the replacement
and preserve historical decisions. For substantial decisions record context, alternatives,
choice, compatibility, consequences, rollout, rollback and review date in the local decision
directory. Follow existing ADR numbering. Keep executable facts in manifests.

## Skill maintenance

Use a lowercase kebab-case directory with SKILL.md, YAML name matching the directory and
a quoted description describing the trigger. Keep the entry focused on scope, permissions,
verification and stop conditions. Use references/ for variants. Split tasks when permissions
or rollback differ. Preserve old entry points as explicit redirects until callers migrate.
Keep project-specific constraints in the project. Verify both the intended task and a
nearby task that should take a different route.

Use Python 3.10+ with PyYAML 6. Run `python3 tools/check-guidance.py --write` after metadata
changes. Review the generated index and run `python3 tools/check-guidance.py`. It checks
metadata, routing, generated content and relative Markdown links in the router, docs index,
this guide, skills and their references. Review raw paths, external links and semantic
conflicts separately. Keep the checker local to support independent builds.

## Local application

[Component contract](COMPONENT_CONTRACT.md) · [Naming and parity](decisions/001-base-ui-naming-and-parity.md). Keep behavior platform-neutral within the boundaries defined here.

## Write decisions and generate reference material

Handwrite strategy, rationale, constraints, ownership, compatibility promises, security boundaries
and recovery procedures. Keep setup and verification instructions short and executable. For an
internal implementation change with no observable contract, decision or workflow change, code
and tests can be sufficient. Do not write a second inventory of endpoints, fields, exports,
ports, environment variables, directories or code behavior. Point to the owning source.

When consumers need a reference, derive it from a schema, routes or typed source. If a contract
is authored first, use that contract as the source. Provide a reproducible generator and verify
regeneration in CI. Fail on stale tracked output or publish a versioned artifact only after
review. Keep generated content marked and edit the source. Review public subsets for private
examples, credentials and internal operations. Document any generator coverage gaps separately.
A website is optional. Reuse an existing renderer when readers need one.
