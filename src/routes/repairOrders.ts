import type { LoaderFunctionArgs } from "react-router";
import { searchOrderRowsByPlate } from "../api/repairOrderAPI";
import { withDelay } from "../lib/delay";

export function ordersLoader({ request }: LoaderFunctionArgs) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  return { orders: withDelay(() => searchOrderRowsByPlate(query)), query };
}
