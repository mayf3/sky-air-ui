import * as React from "react";
export type StatusIntent = "success" | "info" | "warning" | "danger" | "neutral";
export interface StatusBadgeProps { intent?: StatusIntent; children: React.ReactNode; className?: string; }
export function StatusBadge({ intent = "neutral", children, className }: StatusBadgeProps) {
  return <span className={["mf-status-badge", `mf-status-badge--${intent}`, className].filter(Boolean).join(" ")}><span className="mf-status-badge__dot" aria-hidden="true" />{children}</span>;
}
