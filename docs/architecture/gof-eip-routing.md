---
type: Architecture
title: GoF & EIP Routing Architecture
description: Browser-native strict TypeScript core (lib/core/*.mts) implementing Gang of Four and Enterprise Integration Patterns for deterministic context-driven role routing.
status: stable
tags: [architecture, gof, eip, typescript, browser-native]
generated:
  by: crew/0.2.0
  at: "2026-12-11T13:55:00Z"
stale_after: "2027-06-11T00:00:00Z"
---

# GoF & EIP Routing Architecture

Crew strictly separates pure browser-native domain logic (`lib/core/*.mts`) from Node `>=22.18` I/O adapters (`lib/runtime/*.mts`). Every module in `lib/core/` compiles under `erasableSyntaxOnly`, `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, and `verbatimModuleSyntax` with **zero `node:*` imports**, allowing the exact same routing engine to run inside the CLI/MCP runtime and inside the browser-based Atomic Design workbench on `crew.helms.ai`.

## Pattern Mapping

| Pattern | Module | Responsibility |
| :--- | :--- | :--- |
| **GoF Facade** | `lib/core/facade.mts` (`CrewFacade`) | Single cohesive API for CLI, MCP, prompt hooks, and browser workbench. |
| **GoF Strategy & Fixed Registry** | `lib/core/router.mts`, `lib/core/signals.mts` | Immutable `ROLE_REGISTRY` and `SIGNAL_EXTRACTOR_REGISTRY` with zero dynamic code loading. |
| **GoF Chain of Responsibility** | `lib/core/pipeline.mts` | `ContextSignalPipeline`, `DlpSanitizerPipeline` (`dlp-sanitizer@0.1`), and `HandoffAdmissionPipeline` for hygiene, strict TS, floor, and docs parity gates. |
| **GoF Composite** | `lib/core/router.mts` (`buildRoleExecutionPlan`) | Uniformly nests sequential stages (`architect -> planner -> coder`) and parallel groups (`architect || designer`, `reviewer || security-auditor || docs-steward`). |
| **GoF Memento** | `lib/core/memento.mts` (`HandoffCaretaker`) | Captures immutable `HandoffMemento` checkpoints across role hops with undo support. |
| **GoF Observer / EIP Wire Tap** | `lib/core/event-bus.mts` (`CrewEventBus`, `AuditWireTap`) | Emits typed domain events into a bounded ring buffer without mutating routing flows. |
| **EIP Envelope & Content-Based Router** | `lib/core/router.mts` (`ContextRoleRouter`) | Wraps prompts and `WorkspaceSnapshot` in an immutable `TaskEnvelope` and computes a scored `RoleRoutingSlip`. |
| **EIP Recipient List & Aggregator** | `lib/core/rules-compiler.mts` (`PolicyAggregator`) | Fans out active roles to hub packs and local `.rules/`, deduplicating by precedence and override metadata. |
| **EIP Message Translator & DLQ** | `lib/core/designer-contract.mts`, `lib/runtime/hub-loader.mts`, `lib/core/pipeline.mts` | Translates `DesignerBriefEnvelope` and `rulebook-engine@0.1` summaries and routes failures to `DelegationDeadLetterChannel`. |

## Related Documentation

- See precedence rules in [Rulebook Hub Compilation](rulebook-compilation.md).
- Inspect runtime hooks and MCP schemas in [Hooks, CLI & MCP Reference](hooks-and-mcp.md).
- Read individual role responsibilities in [Role Catalog](../roles/role-catalog.md).
