import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge the custom shadows from theme.css, so `shadow-none`
// passed by an app correctly replaces `shadow-soft`.
const twMerge = extendTailwindMerge({
  extend: { theme: { shadow: ["soft", "glow", "glow-danger"] } },
});

/** Joins class names and lets later Tailwind classes override earlier ones. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
