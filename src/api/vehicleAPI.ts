import { plateKey } from "../lib/normalize";
import type { Vehicle } from "../types";
import { request, requestOrNull } from "./client";

export function getVehicles() {
  return request<Vehicle[]>("/vehicles");
}

export function getVehicle(id: string) {
  return request<Vehicle>(`/vehicles/${encodeURIComponent(id)}`);
}

export function findVehicleById(id: string) {
  return requestOrNull<Vehicle>(`/vehicles/${encodeURIComponent(id)}`);
}

export function searchVehiclesByPlate(query: string) {
  const params = new URLSearchParams({ "plateNumber:contains": query });
  return request<Vehicle[]>(`/vehicles?${params}`);
}

export function createVehicle(vehicle: Omit<Vehicle, "id">) {
  return request<Vehicle>("/vehicles", {
    method: "POST",
    body: JSON.stringify(vehicle),
  });
}

export function updateVehicle(id: string, changes: Partial<Omit<Vehicle, "id">>) {
  return request<Vehicle>(`/vehicles/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export async function findVehicleByPlate(plate: string) {
  const key = plateKey(plate);
  if (!key) return null;
  const vehicles = await getVehicles();
  return vehicles.find((v) => plateKey(v.plateNumber) === key) ?? null;
}
