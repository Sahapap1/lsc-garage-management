// Loader for "/" (Garage Overview): counts by status and every vehicle still in the garage.
import { getOrderRows, isOpen } from "../lib/api";
import { requireUser } from "../lib/auth";
import { REPAIR_ORDER_STATUSES, type RepairOrderStatus } from "../types";

export async function overviewLoader() {
  requireUser();
  const rows = await getOrderRows();

  const byStatus = Object.fromEntries(REPAIR_ORDER_STATUSES.map((s) => [s, 0])) as Record<RepairOrderStatus, number>;
  for (const row of rows) byStatus[row.status] += 1;

  // Open orders, longest in the garage first.
  const inGarage = rows.filter(isOpen).sort((a, b) => a.receivedAt.localeCompare(b.receivedAt));

  return { stats: { inGarage: inGarage.length, byStatus }, inGarage };
}
