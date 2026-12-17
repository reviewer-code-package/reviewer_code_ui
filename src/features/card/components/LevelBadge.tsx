import { Badge, type BadgeTone } from '../../../shared/components/Badge';
import { isStabilized, levelLabel, levelRank, type Level } from '../models/Level';

export interface LevelBadgeProps {
  level: Level;
}

function toneOf(level: Level): BadgeTone {
  if (isStabilized(level)) return 'success';
  return levelRank(level) >= 3 ? 'info' : 'neutral';
}

export function LevelBadge({ level }: LevelBadgeProps) {
  return <Badge tone={toneOf(level)}>{levelLabel(level)}</Badge>;
}
