/**
 * LSC domain types: the shape of each db.json collection.
 * Terms follow the project glossary (Customer, Vehicle, Repair Order, Repair Step).
 */

/** The lifecycle of a Repair Order, in order. Cancelled can happen at any point before Delivered. */
export const REPAIR_ORDER_STATUSES = [
  "Received",
  "Inspecting",
  "Repairing",
  "Completed",
  "Delivered",
  "Cancelled",
] as const;

export type RepairOrderStatus = (typeof REPAIR_ORDER_STATUSES)[number];

export type Role = "owner" | "staff";

export type User = { id: string; username: string; password: string; name: string; role: Role };

/** A user as the app keeps and shows it: never with the password. */
export type PublicUser = Omit<User, "password">;

export type Customer = { id: string; name: string; phone: string };

export type Vehicle = {
  id: string;
  customerId: string;
  plateNumber: string;
  brand: string;
  model: string;
  year?: number;
};

export type RepairOrder = {
  id: string;
  /** Human-readable number, e.g. RO-0007. */
  number: string;
  vehicleId: string;
  customerId: string;
  problem: string;
  status: RepairOrderStatus;
  receivedAt: string;
  /** When it was Delivered or Cancelled. */
  closedAt: string | null;
  cancelReason?: string;
};

/** check-in, delivery and cancellation happen at one moment (startedAt === endedAt). */
export type StepKind = "check-in" | "inspection" | "repair" | "delivery" | "cancellation";

export type RepairStep = {
  id: string;
  repairOrderId: string;
  kind: StepKind;
  startedAt: string;
  endedAt: string | null;
  startedBy: string;
  endedBy: string | null;
  /** Inspection result, work done, delivery note or cancel reason. */
  note: string | null;
};

/** A Repair Order with its vehicle and customer, as list pages show it. */
export type OrderRow = RepairOrder & { vehicle: Vehicle; customer: Customer };

/** A Repair Order is open until it is Delivered or Cancelled. */
export const CLOSED_STATUSES: readonly RepairOrderStatus[] = ["Delivered", "Cancelled"];
