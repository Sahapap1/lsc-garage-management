import { Car, Phone } from "lucide-react";
import { Link, useLoaderData } from "react-router";
import DeferredData from "../components/DeferredData";
import PageHeader from "../components/PageHeader";
import RepairTimeline from "../components/repair/RepairTimeline";
import { Card, CardContent, CardHeader, CardTitle, EmptyState, StatusBadge } from "../components/ui";
import { formatDate, formatDuration, formatPhone } from "../lib/format";
import type { vehicleHistoryLoader } from "../routes/vehicles";

export default function VehicleHistoryPage() {
  const { vehicle, history } = useLoaderData<typeof vehicleHistoryLoader>();
  return (
    <>
      <PageHeader title={`${vehicle.plateNumber} · Repair history`} description="Every repair order for this vehicle, newest first." />
      <div className="grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <Card className="h-fit">
          <CardContent className="space-y-4 p-6 text-sm">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-lg bg-accent-soft text-accent-text"><Car className="size-6" /></span>
              <div>
                <p className="text-lg font-semibold">{vehicle.plateNumber}</p>
                <p className="text-ink-muted">{vehicle.brand} {vehicle.model}{vehicle.year ? ` · ${vehicle.year}` : ""}</p>
              </div>
            </div>
            <DeferredData resolve={history} label="Loading owner…">
              {({ customer }) => (
                <div className="rounded-lg bg-surface p-4">
                  <p className="text-xs text-ink-muted">Owner</p>
                  <p className="font-medium">{customer.name}</p>
                  <p className="mt-1 flex items-center gap-2 text-ink-muted"><Phone className="size-3.5" />{formatPhone(customer.phone)}</p>
                </div>
              )}
            </DeferredData>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <DeferredData resolve={history} label="Loading repair history…">
            {({ orders, users }) => (
              <>
                {orders.length === 0 && (
                  <Card><EmptyState icon={Car} title="No repair orders yet" description="This vehicle has not been repaired here." /></Card>
                )}
                {orders.map(({ order, steps }) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div>
                        <CardTitle className="flex items-center gap-3">
                          <Link to={`/repair-orders/${order.id}`} className="hover:text-accent-text hover:underline">{order.number}</Link>
                          <StatusBadge status={order.status} />
                        </CardTitle>
                        <p className="mt-1 text-sm text-ink-muted">{formatDate(order.receivedAt)} · {order.problem} · {formatDuration(order.receivedAt, order.closedAt)}</p>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <RepairTimeline order={order} steps={steps} users={users} />
                    </CardContent>
                  </Card>
                ))}
              </>
            )}
          </DeferredData>
        </div>
      </div>
    </>
  );
}
