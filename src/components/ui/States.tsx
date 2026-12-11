import { CircleAlert, Inbox, LoaderCircle, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type StateProps = { className?: string };

/** Spinner with a label, for content that is still loading. */
export function LoadingState({ label = "Loading…", className }: StateProps & { label?: ReactNode }) {
  return (
    <div role="status" className={cn("flex flex-col items-center justify-center gap-3 py-12 text-ink-muted", className)}>
      <LoaderCircle aria-hidden="true" className="size-7 animate-spin text-accent-text" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

/** An error box with an optional action such as "Try again". */
export function ErrorMessage({
  title = "Something went wrong",
  message,
  action,
  className,
}: StateProps & { title?: ReactNode; message?: ReactNode; action?: ReactNode }) {
  return (
    <div role="alert" className={cn("flex gap-3 rounded-lg border border-danger/40 bg-danger-soft p-4 text-sm", className)}>
      <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger" />
      <div className="min-w-0 flex-1">
        <p className="font-medium text-danger">{title}</p>
        {message != null && <p className="mt-0.5 text-ink">{message}</p>}
        {action != null && <div className="mt-3">{action}</div>}
      </div>
    </div>
  );
}

/** Placeholder for a list or page that has nothing to show yet. */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}: StateProps & { icon?: LucideIcon; title: ReactNode; description?: ReactNode; action?: ReactNode }) {
  return (
    <div className={cn("flex flex-col items-center justify-center px-6 py-12 text-center", className)}>
      <span aria-hidden="true" className="grid size-14 place-items-center rounded-xl bg-accent-soft text-accent-text">
        <Icon className="size-6" />
      </span>
      <p className="mt-4 font-semibold text-ink">{title}</p>
      {description != null && <p className="mt-1 max-w-sm text-sm text-ink-muted">{description}</p>}
      {action != null && <div className="mt-5">{action}</div>}
    </div>
  );
}
