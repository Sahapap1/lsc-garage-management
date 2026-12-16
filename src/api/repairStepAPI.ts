import type { RepairStep } from "../types";
import { request } from "./client";

export function getRepairSteps() {
  return request<RepairStep[]>("/repairSteps");
}

export function createRepairStep(step: Omit<RepairStep, "id">) {
  return request<RepairStep>("/repairSteps", {
    method: "POST",
    body: JSON.stringify(step),
  });
}

export function updateRepairStep(id: string, changes: Partial<Omit<RepairStep, "id">>) {
  return request<RepairStep>(`/repairSteps/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}
