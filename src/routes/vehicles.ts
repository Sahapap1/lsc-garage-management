import { data, type LoaderFunctionArgs } from "react-router";
import { getCustomer } from "../api/customerAPI";
import { getRepairOrders } from "../api/repairOrderAPI";
import { getRepairSteps } from "../api/repairStepAPI";
import { getPublicUsers } from "../api/userAPI";
import { findVehicleById } from "../api/vehicleAPI";
import { requireUser } from "../lib/auth";
import { withDelay } from "../lib/delay";
import type { Vehicle } from "../types";

async function loadVehicleHistory(vehicle: Vehicle) {
  const [customer, allOrders, allSteps, users] = await Promise.all([
    getCustomer(vehicle.customerId),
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

  return { customer, orders, users };
}

export async function vehicleHistoryLoader({ params }: LoaderFunctionArgs) {
  requireUser();
  const vehicle = await findVehicleById(params.id ?? "");
  if (!vehicle) throw data(null, { status: 404, statusText: "Vehicle not found" });

  return { vehicle, history: withDelay(() => loadVehicleHistory(vehicle)) };
}
