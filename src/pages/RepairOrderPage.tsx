import { Ban, Car, Phone } from "lucide-react";
import { useState } from "react";
import { Link, useActionData, useFetcher, useLoaderData, useNavigation } from "react-router";
import DeferredData from "../components/DeferredData";
import PageHeader from "../components/PageHeader";
import RepairStepForm from "../components/repair/RepairStepForm";
import RepairTimeline from "../components/repair/RepairTimeline";
import { Button, Card, CardContent, CardHeader, CardTitle, ConfirmDialog, ErrorMessage, StatusBadge, Textarea } from "../components/ui";
import { useCurrentUser } from "../context/AppContext";
import { formatDateTime, formatDuration, formatPhone } from "../lib/format";
import { isOpen, lastRecordedTime } from "../lib/workflow";
import type { RepairOrderActionData, repairOrderLoader } from "../routes/repairOrder";

export default function RepairOrderPage() {
  const { order, detail } = useLoaderData<typeof repairOrderLoader>();
  const currentUser = useCurrentUser();
  const stepResult = useActionData<RepairOrderActionData>();
  const navigation = useNavigation();
  const cancel = useFetcher<RepairOrderActionData>();
  const [cancelOpen, setCancelOpen] = useState(false);
  const [reason, setReason] = useState("");

  const canCancel = currentUser.role === "owner" && isOpen(order);
  const cancelling = cancel.state !== "idle";
  const cancelErrors = cancel.state === "idle" ? cancel.data : undefined;

  const closeCancel = () => {
    setCancelOpen(false);
    setReason("");
  };

  return (
    <>
      <PageHeader
        title={<span className="flex flex-wrap items-center gap-3">{order.number} <StatusBadge status={order.status} /></span>}
        description={<>Checked in {formatDateTime(order.receivedAt)} · in garage for {formatDuration(order.receivedAt, order.closedAt)}</>}
        actions={
          canCancel && (
            <Button variant="outline" className="border-danger text-danger hover:bg-danger-soft" onClick={() => setCancelOpen(true)}>
              <Ban /> Cancel order
            </Button>
          )
        }
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <DeferredData resolve={detail} label="Loading repair order…" className="lg:col-span-2">
          {({ vehicle, customer, steps, users, next }) => (
            <>
              <div className="space-y-6">
                {next && (
                  <RepairStepForm
                    key={next.key}
                    step={next}
                    minTime={lastRecordedTime(order, steps)}
                    errors={stepResult?.intent === "step" ? stepResult.errors : undefined}
                    formError={stepResult?.intent === "step" ? stepResult.formError : undefined}
                    submitting={navigation.state === "submitting" && navigation.formData?.get("intent") === "step"}
                  />
                )}
                <Card>
                  <CardHeader><CardTitle>Repair timeline</CardTitle></CardHeader>
                  <CardContent>
                    <RepairTimeline order={order} steps={steps} users={users} />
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
            </>
          )}
        </DeferredData>
      </div>

      <ConfirmDialog
        open={cancelOpen && isOpen(order)}
        tone="danger"
        title={`Cancel ${order.number}?`}
        description="The repair order closes and the vehicle no longer counts as in the garage. This cannot be undone."
        confirmLabel="Cancel order"
        cancelLabel="Keep order"
        loading={cancelling}
        onConfirm={() => cancel.submit({ intent: "cancel", reason }, { method: "post" })}
        onCancel={closeCancel}
      >
        {cancelErrors?.formError && <ErrorMessage title="Could not cancel" message={cancelErrors.formError} className="mb-4" />}
        <Textarea
          label="Reason"
          name="reason"
          rows={2}
          maxLength={500}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          error={cancelErrors?.errors.reason}
          required
        />
      </ConfirmDialog>
    </>
  );
}
