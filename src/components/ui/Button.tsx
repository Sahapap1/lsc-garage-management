import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap",
    "transition-[background-color,color,box-shadow,filter] outline-none select-none",
    "focus-visible:ring-3 focus-visible:ring-accent-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-accent-foreground shadow-glow hover:bg-accent-hover active:brightness-95",
        /** Sunny yellow: the one call-to-action on a screen that should pop. */
        highlight:
          "bg-highlight text-highlight-foreground shadow-soft hover:bg-highlight-hover active:brightness-95",
        secondary: "bg-accent-soft text-accent-text hover:bg-accent/15",
        outline:
          "border border-accent bg-surface-raised text-accent-text hover:bg-accent-soft",
        ghost: "text-ink-muted hover:bg-surface-sunken hover:text-ink",
        danger:
          "bg-danger text-danger-foreground shadow-glow-danger hover:bg-danger-hover",
      },
      size: {
        sm: "h-8 rounded-md px-3 text-xs [&_svg]:size-3.5",
        md: "h-10 px-5 text-sm [&_svg]:size-4",
        lg: "h-12 px-7 text-base [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Shows a spinner and blocks clicks until the action finishes. */
    loading?: boolean;
  };

export function Button({
  variant,
  size,
  loading = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {loading && <LoaderCircle aria-hidden="true" className="animate-spin" />}
      {children}
    </button>
  );
}
