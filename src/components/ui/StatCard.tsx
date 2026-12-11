import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Card } from "./Card";

export type StatCardProps = Omit<ComponentProps<"div">, "children"> & {
  label: ReactNode;
  value: ReactNode;
  icon?: LucideIcon;
  /** Small text under the value, e.g. "+3 today". */
  hint?: ReactNode;
  /** Highlighted cards use the accent gradient. */
  highlight?: boolean;
};

/** A single headline number for a dashboard. */
export function StatCard({ label, value, icon: Icon, hint, highlight = false, className, ...props }: StatCardProps) {
  return (
    <Card
      {...props}
      className={cn(
        "flex-row items-start justify-between gap-4 p-5",
        highlight && "border-accent bg-accent text-accent-foreground shadow-glow",
        className,
      )}
    >
      <div className="min-w-0">
        <p className={cn("text-sm", highlight ? "text-white/85" : "text-ink-muted")}>{label}</p>
        <p className="mt-1 text-3xl font-bold tracking-tight">{value}</p>
        {hint != null && (
          <p className={cn("mt-1 text-xs", highlight ? "text-white/75" : "text-ink-muted")}>{hint}</p>
        )}
      </div>
      {Icon && (
        <span
          aria-hidden="true"
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-lg",
            highlight ? "bg-highlight text-highlight-foreground" : "bg-accent-soft text-accent-text",
          )}
        >
          <Icon className="size-5" />
        </span>
      )}
    </Card>
  );
}
