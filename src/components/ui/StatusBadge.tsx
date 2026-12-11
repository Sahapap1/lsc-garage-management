import type { RepairOrderStatus } from "../../types";
import { Badge, type BadgeProps, type BadgeTone } from "./Badge";

/** Status colours. Blue (accent) and yellow (highlight) are brand colours, so no status uses them. */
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

/** Shows a Repair Order Status with its standard colour and a dot. */
export function StatusBadge({ status, ...props }: StatusBadgeProps) {
  return (
    <Badge {...props} tone={STATUS_TONES[status]} dot>
      {status}
    </Badge>
  );
}
