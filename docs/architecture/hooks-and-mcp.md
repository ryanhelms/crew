---
type: Reference
title: Hooks, CLI & MCP Reference
description: Complete reference for Crew CLI subcommands, 6 crew_* MCP tools, Claude Code UserPromptSubmit hook, and Google Antigravity PreInvocation hook.
status: stable
tags: [cli, mcp, hooks, claude-code, antigravity, codex]
generated:
  by: crew/0.2.0
  at: "2026-12-11T13:55:00Z"
stale_after: "2027-06-11T00:00:00Z"
---

# Hooks, CLI & MCP Reference

## MCP Tools (`crew` stdio server)

| Tool | Purpose |
| :--- | :--- |
| `crew_route` | Probes workspace + prompt -> returns immutable `TaskEnvelope`, `RoleRoutingSlip`, and `RoleCompositeNode` plan. |
| `crew_compile_rules` | Compiles effective precedence-merged `CompiledRolePolicy` for a given role and touched paths. |
| `crew_brief` | Generates an executable `RoleBriefing` with compiled directives, deliverables, and verification commands. |
| `crew_delegate_designer` | Delegates via `agent-invocation@0.1` (or guarded `claude -p --model opus` CLI fallback) with `dlp-sanitizer@0.1` scrubbing, `CREW_OPUS_DELEGATE=1`, and `--json-schema` validation into `DesignerOutputEnvelope`. |
| `crew_audit_handoff` | Runs `HandoffAdmissionPipeline` (`dlp-sanitizer@0.1` fail-closed secret scan, strict browser-native TS core purity, design floor, docs parity). |
| `crew_status` | Reports workspace markers, `rulebook-engine@0.1` discovered hubs, role registry, and `harness-discovery@1` + `agent-invocation@0.1` designer readiness. |

## Prompt Hooks (Auto-Injected Routing Slips)

Both hooks invoke `scripts/crew.mts hook <target>`, cap stdin at `64 KiB`, fail open with `{}` on errors or low-signal prompts, and immediately return `{}` when `CREW_OPUS_DELEGATE=1` is set so delegated Opus sessions never loop.

- **Claude Code (`hooks/hooks.json`):** Listens on `UserPromptSubmit` and outputs `{"hookSpecificOutput":{"hookEventName":"UserPromptSubmit","additionalContext":"[crew] Routing slip: ..."}}`.
- **Google Antigravity (root `hooks.json`):** Registers named group `crew-role-router` on `PreInvocation`, strictly gates on `invocationNum === 0` with per-conversation SHA-256 deduplication in `artifactDirectoryPath/scratch/.crew_hook_state.json`, and outputs strict protojson `PreInvocationHookResult` (`{"injectSteps":[{"systemMessage":{"systemMessage":"..."}}],"terminationBehavior":""}`).
- **OpenAI Codex:** Uses `skills/` + `.mcp.json` directly so users avoid local `/hooks` trust friction.

## CLI Entrypoint (`node scripts/crew.mts`)

```bash
node scripts/crew.mts status --repo .
node scripts/crew.mts route "<prompt>" --repo . [--harness claude|antigravity|codex|cli] [--paths a,b] [--roles r1,r2]
node scripts/crew.mts compile <role> --repo . [--paths a,b]
node scripts/crew.mts brief <role> "<prompt>" --repo .
node scripts/crew.mts design "<prompt>" --repo . [--mode helms-console|bespoke-hallmark|redesign|audit] [--permission plan|acceptEdits] [--effort high|xhigh] [--budget 2.00]
node scripts/crew.mts audit <role> --content "<text>" --repo . [--paths a,b]
node scripts/crew.mts spi <register|unregister>
node scripts/crew.mts mcp
```

## Harness SPI Provider (`context-provider@1`)

`scripts/spi-provider.mts` (`lib/runtime/spi-provider.mts`) implements `collect` (token-budgeted, secret-scrubbed workspace and role-routing context) and `spi.ping` for `context-provider@1`, declared in `capabilities.json`.

## Related Documentation

- Read installation steps in [Installation & Quickstart](../getting-started/installation.md).
- Review the Opus guardrails in [Claude Opus Designer Delegation](../roles/designer-opus-delegation.md).
