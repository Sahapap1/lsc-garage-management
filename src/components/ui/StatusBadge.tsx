import type { RepairOrderStatus } from "../../types";
import { Badge, type BadgeProps, type BadgeTone } from "./Badge";

export const STATUS_TONES = {
  Received: "violet",
  Inspecting: "cyan",
  Repairing: "orange",
  Completed: "emerald",
  Delivered: "neutral",
  Cancelled: "red",
} as const satisfies Record<RepairOrderStatus, BadgeTone>;

export type StatusBadgeProps = Omit<BadgeProps, "tone" | "dot" | "children"> & {
  status: RepairOrderStatus;
};

export function StatusBadge({ status, ...props }: StatusBadgeProps) {
  return (
    <Badge {...props} tone={STATUS_TONES[status]} dot>
      {status}
    </Badge>
  );
}
