// Loader for /vehicles/:id: one vehicle, its owner, and every repair order it has had.
import { data, type LoaderFunctionArgs } from "react-router";
import { get, getOrNull, getPublicUsers, getRepairOrders, getRepairSteps } from "../lib/api";
import { requireUser } from "../lib/auth";
import type { Customer, Vehicle } from "../types";

/** The vehicle (404 when missing), its owner, and its repair orders with their steps, newest first. */
export async function vehicleHistoryLoader({ params }: LoaderFunctionArgs) {
  requireUser();
  const vehicle = await getOrNull<Vehicle>(`/vehicles/${encodeURIComponent(params.id ?? "")}`);
  if (!vehicle) throw data(null, { status: 404, statusText: "Vehicle not found" });

  const [customer, allOrders, allSteps, users] = await Promise.all([
    get<Customer>(`/customers/${encodeURIComponent(vehicle.customerId)}`),
    getRepairOrders(),
    getRepairSteps(),
    getPublicUsers(),
  ]);

  const orders = allOrders
    .filter((o) => o.vehicleId === vehicle.id)
    .sort((a, b) => b.receivedAt.localeCompare(a.receivedAt))
    .map((order) => ({
      order,
      steps: allSteps
        .filter((s) => s.repairOrderId === order.id)
        .sort((a, b) => a.startedAt.localeCompare(b.startedAt)),
    }));

  return { vehicle, customer, orders, users };
}
