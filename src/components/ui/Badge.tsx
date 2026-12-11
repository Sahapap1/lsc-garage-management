import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ring-1 ring-inset",
  {
    variants: {
      tone: {
        neutral: "bg-slate-100 text-slate-600 ring-slate-200",
        sky: "bg-sky-50 text-sky-700 ring-sky-200",
        amber: "bg-amber-50 text-amber-700 ring-amber-200",
        orange: "bg-orange-50 text-orange-700 ring-orange-200",
        rose: "bg-rose-50 text-rose-700 ring-rose-200",
        cyan: "bg-cyan-50 text-cyan-700 ring-cyan-200",
        violet: "bg-violet-50 text-violet-700 ring-violet-200",
        emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200",
        red: "bg-red-50 text-red-700 ring-red-200",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

const dotColors = {
  neutral: "bg-slate-400",
  sky: "bg-sky-400",
  amber: "bg-amber-400",
  orange: "bg-orange-400",
  rose: "bg-rose-400",
  cyan: "bg-cyan-500",
  violet: "bg-violet-500",
  emerald: "bg-emerald-500",
  red: "bg-red-500",
} as const;

export type BadgeTone = keyof typeof dotColors;

export type BadgeProps = ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Show a coloured dot before the text. */
    dot?: boolean;
  };

/** A small label. For Repair Order statuses use StatusBadge instead. */
export function Badge({ tone, dot = false, className, children, ...props }: BadgeProps) {
  return (
    <span {...props} className={cn(badgeVariants({ tone }), className)}>
      {dot && (
        <span
          aria-hidden="true"
          className={cn("size-1.5 rounded-full", dotColors[tone ?? "neutral"])}
        />
      )}
      {children}
    </span>
  );
}
