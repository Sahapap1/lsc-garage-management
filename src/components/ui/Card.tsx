import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

/** Container for a block of content. Compose with CardHeader/CardTitle/CardContent/CardFooter. */
export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "flex min-w-0 flex-col rounded-xl border border-line bg-surface-raised text-ink shadow-soft",
        className,
      )}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn("flex items-center justify-between gap-4 px-6 pt-6", className)}
    />
  );
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      {...props}
      className={cn("text-base font-bold tracking-tight text-ink", className)}
    />
  );
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={cn("px-6 py-5", className)} />;
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={cn(
        "flex items-center gap-3 border-t border-line px-6 py-4",
        className,
      )}
    />
  );
}
