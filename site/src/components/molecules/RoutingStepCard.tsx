import { Badge } from '@ryanhelms/ui';
import type { RoutingSlipStep } from '../../../../lib/core/types.mts';
import { RoleBackendBadge } from '../atoms/RoleBackendBadge';

export interface RoutingStepCardProps {
  readonly step: RoutingSlipStep;
  readonly selected: boolean;
  readonly onSelect: (role: RoutingSlipStep['role']) => void;
}

/** Atomic Design — Molecule: Interactive routing-slip stage card. */
export function RoutingStepCard({ step, selected, onSelect }: RoutingStepCardProps) {
  return (
    <button
      type="button"
      className={`crew-step-card${selected ? ' crew-step-card--selected' : ''}`}
      onClick={() => onSelect(step.role)}
      aria-pressed={selected}
    >
      <div className="crew-step-card__head">
        <span className="crew-mono crew-step-card__role">
          S{step.stage} · {step.role}
        </span>
        <RoleBackendBadge backend={step.backend} />
      </div>
      <p className="crew-muted crew-step-card__rationale">{step.rationale}</p>
      <div className="crew-step-card__meta">
        <Badge tone="neutral">{step.parallelGroup ? `parallel:${step.parallelGroup}` : 'sequential'}</Badge>
        <span className="crew-mono crew-muted">{step.requiredOutputs.length} deliverables</span>
      </div>
    </button>
  );
}
