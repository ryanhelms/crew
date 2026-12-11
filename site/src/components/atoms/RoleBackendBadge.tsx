import { Badge } from '@ryanhelms/ui';
import type { RoleExecutionBackend } from '../../../../lib/core/types.mts';

export interface RoleBackendBadgeProps {
  readonly backend: RoleExecutionBackend;
}

/** Atomic Design — Atom: Pure presentational backend indicator for a Crew role. */
export function RoleBackendBadge({ backend }: RoleBackendBadgeProps) {
  return (
    <Badge tone={backend === 'claude-opus-delegate' ? 'brand' : 'neutral'}>
      {backend === 'claude-opus-delegate' ? 'Claude Opus Delegate' : 'Native Harness'}
    </Badge>
  );
}
