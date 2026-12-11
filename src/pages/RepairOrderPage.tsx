import { Ban, Car, Phone } from "lucide-react";
import { Link } from "react-router";
import PageHeader from "../components/PageHeader";
import RepairStepForm from "../components/repair/RepairStepForm";
import RepairTimeline from "../components/repair/RepairTimeline";
import { Button, Card, CardContent, CardHeader, CardTitle, ConfirmDialog, StatusBadge, Textarea } from "../components/ui";
import { sampleOrderDetail, sampleUsers } from "../data/sampleData";
import { formatDateTime, formatDuration, formatPhone } from "../lib/format";

// TODO(team): loader — the repair order (by :id) with its vehicle, customer, steps and users.
// TODO(team): action — save the next step (Received → Inspecting → Repairing → Completed →
// Delivered) with its time and who did it; validate the time; the owner can cancel with a reason.
const { order, vehicle, customer, steps } = sampleOrderDetail;

export default function RepairOrderPage() {
  return (
    <>
      <PageHeader
        title={<span className="flex flex-wrap items-center gap-3">{order.number} <StatusBadge status={order.status} /></span>}
        description={<>Checked in {formatDateTime(order.receivedAt)} · in garage for {formatDuration(order.receivedAt, order.closedAt)}</>}
        actions={
          // TODO(team): owner only, opens the ConfirmDialog below.
          <Button variant="outline" className="border-danger text-danger hover:bg-danger-soft"><Ban /> Cancel order</Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-6">
          {/* TODO(team): show the step that comes next for this order's status. */}
          <RepairStepForm label="Complete repair" description="Record the work that was done." timeLabel="Finished at" noteLabel="Work done" />
          <Card>
            <CardHeader><CardTitle>Repair timeline</CardTitle></CardHeader>
            <CardContent>
              <RepairTimeline order={order} steps={steps} users={sampleUsers} />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Vehicle</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-lg bg-accent-soft text-accent-text"><Car className="size-5" /></span>
                <div>
                  <p className="text-base font-semibold">{vehicle.plateNumber}</p>
                  <p className="text-ink-muted">{vehicle.brand} {vehicle.model}{vehicle.year ? ` · ${vehicle.year}` : ""}</p>
                </div>
              </div>
              <Link to={`/vehicles/${vehicle.id}`} className="inline-block text-sm font-medium text-accent-text hover:underline">View repair history →</Link>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Customer</CardTitle></CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p className="font-semibold">{customer.name}</p>
              <p className="flex items-center gap-2 text-ink-muted"><Phone className="size-3.5" /> {formatPhone(customer.phone)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Reported problem</CardTitle></CardHeader>
            <CardContent className="text-sm">{order.problem}</CardContent>
          </Card>
        </div>
      </div>

      {/* TODO(team): open with state; on confirm, submit intent=cancel + reason to the action. */}
      <ConfirmDialog
        open={false}
        tone="danger"
        title={`Cancel ${order.number}?`}
        description="The repair order closes and the vehicle no longer counts as in the garage. This cannot be undone."
        confirmLabel="Cancel order"
        cancelLabel="Keep order"
        onConfirm={() => {}}
        onCancel={() => {}}
      >
        <Textarea label="Reason" name="reason" rows={2} required />
      </ConfirmDialog>
    </>
  );
}
