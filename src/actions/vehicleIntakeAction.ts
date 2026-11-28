import type { ActionFunctionArgs } from "react-router";
import { createVehicle } from "../services/vehicleApi";
import type { CreateVehicleInput } from "../types/vehicle";

export type VehicleIntakeActionData = {
  error?: string;
};

export async function vehicleIntakeAction({
  request,
}: ActionFunctionArgs): Promise<VehicleIntakeActionData> {
  const formData = await request.formData();
  const input: CreateVehicleInput = {
    customerName: String(formData.get("customerName") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    brand: String(formData.get("brand") ?? "").trim(),
    model: String(formData.get("model") ?? "").trim(),
    plateNumber: String(formData.get("plateNumber") ?? "").trim(),
    problem: String(formData.get("problem") ?? "").trim(),
  };

  if (Object.values(input).some((value) => !value)) {
    return { error: "กรุณากรอกข้อมูลให้ครบทุกช่อง" };
  }

  try {
    await createVehicle(input);
    return {};
  } catch {
    return { error: "บันทึกข้อมูลไม่สำเร็จ กรุณาตรวจสอบการเชื่อมต่อ API" };
  }
}
