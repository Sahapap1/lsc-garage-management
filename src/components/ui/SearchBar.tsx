import { Search } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import { controlClasses } from "../../lib/field";

export type SearchBarProps = Omit<ComponentProps<"input">, "type"> & {
  wrapperClassName?: string;
};

/** A search box. Put it in a `<Form method="get">` to search through the URL. */
export function SearchBar({
  className,
  wrapperClassName,
  "aria-label": ariaLabel = "Search",
  ...props
}: SearchBarProps) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink-muted"
      />
      <input
        {...props}
        type="search"
        aria-label={ariaLabel}
        className={cn(controlClasses, "h-11 pl-11", className)}
      />
    </div>
  );
}
