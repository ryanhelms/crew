# Changelog

## 0.1.0 (2026-12-11)

- Initial release of `crew` multi-harness Role Skills plugin for Google Antigravity, Claude Code, and OpenAI Codex.
- Browser-native strict TypeScript (`erasableSyntaxOnly`) core (`lib/core/*.mts`) implementing GoF Facade, Strategy, Fixed Factory Registry, Chain of Responsibility, Composite, Memento, and Observer alongside EIP Envelope Wrapper, Content-Based Router, Routing Slip, Recipient List, Aggregator, Message Translator, Wire Tap, and Dead Letter Channel.
- 8 multi-harness skills (`crew-route`, `crew-planner`, `crew-coder`, `crew-architect`, `crew-designer`, `crew-reviewer`, `crew-security-auditor`, `crew-docs-steward`) and 6 zero-dependency stdio MCP tools (`crew_route`, `crew_compile_rules`, `crew_brief`, `crew_delegate_designer`, `crew_audit_handoff`, `crew_status`).
- Fail-open prompt hooks for Claude Code (`hooks/hooks.json` `UserPromptSubmit`) and Google Antigravity (root `hooks.json` `PreInvocation`, gated on `invocationNum === 0` with per-conversation dedupe).
- Guarded Claude Opus `designer` subprocess bridge (`lib/runtime/opus-bridge.mts`) with fail-closed `--model opus`, `--json-schema`, `--permission-mode plan` default, `CREW_OPUS_DELEGATE=1` recursion sentinel, secret scrubbing, and Helms System vs. Hallmark v2.0.0 conflict resolution.
- Canonical OKF 0.2 documentation bundle (`docs/`) and Cloudflare static site (`site/`) with an interactive Atomic Design Role Routing Workbench.
