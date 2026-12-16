import { isOpen } from "../lib/workflow";
import type { Customer, OrderRow, RepairOrder, Vehicle } from "../types";
import { request, requestOrNull } from "./client";
import { getCustomer, getCustomers } from "./customerAPI";
import { getRepairSteps } from "./repairStepAPI";
import { getPublicUsers } from "./userAPI";
import { getVehicle, getVehicles, searchVehiclesByPlate } from "./vehicleAPI";

export function getRepairOrders() {
  return request<RepairOrder[]>("/repairOrders");
}

export function findRepairOrderById(id: string) {
  return requestOrNull<RepairOrder>(`/repairOrders/${encodeURIComponent(id)}`);
}

export function getRepairOrdersByVehicles(vehicleIds: string[]) {
  const params = new URLSearchParams({ "vehicleId:in": vehicleIds.join(",") });
  return request<RepairOrder[]>(`/repairOrders?${params}`);
}

export function createRepairOrder(order: Omit<RepairOrder, "id">) {
  return request<RepairOrder>("/repairOrders", {
    method: "POST",
    body: JSON.stringify(order),
  });
}

export function updateRepairOrder(id: string, changes: Partial<Omit<RepairOrder, "id">>) {
  return request<RepairOrder>(`/repairOrders/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export async function findOpenOrderForVehicle(vehicleId: string) {
  const orders = await getRepairOrders();
  return orders.find((o) => o.vehicleId === vehicleId && isOpen(o)) ?? null;
}

const orderNumberValue = (number: string) => Number(/^RO-(\d+)$/.exec(number)?.[1] ?? 0);

export const formatOrderNumber = (n: number) => `RO-${String(n).padStart(4, "0")}`;

export async function nextRepairOrderNumber() {
  const orders = await getRepairOrders();
  const highest = orders.reduce((max, o) => Math.max(max, orderNumberValue(o.number)), 0);
  return formatOrderNumber(highest + 1);
}

const newestFirst = (a: RepairOrder, b: RepairOrder) => b.receivedAt.localeCompare(a.receivedAt);

function joinOrderRows(orders: RepairOrder[], vehicles: Vehicle[], customers: Customer[]): OrderRow[] {
  const vehicleById = new Map(vehicles.map((v) => [v.id, v]));
  const customerById = new Map(customers.map((c) => [c.id, c]));
  return orders.flatMap((order) => {
    const vehicle = vehicleById.get(order.vehicleId);
    const customer = customerById.get(order.customerId);
    return vehicle && customer ? [{ ...order, vehicle, customer }] : [];
  });
}

export async function getOrderRows() {
  const [orders, vehicles, customers] = await Promise.all([getRepairOrders(), getVehicles(), getCustomers()]);
  return joinOrderRows(orders, vehicles, customers).sort(newestFirst);
}

export async function searchOrderRowsByPlate(query: string) {
  if (!query) return getOrderRows();
  const vehicles = await searchVehiclesByPlate(query);
  if (vehicles.length === 0) return [];
  const [orders, customers] = await Promise.all([
    getRepairOrdersByVehicles(vehicles.map((v) => v.id)),
    getCustomers(),
  ]);
  return joinOrderRows(orders, vehicles, customers).sort(newestFirst);
}

export async function getOrderDetail(id: string) {
  const order = await findRepairOrderById(id);
  if (!order) return null;
  const [vehicle, customer, steps, users] = await Promise.all([
    getVehicle(order.vehicleId),
    getCustomer(order.customerId),
    getRepairSteps(),
    getPublicUsers(),
  ]);
  return {
    order,
    vehicle,
    customer,
    steps: steps.filter((s) => s.repairOrderId === order.id).sort((a, b) => a.startedAt.localeCompare(b.startedAt)),
    users,
  };
}
