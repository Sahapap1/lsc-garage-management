import type { LoaderFunctionArgs } from "react-router";
import { getVehicles } from "../services/vehicleApi";

export async function vehicleIntakeLoader(_args: LoaderFunctionArgs) {
  return { vehicles: await getVehicles() };
}
