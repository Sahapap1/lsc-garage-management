import { CLOSED_STATUSES, type RepairOrder, type RepairStep } from "../types";

export type NextStepKey = "start-inspection" | "finish-inspection" | "start-repair" | "complete-repair" | "deliver";

export type NextStep = {
  key: NextStepKey;
  label: string;
  description: string;
  timeLabel: string;
  noteLabel?: string;
  noteRequired?: boolean;
};

const STEPS: Record<NextStepKey, NextStep> = {
  "start-inspection": {
    key: "start-inspection",
    label: "Start inspection",
    description: "A mechanic starts looking at the vehicle.",
    timeLabel: "Started at",
  },
  "finish-inspection": {
    key: "finish-inspection",
    label: "Finish inspection",
    description: "Record what the inspection found.",
    timeLabel: "Finished at",
    noteLabel: "Inspection result",
    noteRequired: true,
  },
  "start-repair": {
    key: "start-repair",
    label: "Start repair",
    description: "Work on the vehicle begins.",
    timeLabel: "Started at",
  },
  "complete-repair": {
    key: "complete-repair",
    label: "Complete repair",
    description: "Record the work that was done. The vehicle is then ready for pickup.",
    timeLabel: "Finished at",
    noteLabel: "Work done",
    noteRequired: true,
  },
  deliver: {
    key: "deliver",
    label: "Deliver vehicle",
    description: "The customer collects the vehicle. This closes the repair order.",
    timeLabel: "Delivered at",
    noteLabel: "Delivery note (optional)",
    noteRequired: false,
  },
};

export const isClosed = (order: RepairOrder) => CLOSED_STATUSES.includes(order.status);

export const isOpen = (order: RepairOrder) => !isClosed(order);

export function nextStep(order: RepairOrder, steps: RepairStep[]): NextStep | null {
  const find = (kind: RepairStep["kind"]) => steps.find((s) => s.kind === kind);
  switch (order.status) {
    case "Received":
      return STEPS["start-inspection"];
    case "Inspecting":
      return find("inspection")?.endedAt ? STEPS["start-repair"] : STEPS["finish-inspection"];
    case "Repairing":
      return STEPS["complete-repair"];
    case "Completed":
      return STEPS.deliver;
    default:
      return null;
  }
}

export function lastRecordedTime(order: RepairOrder, steps: RepairStep[]): string {
  return [order.receivedAt, ...steps.flatMap((s) => [s.startedAt, s.endedAt])]
    .filter((t): t is string => t !== null)
    .reduce((latest, t) => (new Date(t) > new Date(latest) ? t : latest));
}
