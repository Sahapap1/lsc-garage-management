import { ClipboardList } from "lucide-react";
import { Link } from "react-router";
import OrderFilters from "../components/OrderFilters";
import PageHeader from "../components/PageHeader";
import { Card, CardContent, CardHeader, DataTable, EmptyState, StatusBadge, type DataTableColumn } from "../components/ui";
import { sampleOrderRows } from "../data/sampleData";
import type { OrderRow } from "../types";
import { formatDateTime, formatDuration } from "../lib/format";

// TODO(team): loader — every repair order (open and closed) with its vehicle and customer,
// filtered by ?q= and ?status=.
const rows = sampleOrderRows;

const columns: DataTableColumn<OrderRow>[] = [
  { key: "number", header: "Order", cell: (r) => <Link to={`/repair-orders/${r.id}`} className="font-semibold hover:text-accent-text">{r.number}</Link> },
  { key: "vehicle", header: "Vehicle", cell: (r) => <div className="whitespace-nowrap"><p className="font-medium">{r.vehicle.plateNumber}</p><p className="text-xs text-ink-muted">{r.vehicle.brand} {r.vehicle.model}</p></div> },
  { key: "customer", header: "Customer", cell: (r) => r.customer.name },
  { key: "problem", header: "Problem", className: "max-w-64", cell: (r) => <span className="line-clamp-1 text-ink-muted">{r.problem}</span> },
  { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  { key: "received", header: "Received", cell: (r) => <span className="whitespace-nowrap text-ink-muted">{formatDateTime(r.receivedAt)}</span> },
  { key: "duration", header: "Duration", align: "right", cell: (r) => <span className="whitespace-nowrap">{formatDuration(r.receivedAt, r.closedAt)}</span> },
];

export default function RepairOrdersPage() {
  return (
    <>
      <PageHeader title="Repair Orders" description="Every repair order, open and closed. Each check-in opens a new one." />
      <Card>
        <CardHeader><div className="flex-1"><OrderFilters showOpenOption={false} /></div></CardHeader>
        <CardContent className="px-0 pb-3">
          <DataTable
            aria-label="Repair orders"
            columns={columns}
            rows={rows}
            getRowKey={(r) => r.id}
            empty={<EmptyState icon={ClipboardList} title="No repair orders found" description="Try another search or status filter." />}
          />
        </CardContent>
      </Card>
    </>
  );
}
