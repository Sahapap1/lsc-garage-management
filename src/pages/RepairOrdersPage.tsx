import { ArrowUpRight, ClipboardList } from "lucide-react";
import { useState } from "react";
import { Link, useLoaderData } from "react-router";
import DeferredData from "../components/DeferredData";
import OrderFilters from "../components/OrderFilters";
import PageHeader from "../components/PageHeader";
import { Card, CardContent, CardHeader, DataTable, EmptyState, StatusBadge, type DataTableColumn } from "../components/ui";
import type { OrderRow } from "../types";
import { formatDateTime, formatDuration } from "../lib/format";
import type { ordersLoader } from "../routes/repairOrders";

const columns: DataTableColumn<OrderRow>[] = [
  {
    key: "number",
    header: "Order",
    cell: (r) => (
      <Link to={`/repair-orders/${r.id}`} className="group inline-flex items-center gap-1 font-semibold whitespace-nowrap hover:text-accent-text">
        {r.number}
        <ArrowUpRight aria-hidden="true" className="size-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text" />
      </Link>
    ),
  },
  { key: "vehicle", header: "Vehicle", cell: (r) => <div className="whitespace-nowrap"><p className="font-medium">{r.vehicle.plateNumber}</p><p className="text-xs text-ink-muted">{r.vehicle.brand} {r.vehicle.model}</p></div> },
  { key: "customer", header: "Customer", cell: (r) => r.customer.name },
  { key: "problem", header: "Problem", className: "max-w-64", cell: (r) => <span className="line-clamp-1 text-ink-muted">{r.problem}</span> },
  { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  { key: "received", header: "Received", cell: (r) => <span className="whitespace-nowrap text-ink-muted">{formatDateTime(r.receivedAt)}</span> },
  { key: "duration", header: "Duration", align: "right", cell: (r) => <span className="whitespace-nowrap">{formatDuration(r.receivedAt, r.closedAt)}</span> },
];

export default function RepairOrdersPage() {
  const { orders, query } = useLoaderData<typeof ordersLoader>();
  const [status, setStatus] = useState("all");

  return (
    <>
      <PageHeader title="Repair Orders" description="Every repair order, open and closed. Each check-in opens a new one." />
      <Card>
        <CardHeader><div className="flex-1"><OrderFilters query={query} status={status} onStatusChange={setStatus} /></div></CardHeader>
        <CardContent className="px-0 pb-3">
          <DeferredData resolve={orders} label="Searching repair orders…">
            {(rows) => (
              <DataTable
                aria-label="Repair orders"
                columns={columns}
                rows={status === "all" ? rows : rows.filter((o) => o.status === status)}
                getRowKey={(r) => r.id}
                empty={<EmptyState icon={ClipboardList} title="No repair orders found" description="Try another search or status filter." />}
              />
            )}
          </DeferredData>
        </CardContent>
      </Card>
    </>
  );
}
