import type { SessionProgress } from '../models/ReviewSession';

export interface SessionProgressBarProps {
  progress: SessionProgress;
}

export function SessionProgressBar({ progress }: SessionProgressBarProps) {
  const percent = progress.total === 0 ? 100 : Math.round((progress.reviewed / progress.total) * 100);
  return (
    <div className="progress" aria-label={`${progress.reviewed} fiches revues sur ${progress.total}`}>
      <div className="progress__bar" style={{ width: `${percent}%` }} />
      <span className="progress__label">
        {progress.reviewed} / {progress.total} fiches revues
      </span>
    </div>
  );
}
