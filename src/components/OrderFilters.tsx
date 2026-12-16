import { ChevronDown, X } from "lucide-react";
import { Form, Link, useLocation } from "react-router";
import { REPAIR_ORDER_STATUSES } from "../types";
import { SearchBar, buttonVariants } from "./ui";

type OrderFiltersProps = {
  /** The current ?q= value. */
  query?: string;
  /** Status filter, kept on the page (not sent in the URL). Leave out to hide the dropdown. */
  status?: string;
  onStatusChange?: (status: string) => void;
};

/**
 * Plate search + status filter for repair order lists.
 * Press Enter in the search box to send only ?q= to the loader; the status select has no name, so it is never sent.
 */
export default function OrderFilters({ query = "", status = "all", onStatusChange }: OrderFiltersProps) {
  const { pathname } = useLocation();

  return (
    <Form method="get" role="search" className="flex flex-wrap gap-3">
      <SearchBar
        key={query}
        name="q"
        defaultValue={query}
        placeholder="Search plate number, then press Enter"
        aria-label="Search plate number"
        enterKeyHint="search"
        wrapperClassName="min-w-56 flex-1"
      />
      {query && (
        <Link to={pathname} replace className={buttonVariants({ variant: "ghost", className: "h-11" })}>
          <X />
          Clear search
        </Link>
      )}
      {onStatusChange && (
        <div className="relative">
          <select
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            aria-label="Filter by status"
            className="h-11 w-52 cursor-pointer appearance-none rounded-lg border border-line bg-surface-sunken px-4 pr-10 text-sm text-ink"
          >
            <option value="all">All statuses</option>
            {REPAIR_ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-muted"
          />
        </div>
      )}
    </Form>
  );
}
