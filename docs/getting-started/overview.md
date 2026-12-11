---
type: Overview
title: Crew Overview
description: Context-driven multi-harness Role Skills engine for Google Antigravity, Claude Code, and OpenAI Codex backed by GoF/EIP routing, centralized rulebook hubs, and Claude Opus design delegation.
status: stable
tags: [overview, roles, multi-harness, gof, eip, rulebook]
generated:
  by: crew/0.2.0
  at: "2026-12-11T13:55:00Z"
stale_after: "2027-06-11T00:00:00Z"
---

# Crew Overview

**Crew** is a standalone, zero-dependency multi-harness plugin for **Google Antigravity**, **Claude Code**, and **OpenAI Codex** that dynamically selects, composes, and briefs engineering **Role Skills** from live workspace and prompt context.

## Core Capabilities

- **Dynamic Context Routing:** Inspects prompt intent, touched file globs, repository stack markers (`@ryanhelms/ui`, `@ryanhelms/tokens`, `DESIGN.md`, `tsconfig.json`, `vendor.json`, `docs/`), and rulebook subscriptions to assemble a sequential/parallel `RoleRoutingSlip`.
- **Centralized Rulebook Compilation:** Queries `rulebook-engine@0.1` via Harness SPI (`fail-open` minimal fallback when zero providers exist) and merges repository-local `.rules/` overrides and plugin-native browser-strict TypeScript + GoF/EIP + Atomic Design rules with deterministic precedence.
- **Guarded Claude Opus `designer` Delegation:** Discovers Claude readiness via `harness-discovery@1`, scrubs egress/ingress payloads through `dlp-sanitizer@0.1` (`fail-closed` on external stage error), and invokes `agent-invocation@0.1` (falling back cleanly to `claude -p --model opus` when zero providers exist) so Antigravity, Codex, and non-Opus Claude sessions share uniform access to Mobbin MCP, `frontend-design`, Hallmark v2.0.0, and `@ryanhelms/tokens` + `@ryanhelms/ui`.
- **Session Context Provider (`context-provider@1`):** Exposes token-budgeted, secret-scrubbed workspace and role-routing context via `scripts/spi-provider.mts` (`collect`, `spi.ping`).
- **Automatic Prompt Hooks:** Ships lightweight fail-open hooks for Claude Code (`hooks/hooks.json` `UserPromptSubmit`) and Google Antigravity (root `hooks.json` `PreInvocation`, debounced on `invocationNum === 0`) to inject active routing slips automatically at turn start.
- **Browser-Native Strict TypeScript Core:** `lib/core/*.mts` uses `erasableSyntaxOnly` strict TypeScript with zero `node:*` imports, powering both the Node `>=22.18` MCP/CLI runtime and the interactive Atomic Design workbench on `crew.helms.ai`.

## Related Documentation

- Install Crew across all three harnesses in [Installation](installation.md).
- Study the GoF and EIP routing design in [GoF & EIP Routing Architecture](../architecture/gof-eip-routing.md).
- Explore all seven roles in [Role Catalog](../roles/role-catalog.md) and [Claude Opus Designer Delegation](../roles/designer-opus-delegation.md).
