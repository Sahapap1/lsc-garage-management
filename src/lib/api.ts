// Shared helper for json-server (`npm run server` → http://localhost:3000).
// Every loader and action talks to the API through these functions.
import {
  CLOSED_STATUSES,
  type Customer,
  type OrderRow,
  type PublicUser,
  type RepairOrder,
  type RepairStep,
  type User,
  type Vehicle,
} from "../types";

export const API_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:3000").replace(/\/+$/, "");

/** Thrown when json-server answers with a non-2xx status. */
export class ApiError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, `Cannot reach the API at ${API_URL}. Is \`npm run server\` running?`);
  }
  if (!res.ok) throw new ApiError(res.status, `${method} ${path} failed (${res.status} ${res.statusText})`);
  return (await res.json()) as T;
}

export const get = <T>(path: string) => request<T>("GET", path);
export const post = <T>(path: string, body: unknown) => request<T>("POST", path, body);
export const patch = <T>(path: string, body: unknown) => request<T>("PATCH", path, body);
export const del = <T = unknown>(path: string) => request<T>("DELETE", path);

/** GET one record, or null when it does not exist (404). */
export async function getOrNull<T>(path: string): Promise<T | null> {
  try {
    return await get<T>(path);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

// ---------------------------------------------------------------------------
// Collections
// Note: json-server turns query values like "0812345678" into numbers, so
// `?phone=0812345678` never matches. Lookups below filter on the client.
// ---------------------------------------------------------------------------

export const getUsers = () => get<User[]>("/users");
export const getCustomers = () => get<Customer[]>("/customers");
export const getVehicles = () => get<Vehicle[]>("/vehicles");
export const getRepairOrders = () => get<RepairOrder[]>("/repairOrders");
export const getRepairSteps = () => get<RepairStep[]>("/repairSteps");

/** Drops the password before a user leaves the API layer. */
export function toPublicUser({ password: _password, ...user }: User): PublicUser {
  return user;
}

export const getPublicUsers = async () => (await getUsers()).map(toPublicUser);

/** "081-234-5678" → "0812345678" */
export const normalizePhone = (phone: string) => phone.replace(/\D/g, "");

/** Plate numbers compare without spaces or dashes: "1กข 1234" matches "1กข-1234". */
export const plateKey = (plate: string) => plate.replace(/[\s-]/g, "");

export async function findCustomerByPhone(phone: string): Promise<Customer | null> {
  const digits = normalizePhone(phone);
  if (!digits) return null;
  return (await getCustomers()).find((c) => normalizePhone(c.phone) === digits) ?? null;
}

export async function findVehicleByPlate(plate: string): Promise<Vehicle | null> {
  const key = plateKey(plate);
  if (!key) return null;
  return (await getVehicles()).find((v) => plateKey(v.plateNumber) === key) ?? null;
}

export const isOpen = (order: RepairOrder) => !CLOSED_STATUSES.includes(order.status);

/** The vehicle's repair order that is not yet Delivered or Cancelled, if any. */
export async function findOpenOrderForVehicle(vehicleId: string): Promise<RepairOrder | null> {
  return (await getRepairOrders()).find((o) => o.vehicleId === vehicleId && isOpen(o)) ?? null;
}

// ---------------------------------------------------------------------------
// Joins
// ---------------------------------------------------------------------------

const newestFirst = (a: RepairOrder, b: RepairOrder) => b.receivedAt.localeCompare(a.receivedAt);

/** Attaches vehicle and customer to each order. Orders whose vehicle or customer is missing are skipped. */
export function joinOrderRows(orders: RepairOrder[], vehicles: Vehicle[], customers: Customer[]): OrderRow[] {
  const vehicleById = new Map(vehicles.map((v) => [v.id, v]));
  const customerById = new Map(customers.map((c) => [c.id, c]));
  return orders.flatMap((order) => {
    const vehicle = vehicleById.get(order.vehicleId);
    const customer = customerById.get(order.customerId);
    return vehicle && customer ? [{ ...order, vehicle, customer }] : [];
  });
}

/** Every repair order with its vehicle and customer, newest first. */
export async function getOrderRows(): Promise<OrderRow[]> {
  const [orders, vehicles, customers] = await Promise.all([getRepairOrders(), getVehicles(), getCustomers()]);
  return joinOrderRows(orders, vehicles, customers).sort(newestFirst);
}

/**
 * Repair orders whose vehicle plate contains `query`, searched by json-server:
 * GET /vehicles?plateNumber:contains=… then GET /repairOrders?vehicleId:in=…
 * An empty query returns every order. Newest first.
 */
export async function searchOrderRowsByPlate(query: string): Promise<OrderRow[]> {
  if (!query) return getOrderRows();
  const vehicles = await get<Vehicle[]>(`/vehicles?${new URLSearchParams({ "plateNumber:contains": query })}`);
  if (vehicles.length === 0) return [];
  const ids = vehicles.map((v) => v.id).join(",");
  const [orders, customers] = await Promise.all([
    get<RepairOrder[]>(`/repairOrders?${new URLSearchParams({ "vehicleId:in": ids })}`),
    getCustomers(),
  ]);
  return joinOrderRows(orders, vehicles, customers).sort(newestFirst);
}

/** One repair order with its vehicle, customer, steps (oldest first) and users; null when not found. */
export async function getOrderDetail(id: string) {
  const order = await getOrNull<RepairOrder>(`/repairOrders/${encodeURIComponent(id)}`);
  if (!order) return null;
  const [vehicle, customer, steps, users] = await Promise.all([
    get<Vehicle>(`/vehicles/${encodeURIComponent(order.vehicleId)}`),
    get<Customer>(`/customers/${encodeURIComponent(order.customerId)}`),
    getRepairSteps(),
    getPublicUsers(),
  ]);
  return {
    order,
    vehicle,
    customer,
    steps: steps.filter((s) => s.repairOrderId === order.id).sort((a, b) => a.startedAt.localeCompare(b.startedAt)),
    users,
  };
}

// ---------------------------------------------------------------------------
// Repair Order numbers
// ---------------------------------------------------------------------------

/** RO-0007 → 7; anything else → 0. */
const orderNumberValue = (number: string) => Number(/^RO-(\d+)$/.exec(number)?.[1] ?? 0);

export const formatOrderNumber = (n: number) => `RO-${String(n).padStart(4, "0")}`;

/** The number for the next repair order: one more than the highest RO-XXXX so far. */
export async function nextRepairOrderNumber(): Promise<string> {
  const orders = await getRepairOrders();
  const highest = orders.reduce((max, o) => Math.max(max, orderNumberValue(o.number)), 0);
  return formatOrderNumber(highest + 1);
}
