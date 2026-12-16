import type { LoaderFunctionArgs } from "react-router";
import { searchOrderRowsByPlate } from "../lib/api";

/** /repair-orders?q=<plate>: json-server does the plate search. Status filtering stays on the page. */
export async function ordersLoader({ request }: LoaderFunctionArgs) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  const orders = await searchOrderRowsByPlate(query);
  return { orders, query };
}
