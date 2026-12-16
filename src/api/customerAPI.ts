import { normalizePhone } from "../lib/normalize";
import type { Customer } from "../types";
import { request } from "./client";

export function getCustomers() {
  return request<Customer[]>("/customers");
}

export function getCustomer(id: string) {
  return request<Customer>(`/customers/${encodeURIComponent(id)}`);
}

export function createCustomer(customer: Omit<Customer, "id">) {
  return request<Customer>("/customers", {
    method: "POST",
    body: JSON.stringify(customer),
  });
}

export async function findCustomerByPhone(phone: string) {
  const digits = normalizePhone(phone);
  if (!digits) return null;
  const customers = await getCustomers();
  return customers.find((c) => normalizePhone(c.phone) === digits) ?? null;
}
