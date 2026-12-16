import { useId, type ReactNode } from "react";
import { cn } from "./cn";

export type FieldProps = {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
};

export function useField(
  { hint, error }: FieldProps,
  id: string | undefined,
  describedBy: string | undefined,
) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const messageId = `${controlId}-message`;
  const hasMessage = Boolean(error || hint);
  return {
    controlId,
    messageId,
    controlProps: {
      id: controlId,
      "aria-invalid": error ? true : undefined,
      "aria-describedby":
        cn(hasMessage && messageId, describedBy) || undefined,
    },
  };
}

export function Field({
  label,
  hint,
  error,
  required,
  controlId,
  messageId,
  className,
  children,
}: FieldProps & {
  required?: boolean;
  controlId: string;
  messageId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label != null && (
        <label htmlFor={controlId} className="text-sm font-medium text-ink">
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-danger">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {error ? (
        <p id={messageId} className="text-xs text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={messageId} className="text-xs text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const controlClasses = cn(
  "w-full rounded-lg border border-line bg-surface-sunken px-4 text-sm text-ink",
  "placeholder:text-ink-subtle",
  "transition-[background-color,border-color,box-shadow] outline-none",
  "hover:border-line-strong",
  "focus-visible:border-accent focus-visible:ring-3 focus-visible:ring-accent-ring/40",
  "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-line",
  "aria-invalid:border-danger aria-invalid:bg-danger-soft aria-invalid:focus-visible:ring-danger/25",
);
