import { Chip, CodeBlock } from '@ryanhelms/ui';
import type { RoleId } from '../../../../lib/core/types.mts';
import { WORKBENCH_PRESETS, type WorkbenchState } from '../../state/crewWorkbenchFacade';
import { RoutingStepCard } from '../molecules/RoutingStepCard';
import { RulePolicyPanel } from '../molecules/RulePolicyPanel';

export interface CrewWorkbenchProps {
  readonly state: WorkbenchState;
  readonly onSelectPreset: (presetId: string) => void;
  readonly onPromptChange: (prompt: string) => void;
  readonly onSelectRole: (role: RoleId) => void;
}

/** Atomic Design — Organism: Live browser-native Crew Context Router & Hook Inspector. */
export function CrewWorkbench({
  state,
  onSelectPreset,
  onPromptChange,
  onSelectRole,
}: CrewWorkbenchProps) {
  const slip = state.envelope.routingSlip;

  return (
    <div className="crew-workbench">
      <div className="crew-preset-row" role="group" aria-label="Task scenario presets">
        {WORKBENCH_PRESETS.map((preset) => (
          <Chip
            key={preset.id}
            as="button"
            tone={state.presetId === preset.id ? 'brand' : 'neutral'}
            onClick={() => onSelectPreset(preset.id)}
          >
            {preset.label}
          </Chip>
        ))}
      </div>

      <label className="crew-prompt-field" htmlFor="crew-workbench-prompt">
        <span className="crew-prompt-label">Task prompt</span>
        <input
          id="crew-workbench-prompt"
          type="text"
          className="crew-prompt-input"
          value={state.prompt}
          onChange={(e) => onPromptChange(e.target.value)}
        />
      </label>

      <div className="crew-summary-strip">
        <span className="crew-mono">primary: {slip.primaryRole}</span>
        <span className="crew-mono">design mode: {slip.designMode}</span>
        <span className="crew-mono">confidence: {Math.round(slip.confidence * 100)}%</span>
        <span className="crew-mono">signals: {state.envelope.signals.length}</span>
      </div>

      <div className="crew-split">
        <div className="crew-slip-column" aria-label="Active routing slip">
          {slip.steps.map((step) => (
            <RoutingStepCard
              key={step.role}
              step={step}
              selected={state.selectedRole === step.role}
              onSelect={onSelectRole}
            />
          ))}
        </div>
        <RulePolicyPanel policy={state.policy} designConflict={state.designConflict} />
      </div>

      <div className="crew-hook-grid">
        <div className="crew-panel">
          <h3 className="crew-panel__title">Claude Code Hook (`UserPromptSubmit`)</h3>
          <CodeBlock code={JSON.stringify(state.claudeHook, null, 2)} language="json" />
        </div>
        <div className="crew-panel">
          <h3 className="crew-panel__title">Antigravity Hook (`PreInvocation`, turn 0)</h3>
          <CodeBlock code={JSON.stringify(state.antigravityHook, null, 2)} language="json" />
        </div>
      </div>
    </div>
  );
}
