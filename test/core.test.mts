import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { CrewFacade } from '../lib/core/facade.mts';
import { matchGlob } from '../lib/core/rules-compiler.mts';
import { createEmptyWorkspaceSnapshot, type RuleDocument, type WorkspaceSnapshot } from '../lib/core/types.mts';

const REPO_ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

const HELMS_WS: WorkspaceSnapshot = {
  ...createEmptyWorkspaceSnapshot('crew'),
  hasPackageJson: true,
  hasTsConfig: true,
  hasVendorJson: true,
  hasSiteDir: true,
  hasDocsDir: true,
  hasRulesDir: true,
  hasHelmsUi: true,
  hasHelmsTokens: true,
  hasHelmsDocs: true,
  hasPreCommitHook: true,
  subscribedHubs: ['plugin-site-rulebook-hub'],
  touchedPaths: ['lib/core/router.mts', 'site/src/App.tsx'],
  dependencies: ['@ryanhelms/tokens', '@ryanhelms/ui', '@ryanhelms/docs'],
};

describe('Crew browser-native core (lib/core/*.mts)', () => {
  it('keeps every lib/core/*.mts module 100% free of node:* imports', () => {
    const coreDir = path.join(REPO_ROOT, 'lib', 'core');
    const files = fs.readdirSync(coreDir).filter((f) => f.endsWith('.mts'));
    assert.ok(files.length >= 9, 'expected all core modules');
    for (const file of files) {
      const content = fs.readFileSync(path.join(coreDir, file), 'utf8');
      assert.doesNotMatch(
        content,
        /from\s+['"]node:[^'"]+['"]|require\(['"]node:/,
        `${file} must not import Node built-ins`,
      );
    }
  });

  it('routes a UI + architecture + coding task into a staged parallel/sequential Composite slip', () => {
    const facade = new CrewFacade();
    const env = facade.routeTask(
      'Design a new Atomic Design widget, implement strict TypeScript GoF routing, and update OKF docs',
      HELMS_WS,
      { sourceHarness: 'antigravity' },
    );
    const roles = env.routingSlip.steps.map((s) => s.role);
    assert.ok(roles.includes('architect'));
    assert.ok(roles.includes('designer'));
    assert.ok(roles.includes('planner'));
    assert.ok(roles.includes('coder'));
    assert.ok(roles.includes('docs-steward'));
    assert.equal(env.routingSlip.designMode, 'helms-console');
    assert.equal(env.executionPlan.kind, 'sequence');
    assert.equal(facade.wireTap.entries().length, 1);
  });

  it('suppresses coder when prompt explicitly says plan first / do not execute', () => {
    const facade = new CrewFacade();
    const env = facade.routeTask(
      'Plan first (do not execute): architect a GoF Strategy and EIP Routing Slip engine',
      { ...HELMS_WS, touchedPaths: [] },
    );
    const roles = env.routingSlip.steps.map((s) => s.role);
    assert.ok(roles.includes('architect'));
    assert.ok(roles.includes('planner'));
    assert.ok(!roles.includes('coder'));
  });

  it('resolves Helms System Mode vs Hallmark Bespoke Mode accurately', () => {
    const facade = new CrewFacade();
    const helms = facade.resolveDesignConflict('Design a settings panel', HELMS_WS);
    assert.equal(helms.strategyId, 'helms-system-first');
    assert.equal(helms.mode, 'helms-console');
    assert.ok(helms.explicitWaivers.length > 0);

    const greenfield = createEmptyWorkspaceSnapshot('synth-site');
    const bespoke = facade.resolveDesignConflict('Design a bespoke landing page for an audio synth', greenfield);
    assert.equal(bespoke.strategyId, 'hallmark-bespoke-first');
    assert.equal(bespoke.mode, 'bespoke-hallmark');
    assert.equal(bespoke.explicitWaivers.length, 0);
  });

  it('compiles rules with repo-local > plugin-site-rulebook-hub > plugin-rulebook-hub > crew-core precedence and honors overrides', () => {
    const facade = new CrewFacade();
    const extraRules: readonly RuleDocument[] = [
      {
        id: 'plugin-rulebook-hub:global/core.md',
        relPath: 'global/core.md',
        title: 'Older Hub Core',
        description: 'Lower-precedence hub rule',
        source: 'plugin-rulebook-hub',
        mode: 'always',
        priority: 10,
        paths: [],
        roles: ['planner'],
        packs: ['base'],
        tags: ['core'],
        directives: ['Older directive'],
      },
      {
        id: 'repo-local:local-core-override.md',
        relPath: 'local-core-override.md',
        title: 'Local Core Override',
        description: 'Repo-local override',
        source: 'repo-local',
        mode: 'always',
        priority: 5,
        paths: [],
        roles: ['planner'],
        packs: ['repo-local'],
        tags: ['core'],
        overrides: 'hub/plugin-site-rulebook-hub/global/core.md',
        directives: ['Repo-local winning directive'],
      },
    ];
    const policy = facade.compileRolePolicy('planner', HELMS_WS, { extraRules });
    assert.ok(policy.rules.some((e) => e.rule.id === 'repo-local:local-core-override.md'));
    assert.ok(!policy.rules.some((e) => e.rule.relPath === 'global/core.md'));
    assert.ok(policy.summaryDirectives.includes('Repo-local winning directive'));
  });

  it('matches browser-native glob patterns accurately', () => {
    assert.equal(matchGlob('site/src/**', 'site/src/components/atoms/Button.tsx'), true);
    assert.equal(matchGlob('**/*.css', 'site/src/styles/crew.css'), true);
    assert.equal(matchGlob('docs/**', 'lib/core/types.mts'), false);
  });

  it('catches secret leaks, node:* in lib/core, transition: all, and missing docs parity in HandoffAdmissionPipeline', () => {
    const facade = new CrewFacade();
    const fakeToken = ['ghp', '_', 'A'.repeat(28)].join('');
    const result = facade.auditHandoff({
      role: 'coder',
      content: `import fs from 'node:fs';\n.card { transition: all 0.2s; }\nconst k = "${fakeToken}";`,
      touchedPaths: ['lib/core/router.mts'],
      workspace: HELMS_WS,
    });
    assert.equal(result.ok, false);
    const codes = result.issues.map((i) => i.code);
    assert.ok(codes.includes('HYGIENE_GITHUB_TOKEN'));
    assert.ok(codes.includes('CORE_NODE_IMPORT_FORBIDDEN'));
    assert.ok(codes.includes('FLOOR_TRANSITION_ALL'));
    assert.ok(codes.includes('DOCS_PARITY_MISSING'));
    assert.equal(facade.dlq.entries().length, 1);
  });

  it('captures and undoes immutable handoff mementos', () => {
    const facade = new CrewFacade();
    const first = facade.captureHandoff({
      correlationId: 'corr-1',
      fromRole: 'architect',
      toRole: 'planner',
      summary: 'ADR-001 finalized',
      artifacts: { adr: 'ADR-001' },
    });
    facade.captureHandoff({
      correlationId: 'corr-1',
      fromRole: 'planner',
      toRole: 'coder',
      summary: 'Plan ready',
      artifacts: { phases: 3 },
    });
    assert.equal(facade.handoffs.list('corr-1').length, 2);
    facade.handoffs.undo();
    assert.equal(facade.handoffs.latest('corr-1')?.id, first.id);
  });
});
