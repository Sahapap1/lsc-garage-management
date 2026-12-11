import { REPAIR_ORDER_STATUSES } from "../types";
import { SearchBar, Select } from "./ui";

/** Search box + status filter for repair order lists. */
export default function OrderFilters({ showOpenOption = true }: { showOpenOption?: boolean }) {
  return (
    // TODO(team): <Form method="get"> so ?q=&status= reach the loader; submit on change.
    <form method="get" role="search" className="flex flex-wrap gap-3">
      <SearchBar name="q" placeholder="Search plate number or model…" aria-label="Search plate number or model" wrapperClassName="min-w-56 flex-1" />
      <Select name="status" aria-label="Filter by status" wrapperClassName="w-52">
        {showOpenOption && <option value="open">In garage (open)</option>}
        <option value="all">All statuses</option>
        {REPAIR_ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </Select>
    </form>
  );
}
