import { data, redirect, type ActionFunctionArgs, type LoaderFunctionArgs } from "react-router";
import { ApiError } from "../api/client";
import { getCustomer } from "../api/customerAPI";
import { findRepairOrderById, getOrderDetail, updateRepairOrder } from "../api/repairOrderAPI";
import { createRepairStep, getRepairSteps, updateRepairStep } from "../api/repairStepAPI";
import { getPublicUsers } from "../api/userAPI";
import { getVehicle } from "../api/vehicleAPI";
import { requireUser } from "../lib/auth";
import { isClosed, lastRecordedTime, nextStep, type NextStepKey } from "../lib/workflow";
import type { RepairOrder, RepairOrderStatus, RepairStep } from "../types";
import { withDelay } from "../lib/delay";

export type RepairOrderActionData = {
  intent: "step" | "cancel";
  errors: { time?: string; note?: string; reason?: string };
  formError?: string;
};

const FUTURE_TOLERANCE_MS = 60 * 1000;
const MAX_NOTE = 1000;

async function loadOrderDetail(order: RepairOrder) {
  const [vehicle, customer, allSteps, users] = await Promise.all([
    getVehicle(order.vehicleId),
    getCustomer(order.customerId),
    getRepairSteps(),
    getPublicUsers(),
  ]);
  const steps = allSteps
    .filter((s) => s.repairOrderId === order.id)
    .sort((a, b) => a.startedAt.localeCompare(b.startedAt));
  return { vehicle, customer, steps, users, next: nextStep(order, steps) };
}

export async function repairOrderLoader({ params }: LoaderFunctionArgs) {
  requireUser();
  const order = await findRepairOrderById(params.id ?? "");
  if (!order) throw data(null, { status: 404, statusText: "Repair order not found" });
  return { order, detail: withDelay(() => loadOrderDetail(order)) };
}

const fail = (intent: RepairOrderActionData["intent"], errors: RepairOrderActionData["errors"], formError?: string, status = 400) =>
  data<RepairOrderActionData>({ intent, errors, formError }, { status });

export async function repairOrderAction({ request, params }: ActionFunctionArgs) {
  const user = requireUser();
  const form = await request.formData();
  const intent = form.get("intent") === "cancel" ? "cancel" : "step";

  try {
    const detail = await getOrderDetail(params.id ?? "");
    if (!detail) throw data(null, { status: 404, statusText: "Repair order not found" });
    const { order, steps } = detail;
    if (isClosed(order)) return fail(intent, {}, `${order.number} is already ${order.status.toLowerCase()}.`, 409);

    if (intent === "cancel") {
      if (user.role !== "owner") return fail(intent, {}, "Only the owner can cancel a repair order.", 403);
      const reason = String(form.get("reason") ?? "").trim();
      if (!reason) return fail(intent, { reason: "Enter why the order is cancelled." });
      if (reason.length > 500) return fail(intent, { reason: "Keep the reason to 500 characters or fewer." });
      await cancelOrder(order, reason, user.id);
      return redirect(`/repair-orders/${order.id}`);
    }

    const next = nextStep(order, steps);
    if (!next || form.get("step") !== next.key) {
      return fail(intent, {}, "This repair order was updated by someone else. Check the timeline and try again.", 409);
    }

    const errors: RepairOrderActionData["errors"] = {};
    const timeText = String(form.get("time") ?? "").trim();
    const time = timeText ? new Date(timeText) : null;
    const previous = lastRecordedTime(order, steps);
    if (!time) errors.time = "Enter the date and time.";
    else if (Number.isNaN(time.getTime())) errors.time = "Enter a valid date and time.";
    else if (time.getTime() > Date.now() + FUTURE_TOLERANCE_MS) errors.time = "Time cannot be in the future.";
    else if (time.getTime() < new Date(previous).setSeconds(0, 0)) errors.time = "Time cannot be before the previous step.";

    const note = String(form.get("note") ?? "").trim();
    if (next.noteRequired && !note) errors.note = `Enter the ${next.noteLabel?.toLowerCase() ?? "note"}.`;
    else if (note.length > MAX_NOTE) errors.note = `Keep it to ${MAX_NOTE} characters or fewer.`;

    if (Object.keys(errors).length > 0) return fail(intent, errors);

    const at = new Date(Math.max(time!.getTime(), new Date(previous).getTime())).toISOString();
    await saveStep(next.key, order, steps, at, note || null, user.id);
    return redirect(`/repair-orders/${order.id}`);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return fail(intent, {}, error.message, 502);
  }
}

const setStatus = (order: RepairOrder, status: RepairOrderStatus, closedAt: string | null = order.closedAt) =>
  updateRepairOrder(order.id, { status, closedAt });

const startStep = (orderId: string, kind: RepairStep["kind"], at: string, userId: string, note: string | null = null, instant = false) =>
  createRepairStep({
    repairOrderId: orderId,
    kind,
    startedAt: at,
    endedAt: instant ? at : null,
    startedBy: userId,
    endedBy: instant ? userId : null,
    note,
  });

async function endStep(steps: RepairStep[], kind: RepairStep["kind"], at: string, userId: string, note: string | null) {
  const step = steps.find((s) => s.kind === kind && s.endedAt === null);
  if (!step) throw new ApiError(409, `No ${kind} in progress for this order.`);
  await updateRepairStep(step.id, { endedAt: at, endedBy: userId, note });
}

async function saveStep(key: NextStepKey, order: RepairOrder, steps: RepairStep[], at: string, note: string | null, userId: string) {
  switch (key) {
    case "start-inspection":
      await startStep(order.id, "inspection", at, userId);
      await setStatus(order, "Inspecting");
      return;
    case "finish-inspection":
      await endStep(steps, "inspection", at, userId, note);
      return;
    case "start-repair":
      await startStep(order.id, "repair", at, userId);
      await setStatus(order, "Repairing");
      return;
    case "complete-repair":
      await endStep(steps, "repair", at, userId, note);
      await setStatus(order, "Completed");
      return;
    case "deliver":
      await startStep(order.id, "delivery", at, userId, note, true);
      await setStatus(order, "Delivered", at);
      return;
  }
}

async function cancelOrder(order: RepairOrder, reason: string, userId: string) {
  const now = new Date().toISOString();
  await startStep(order.id, "cancellation", now, userId, reason, true);
  await setStatus(order, "Cancelled", now);
}
