import { getOrderRows } from "../api/repairOrderAPI";
import { requireUser } from "../lib/auth";
import { withDelay } from "../lib/delay";
import { isOpen } from "../lib/workflow";
import { REPAIR_ORDER_STATUSES, type RepairOrderStatus } from "../types";

async function loadOverview() {
  const rows = await getOrderRows();

  const byStatus = Object.fromEntries(REPAIR_ORDER_STATUSES.map((s) => [s, 0])) as Record<RepairOrderStatus, number>;
  for (const row of rows) byStatus[row.status] += 1;

  const inGarage = rows.filter(isOpen).sort((a, b) => a.receivedAt.localeCompare(b.receivedAt));

  return { stats: { inGarage: inGarage.length, byStatus }, inGarage };
}

export function overviewLoader() {
  requireUser();
  return { overview: withDelay(loadOverview) };
}
