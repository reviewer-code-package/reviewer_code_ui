import type { ReactNode } from 'react';

export interface EmptyStateProps {
  children: ReactNode;
}

export function EmptyState({ children }: EmptyStateProps) {
  return <p className="empty-state">{children}</p>;
}
