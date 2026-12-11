import type { ReactNode } from "react";

type Props = { title: ReactNode; description?: ReactNode; actions?: ReactNode };

export default function PageHeader({ title, description, actions }: Props) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <span aria-hidden="true" className="mt-2 block h-1 w-12 rounded-full bg-highlight" />
        {description != null && <p className="mt-3 text-sm text-ink-muted">{description}</p>}
      </div>
      {actions != null && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}
