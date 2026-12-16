import { ArrowUpRight, Car, CircleCheck, ClipboardCheck, Inbox, PlusCircle, Wrench } from "lucide-react";
import { Link, useLoaderData } from "react-router";
import DeferredData from "../components/DeferredData";
import PageHeader from "../components/PageHeader";
import {
  Card, CardContent, CardHeader, CardTitle, DataTable, EmptyState, StatCard, StatusBadge, buttonVariants,
  type DataTableColumn,
} from "../components/ui";
import { formatDateTime, formatDuration } from "../lib/format";
import type { overviewLoader } from "../routes/dashboard";
import type { OrderRow } from "../types";

const columns: DataTableColumn<OrderRow>[] = [
  { key: "plate", header: "Plate number", cell: (r) => <Link to={`/vehicles/${r.vehicle.id}`} className="font-semibold hover:text-accent-text">{r.vehicle.plateNumber}</Link> },
  { key: "vehicle", header: "Vehicle", cell: (r) => <div className="whitespace-nowrap"><p>{r.vehicle.brand} {r.vehicle.model}</p><p className="text-xs text-ink-muted">{r.customer.name}</p></div> },
  {
    key: "order",
    header: "Repair order",
    cell: (r) => (
      <Link to={`/repair-orders/${r.id}`} className="group inline-flex items-center gap-1 whitespace-nowrap text-ink-muted hover:text-accent-text">
        {r.number}
        <ArrowUpRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    ),
  },
  { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  { key: "received", header: "Received", cell: (r) => <span className="whitespace-nowrap text-ink-muted">{formatDateTime(r.receivedAt)}</span> },
  { key: "time", header: "Time in garage", align: "right", cell: (r) => <span className="font-medium whitespace-nowrap">{formatDuration(r.receivedAt, r.closedAt)}</span> },
];

export default function DashboardPage() {
  const { overview } = useLoaderData<typeof overviewLoader>();
  return (
    <>
      <PageHeader
        title="Garage Overview"
        description="Every vehicle in the garage right now, and where its repair stands."
        actions={<Link to="/check-in" className={buttonVariants({ variant: "highlight" })}><PlusCircle /> Check in vehicle</Link>}
      />

      <DeferredData resolve={overview}>
        {({ stats }) => (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard highlight label="Vehicles in garage" value={stats.inGarage} icon={Car} hint="Open repair orders" />
            <StatCard label="Received" value={stats.byStatus.Received} icon={Inbox} hint="Waiting for inspection" />
            <StatCard label="Inspecting" value={stats.byStatus.Inspecting} icon={ClipboardCheck} />
            <StatCard label="Repairing" value={stats.byStatus.Repairing} icon={Wrench} />
            <StatCard label="Completed" value={stats.byStatus.Completed} icon={CircleCheck} hint="Ready for pickup" />
          </div>
        )}
      </DeferredData>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Vehicles in garage</CardTitle>
          <Link to="/repair-orders" className="text-sm font-medium text-accent-text hover:underline">All repair orders →</Link>
        </CardHeader>
        <CardContent className="px-0 pb-3">
          <DeferredData resolve={overview}>
            {({ inGarage }) => (
              <DataTable
                aria-label="Vehicles in garage"
                columns={columns}
                rows={inGarage}
                getRowKey={(r) => r.id}
                empty={<EmptyState icon={Car} title="No vehicles in the garage" description="Checked-in vehicles show here until they are delivered or cancelled." />}
              />
            )}
          </DeferredData>
        </CardContent>
      </Card>
    </>
  );
}
