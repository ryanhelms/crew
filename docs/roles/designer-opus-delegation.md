---
type: Specification
title: Claude Opus Designer Delegation
description: Guarded Claude Opus subprocess contract powering crew-designer across Antigravity, Claude Code, and OpenAI Codex with Mobbin MCP, frontend-design, Hallmark, and @ryanhelms/ui.
status: stable
tags: [designer, opus, mobbin, hallmark, frontend-design, helms-ui, guardrails]
generated:
  by: crew/0.2.0
  at: "2026-12-11T13:55:00Z"
stale_after: "2027-06-11T00:00:00Z"
---

# Claude Opus Designer Delegation

`crew-designer` **always delegates** visual, layout, and design-system work to Claude Code Opus via `lib/runtime/opus-bridge.mts` (`crew_delegate_designer`). Environment detection consumes `harness-discovery@1`, execution consumes `agent-invocation@0.1` (with clean `claude -p --model opus` CLI fallback when zero providers exist), and egress/ingress payloads pass through `dlp-sanitizer@0.1` (`fail-closed` on external stage error). This guarantees uniform frontier visual reasoning and access to Claude-configured `mobbin` MCP (`https://api.mobbin.com/mcp`), `frontend-design`, and `hallmark` regardless of whether the caller runs in Antigravity, Codex, or Claude Code.

## Exact Subprocess Guardrails

- **Fail-Closed Opus Model:** Passes `-p --model opus` without silent model downgrade.
- **No `--bare` Flag:** Preserves user OAuth login, `~/.claude.json` (`mobbin` MCP), and installed plugins (`frontend-design`, `hallmark`).
- **Structured JSON Output:** Passes `--output-format json --json-schema <DESIGNER_OUTPUT_JSON_SCHEMA>` and parses/validates `DesignerOutputEnvelope` before handing back.
- **Spec-Only Default:** Defaults to `--permission-mode plan`, `--effort high`, `--max-budget-usd 2.00`, `--no-session-persistence`, and passes the prompt over `stdin` (never argv). Opt-in `permission_mode: "acceptEdits"` enables direct UI edits + `sloplint.mjs --render`.
- **Recursion & Secret Protection:** Sets `CREW_OPUS_DELEGATE=1` in child env (blocking recursive delegation and disabling Crew prompt hooks inside the child session) and scrubs secrets/personal paths on both ingress and egress.

## Design Conflict Strategy (Helms System vs. Hallmark v2.0.0)

`resolveDesignConflictStrategy` (`lib/core/designer-contract.mts`) selects between two explicit strategies:

1. **`helms-system-first` (`mode: "helms-console"`):** Activated when `@ryanhelms/tokens`, `@ryanhelms/ui`, `@ryanhelms/docs`, `site/`, or `DESIGN.md` exists. Reuses `@ryanhelms/ui` Atomic primitives and dark-first `var(--*)` tokens while retaining Hallmark's accessibility/layout Floor (`overflow-x: clip`, `:focus-visible`, `prefers-reduced-motion`, `1240px` max container, zero `transition: all`, zero invented metrics) and explicitly waiving conflicting Hallmark rules (such as `atoms/Eyebrow`).
2. **`hallmark-bespoke-first` (`mode: "bespoke-hallmark" | "redesign" | "audit"`):** Activated on greenfield pages without a locked design system or explicit `/hallmark` requests. Runs the full Hallmark v2.0.0 workflow, `frontend-design` two-pass ideation, Mobbin pattern references, and `sloplint.mjs --render` sweep.

## Related Documentation

- Return to [Crew Role Catalog](role-catalog.md).
- Review MCP tool inputs in [Hooks, CLI & MCP Reference](../architecture/hooks-and-mcp.md).
