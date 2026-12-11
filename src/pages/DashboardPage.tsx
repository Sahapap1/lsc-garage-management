import { Car, CircleCheck, ClipboardCheck, Inbox, PlusCircle, Wrench } from "lucide-react";
import { Link } from "react-router";
import OrderFilters from "../components/OrderFilters";
import PageHeader from "../components/PageHeader";
import {
  Card, CardContent, CardHeader, CardTitle, DataTable, EmptyState, StatCard, StatusBadge, buttonVariants,
  type DataTableColumn,
} from "../components/ui";
import { sampleInGarageRows, sampleStats, type OrderRow } from "../data/sampleData";
import { formatDateTime, formatDuration } from "../lib/format";
import { REPAIR_ORDER_STATUSES } from "../types";

// TODO(team): loader — fetch repairOrders, vehicles, customers; count by status;
// filter by ?q= (plate / model) and ?status=.
const stats = sampleStats;
const rows = sampleInGarageRows;

const columns: DataTableColumn<OrderRow>[] = [
  { key: "plate", header: "Plate number", cell: (r) => <Link to={`/vehicles/${r.vehicle.id}`} className="font-semibold hover:text-accent-text">{r.vehicle.plateNumber}</Link> },
  { key: "vehicle", header: "Vehicle", cell: (r) => <div className="whitespace-nowrap"><p>{r.vehicle.brand} {r.vehicle.model}</p><p className="text-xs text-ink-muted">{r.customer.name}</p></div> },
  { key: "order", header: "Repair order", cell: (r) => <Link to={`/repair-orders/${r.id}`} className="text-ink-muted hover:text-accent-text">{r.number}</Link> },
  { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  { key: "received", header: "Received", cell: (r) => <span className="whitespace-nowrap text-ink-muted">{formatDateTime(r.receivedAt)}</span> },
  { key: "time", header: "Time in garage", align: "right", cell: (r) => <span className="font-medium whitespace-nowrap">{formatDuration(r.receivedAt, r.closedAt)}</span> },
];

const BAR_COLOR = {
  Received: "bg-violet-400", Inspecting: "bg-cyan-400", Repairing: "bg-orange-400",
  Completed: "bg-emerald-400", Delivered: "bg-slate-400", Cancelled: "bg-red-400",
} as const;

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Garage Overview"
        description="Every vehicle in the garage right now, and where its repair stands."
        actions={<Link to="/check-in" className={buttonVariants({ variant: "highlight" })}><PlusCircle /> Check in vehicle</Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard highlight label="Vehicles in garage" value={stats.inGarage} icon={Car} hint="Open repair orders" />
        <StatCard label="Received" value={stats.byStatus.Received} icon={Inbox} hint="Waiting for inspection" />
        <StatCard label="Inspecting" value={stats.byStatus.Inspecting} icon={ClipboardCheck} />
        <StatCard label="Repairing" value={stats.byStatus.Repairing} icon={Wrench} />
        <StatCard label="Completed" value={stats.byStatus.Completed} icon={CircleCheck} hint="Ready for pickup" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <Card>
          <CardHeader className="flex-col items-stretch gap-4 sm:flex-row sm:items-center">
            <CardTitle className="shrink-0">Vehicles</CardTitle>
            <div className="flex-1"><OrderFilters /></div>
          </CardHeader>
          <CardContent className="px-0 pb-3">
            <DataTable
              aria-label="Vehicles"
              columns={columns}
              rows={rows}
              getRowKey={(r) => r.id}
              empty={<EmptyState icon={Car} title="No vehicles here" description="Try another search or status filter." />}
            />
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader><CardTitle>By status</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {REPAIR_ORDER_STATUSES.map((s) => (
                <li key={s}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <StatusBadge status={s} />
                    <span className="font-semibold">{stats.byStatus[s]}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface-sunken">
                    <div className={`h-full rounded-full ${BAR_COLOR[s]}`} style={{ width: `${stats.byStatus[s] * 10}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
