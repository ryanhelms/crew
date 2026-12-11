---
type: Specification
title: Rulebook Hub Compilation
description: How Crew loads, scores, deduplicates, and resolves overrides across target repository .rules/, plugin-site-rulebook-hub, plugin-rulebook-hub, and crew-core engineering rules.
status: stable
tags: [rulebook, hubs, precedence, compilation, overrides]
generated:
  by: crew/0.2.0
  at: "2026-12-11T13:55:00Z"
stale_after: "2027-06-11T00:00:00Z"
---

# Rulebook Hub Compilation

Crew compiles a conflict-free `CompiledRolePolicy` for every role invocation using `PolicyAggregator` (`lib/core/rules-compiler.mts`) fed by `loadWorkspaceAndHubRules` (`lib/runtime/hub-loader.mts`), which consumes `rulebook-engine@0.1` (`status`, `effective-rules`) via Harness SPI (`lib/runtime/spi-port.mts`) without reading private rulebook config files.

## Precedence Hierarchy (Highest Wins)

1. **`repo-local` (weight `400`)** — Target repository `.rules/*.md`, including explicit `overrides: "hub/<hub>/<relPath>"` directives.
2. **`plugin-site-rulebook-hub` (weight `300`)** — Governed hub rules returned by `rulebook-engine@0.1` or materialized `.rules/hub/plugin-site-rulebook-hub/`.
3. **`plugin-rulebook-hub` (weight `200`)** — Baseline plugin and website rules returned by `rulebook-engine@0.1` or materialized `.rules/hub/plugin-rulebook-hub/`.
4. **`crew-core` (weight `100`)** — Plugin-native engineering rules (`strict-typescript-browser.md`, `architecture-gof-eip.md`, `atomic-design-ui.md`, `designer-opus-delegation.md`) plus minimal fail-open baseline (`fail-open-baseline.md`) when zero `rulebook-engine@0.1` providers are installed.

## Glob & Stack Activation

- `mode: always` rules activate unconditionally for matching roles.
- `mode: glob` rules activate when `touchedPaths` match a rule's glob patterns (evaluated by a pure browser-native `matchGlob` matcher) **or** when repository stack markers indicate the stack (`tsconfig.json`, `site/`, `vendor.json`, `docs/`, `@ryanhelms/ui`).
- `mode: on-demand` rules activate when explicitly bound to the requested role.

## Related Documentation

- Review the core engine in [GoF & EIP Routing Architecture](gof-eip-routing.md).
- Inspect the 7 role policies in [Role Catalog](../roles/role-catalog.md).
