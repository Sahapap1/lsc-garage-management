// Action for /check-in: validate, find or create customer and vehicle, open a repair order.
import { data, redirect, type ActionFunctionArgs } from "react-router";
import {
  ApiError,
  findCustomerByPhone,
  findOpenOrderForVehicle,
  findVehicleByPlate,
  nextRepairOrderNumber,
  normalizePhone,
  patch,
  plateKey,
  post,
} from "../lib/api";
import { requireUser } from "../lib/auth";
import type { Customer, RepairOrder, RepairStep, Vehicle } from "../types";

export type CheckInField =
  | "customerName" | "phone" | "plateNumber" | "brand" | "model" | "year" | "problem" | "receivedAt";

export type CheckInActionData = {
  errors: Partial<Record<CheckInField, string>>;
  /** A problem that is not about one field, e.g. the API failed. */
  formError?: string;
};

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
/** Allow a little clock drift between "now" in the form and "now" here. */
const FUTURE_TOLERANCE_MS = 60 * 1000;

/** Thai mobile (06/08/09 + 8 digits) or landline (02–07 + 7 digits). */
export const isThaiPhone = (digits: string) => /^0[689]\d{8}$/.test(digits) || /^0[2-7]\d{7}$/.test(digits);

/** "1กข 1234" / "1กข1234" → "1กข-1234"; null when it is not a Thai plate. */
export function normalizePlate(input: string): string | null {
  const match = /^(\d{0,2}[ก-ฮ]{1,3})(\d{1,4})$/.exec(plateKey(input.trim()));
  return match ? `${match[1]}-${match[2]}` : null;
}

type Values = {
  customerName: string;
  phone: string;
  plateNumber: string;
  brand: string;
  model: string;
  year?: number;
  problem: string;
  receivedAt: string;
};

function validate(form: FormData, now = new Date()): { values?: Values; errors: CheckInActionData["errors"] } {
  const text = (name: CheckInField) => String(form.get(name) ?? "").trim();
  const errors: CheckInActionData["errors"] = {};

  const customerName = text("customerName");
  if (!customerName) errors.customerName = "Enter the customer's name.";
  else if (customerName.length > 100) errors.customerName = "Name must be 100 characters or fewer.";

  const phone = normalizePhone(text("phone"));
  if (!text("phone")) errors.phone = "Enter a phone number.";
  else if (!isThaiPhone(phone)) errors.phone = "Enter a Thai phone number, e.g. 081-234-5678 or 02-123-4567.";

  const plateNumber = normalizePlate(text("plateNumber"));
  if (!text("plateNumber")) errors.plateNumber = "Enter the plate number.";
  else if (!plateNumber) errors.plateNumber = "Enter a Thai plate number, e.g. 1กข-1234.";

  const brand = text("brand");
  if (!brand) errors.brand = "Enter the brand.";
  else if (brand.length > 50) errors.brand = "Brand must be 50 characters or fewer.";

  const model = text("model");
  if (!model) errors.model = "Enter the model.";
  else if (model.length > 50) errors.model = "Model must be 50 characters or fewer.";

  let year: number | undefined;
  const yearText = text("year");
  if (yearText) {
    year = Number(yearText);
    const maxYear = now.getFullYear() + 1;
    if (!Number.isInteger(year) || year < 1900 || year > maxYear) errors.year = `Enter a year between 1900 and ${maxYear}.`;
  }

  const problem = text("problem");
  if (!problem) errors.problem = "Describe the problem reported.";
  else if (problem.length > 1000) errors.problem = "Keep the problem to 1000 characters or fewer.";

  let receivedAt = "";
  const receivedText = text("receivedAt");
  const received = receivedText ? new Date(receivedText) : null;
  if (!received) errors.receivedAt = "Enter when the vehicle was received.";
  else if (Number.isNaN(received.getTime())) errors.receivedAt = "Enter a valid date and time.";
  else if (received.getTime() > now.getTime() + FUTURE_TOLERANCE_MS) errors.receivedAt = "Received time cannot be in the future.";
  else if (received.getTime() < now.getTime() - WEEK_MS) errors.receivedAt = "Received time can be at most one week ago.";
  else receivedAt = received.toISOString();

  if (Object.keys(errors).length > 0) return { errors };
  return {
    errors,
    values: { customerName, phone, plateNumber: plateNumber!, brand, model, year, problem, receivedAt },
  };
}

export async function checkInAction({ request }: ActionFunctionArgs) {
  const user = requireUser();
  const { values, errors } = validate(await request.formData());
  if (!values) return data<CheckInActionData>({ errors }, { status: 400 });

  try {
    return await openRepairOrder(values, user.id);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return data<CheckInActionData>({ errors: {}, formError: error.message }, { status: 502 });
  }
}

async function openRepairOrder(values: Values, userId: string) {

  // 1. Refuse a vehicle that is still in the garage (before creating anything).
  let vehicle = await findVehicleByPlate(values.plateNumber);
  if (vehicle) {
    const open = await findOpenOrderForVehicle(vehicle.id);
    if (open) {
      return data<CheckInActionData>(
        { errors: { plateNumber: `This vehicle already has an open repair order (${open.number}, ${open.status}).` } },
        { status: 409 },
      );
    }
  }

  // 2. Customer by phone, created when new.
  const customer =
    (await findCustomerByPhone(values.phone)) ??
    (await post<Customer>("/customers", { name: values.customerName, phone: values.phone }));

  // 3. Vehicle by plate, created when new; a returning vehicle moves to this customer if it changed hands.
  if (!vehicle) {
    vehicle = await post<Vehicle>("/vehicles", {
      customerId: customer.id,
      plateNumber: values.plateNumber,
      brand: values.brand,
      model: values.model,
      ...(values.year !== undefined && { year: values.year }),
    });
  } else if (vehicle.customerId !== customer.id) {
    vehicle = await patch<Vehicle>(`/vehicles/${vehicle.id}`, { customerId: customer.id });
  }

  // 4. Repair order + its check-in step.
  const order = await post<RepairOrder>("/repairOrders", {
    number: await nextRepairOrderNumber(),
    vehicleId: vehicle.id,
    customerId: customer.id,
    problem: values.problem,
    status: "Received",
    receivedAt: values.receivedAt,
    closedAt: null,
  } satisfies Omit<RepairOrder, "id">);

  await post<RepairStep>("/repairSteps", {
    repairOrderId: order.id,
    kind: "check-in",
    startedAt: values.receivedAt,
    endedAt: values.receivedAt,
    startedBy: userId,
    endedBy: userId,
    note: null,
  } satisfies Omit<RepairStep, "id">);

  return redirect(`/repair-orders/${order.id}`);
}
