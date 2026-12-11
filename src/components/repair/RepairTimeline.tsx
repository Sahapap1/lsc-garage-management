import type { ReactNode } from "react";
import { formatDateTime, formatDuration } from "../../lib/format";
import type { RepairOrder, RepairStep, StepKind, User } from "../../types";
import { Timeline, type TimelineItem } from "../ui";

type Props = {
  order: RepairOrder;
  steps: RepairStep[];
  users: Pick<User, "id" | "name">[];
};

/** The workflow steps of one Repair Order: check-in, inspection, repair, delivery (or cancellation). */
export default function RepairTimeline({ order, steps, users }: Props) {
  const who = (id: string | null) => users.find((u) => u.id === id)?.name ?? "—";
  const step = (kind: StepKind) => steps.find((s) => s.kind === kind);
  const stage = (id: string, title: string, s: RepairStep | undefined, noteLabel: string): TimelineItem =>
    !s
      ? { id, title, state: "upcoming" }
      : {
          id,
          title: s.endedAt ? `${title} completed` : `${title} in progress`,
          state: s.endedAt ? "done" : "current",
          time: s.endedAt ? `${formatDateTime(s.startedAt)} → ${formatDateTime(s.endedAt)}` : `Since ${formatDateTime(s.startedAt)}`,
          description: (
            <>
              <p>Started by {who(s.startedBy)}{s.endedAt && <> · completed by {who(s.endedBy)} in {formatDuration(s.startedAt, s.endedAt)}</>}</p>
              {s.note && <Note>{noteLabel}: {s.note}</Note>}
            </>
          ),
        };

  const checkIn = step("check-in");
  const delivery = step("delivery");
  const cancellation = step("cancellation");
  const items: TimelineItem[] = [
    {
      id: "check-in",
      title: "Vehicle check-in",
      state: "done",
      time: formatDateTime(order.receivedAt),
      description: <>Received by {who(checkIn?.startedBy ?? null)} · {order.problem}</>,
    },
    stage("inspection", "Inspection", step("inspection"), "Result"),
    stage("repair", "Repair", step("repair"), "Work done"),
    cancellation
      ? { id: "cancelled", title: "Cancelled", state: "cancelled", time: formatDateTime(cancellation.startedAt), description: <>By {who(cancellation.startedBy)} · {cancellation.note}</> }
      : {
          id: "delivery",
          title: "Vehicle delivered",
          state: delivery ? "done" : "upcoming",
          time: delivery ? formatDateTime(delivery.startedAt) : undefined,
          description: delivery ? <>Handed over by {who(delivery.startedBy)}</> : undefined,
        },
  ];
  return <Timeline items={items} />;
}

function Note({ children }: { children: ReactNode }) {
  return <p className="mt-1 rounded-lg border border-line bg-surface px-3 py-2 text-ink">{children}</p>;
}
