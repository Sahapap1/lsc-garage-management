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
  number: string;
  vehicleId: string;
  customerId: string;
  problem: string;
  status: RepairOrderStatus;
  receivedAt: string;
  closedAt: string | null;
  cancelReason?: string;
};

export type StepKind = "check-in" | "inspection" | "repair" | "delivery" | "cancellation";

export type RepairStep = {
  id: string;
  repairOrderId: string;
  kind: StepKind;
  startedAt: string;
  endedAt: string | null;
  startedBy: string;
  endedBy: string | null;
  note: string | null;
};

export type OrderRow = RepairOrder & { vehicle: Vehicle; customer: Customer };

export const CLOSED_STATUSES: readonly RepairOrderStatus[] = ["Delivered", "Cancelled"];
