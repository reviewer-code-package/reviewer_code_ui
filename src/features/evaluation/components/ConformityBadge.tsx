import { Badge, type BadgeTone } from '../../../shared/components/Badge';
import { conformityLabel, type Conformity } from '../models/Evaluation';

export interface ConformityBadgeProps {
  conformity: Conformity;
}

const TONES: Record<Conformity, BadgeTone> = {
  CONFORM: 'success',
  MINOR_DEVIATION: 'warning',
  MAJOR_DEVIATION: 'danger',
};

export function ConformityBadge({ conformity }: ConformityBadgeProps) {
  return <Badge tone={TONES[conformity]}>{conformityLabel(conformity)}</Badge>;
}
