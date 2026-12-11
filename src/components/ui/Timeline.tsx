import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export type TimelineItem = {
  id: string;
  title: ReactNode;
  /** When it happened, e.g. a formatted date range. */
  time?: ReactNode;
  description?: ReactNode;
  /** done: finished · current: in progress now · upcoming: not started · cancelled: stopped. */
  state: "done" | "current" | "upcoming" | "cancelled";
};

const dot = {
  done: "bg-accent text-accent-foreground shadow-glow",
  current: "bg-surface-raised ring-4 ring-accent-ring text-accent-text",
  upcoming: "bg-surface-sunken text-ink-subtle ring-1 ring-line",
  cancelled: "bg-danger-soft text-danger",
} as const;

/** A vertical list of events in order. */
export function Timeline({ items, className }: { items: TimelineItem[]; className?: string }) {
  return (
    <ol className={cn("relative", className)}>
      {items.map((item, i) => (
        <li key={item.id} className="relative flex gap-4 pb-7 last:pb-0">
          {i < items.length - 1 && (
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-9 bottom-1 left-[17px] w-0.5 rounded-full",
                item.state === "done" ? "bg-accent/50" : "bg-line-strong",
              )}
            />
          )}
          <span
            aria-hidden="true"
            className={cn("relative z-10 grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold", dot[item.state])}
          >
            {item.state === "done" ? <Check className="size-4" /> : item.state === "current" ? <span className="size-2.5 animate-pulse rounded-full bg-accent" /> : i + 1}
          </span>
          <div className="min-w-0 flex-1 pt-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <p className={cn("font-medium", item.state === "upcoming" ? "text-ink-muted" : "text-ink")}>
                {item.title}
                <span className="sr-only"> ({item.state})</span>
              </p>
              {item.time != null && <p className="text-xs text-ink-muted">{item.time}</p>}
            </div>
            {item.description != null && <div className="mt-1 text-sm text-ink-muted">{item.description}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}
