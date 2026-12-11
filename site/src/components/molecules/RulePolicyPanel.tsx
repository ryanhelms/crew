import { Badge } from '@ryanhelms/ui';
import type { CompiledRolePolicy, DesignConflictResolution } from '../../../../lib/core/types.mts';

export interface RulePolicyPanelProps {
  readonly policy: CompiledRolePolicy;
  readonly designConflict: DesignConflictResolution;
}

/** Atomic Design — Molecule: Displays compiled hub/core rule provenance and active directives. */
export function RulePolicyPanel({ policy, designConflict }: RulePolicyPanelProps) {
  return (
    <div className="crew-panel" aria-label={`Compiled policy for ${policy.role}`}>
      <div className="crew-panel__head">
        <h3 className="crew-panel__title">Compiled Policy · {policy.role}</h3>
        <Badge tone="brand">{policy.rules.length} active rules</Badge>
      </div>
      <p className="crew-muted">
        Sources: <span className="crew-mono">{policy.sourcesUsed.join(' · ')}</span>
      </p>
      {policy.role === 'designer' && (
        <div className="crew-conflict-box">
          <div className="crew-mono">
            Design Strategy: {designConflict.strategyId} ({designConflict.mode})
          </div>
          <p className="crew-muted">
            Locked system: {designConflict.lockedSystem ?? 'none (Hallmark v2.0.0 bespoke flow)'}
          </p>
        </div>
      )}
      <ul className="crew-rule-list">
        {policy.rules.map((entry) => (
          <li key={entry.rule.id} className="crew-rule-item">
            <div className="crew-rule-item__top">
              <strong>{entry.rule.title}</strong>
              <span className="crew-mono crew-muted">{entry.rule.source}</span>
            </div>
            <div className="crew-muted crew-rule-item__reason">{entry.matchedReason}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
