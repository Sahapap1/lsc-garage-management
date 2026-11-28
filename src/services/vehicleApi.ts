import type { CreateVehicleInput, Vehicle } from "../types/vehicle";

const API_URL = "http://localhost:3000/vehicles";

export async function getVehicles(): Promise<Vehicle[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Response("โหลดรายการรถไม่สำเร็จ", {
      status: response.status,
    });
  }

  return response.json() as Promise<Vehicle[]>;
}

export async function createVehicle(
  input: CreateVehicleInput,
): Promise<Vehicle> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...input,
      receivedAt: new Date().toISOString(),
      status: "รอตรวจสอบ",
    }),
  });

  if (!response.ok) {
    throw new Response("บันทึกข้อมูลรับรถไม่สำเร็จ", {
      status: response.status,
    });
  }

  return response.json() as Promise<Vehicle>;
}
