import { useRef, useState, type ReactNode } from "react";
import { Form, Link, useActionData, useNavigation } from "react-router";
import PageHeader from "../components/PageHeader";
import {
  Button, Card, CardContent, CardFooter, CardHeader, CardTitle, DateTimeInput, ErrorMessage, Input, Textarea, buttonVariants,
} from "../components/ui";
import { findCustomerByPhone, findOpenOrderForVehicle, findVehicleByPlate, normalizePhone } from "../lib/api";
import type { CheckInActionData } from "../routes/checkIn";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

// action: checkInAction (src/routes/checkIn.ts) validates, finds or creates the customer (by phone)
// and vehicle (by plate), refuses a vehicle with an open repair order, creates the repair order
// ("Received") with its "check-in" step, then redirects to /repair-orders/:id.
export default function CheckInPage() {
  const result = useActionData<CheckInActionData>();
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting" && navigation.formAction === "/check-in";
  const errors = result?.errors ?? {};

  // Fixed for this visit: the picker's default and its allowed range.
  const [now] = useState(() => new Date());

  // (Extra) Fill in a returning customer's name and a known vehicle from what is on record.
  const nameRef = useRef<HTMLInputElement>(null);
  const brandRef = useRef<HTMLInputElement>(null);
  const modelRef = useRef<HTMLInputElement>(null);
  const yearRef = useRef<HTMLInputElement>(null);
  const [phoneHint, setPhoneHint] = useState<ReactNode>(null);
  const [plateHint, setPlateHint] = useState<ReactNode>(null);

  async function lookUpCustomer(phone: string) {
    setPhoneHint(null);
    if (normalizePhone(phone).length < 9) return;
    try {
      const customer = await findCustomerByPhone(phone);
      if (!customer) return setPhoneHint("New customer: a record will be created.");
      if (nameRef.current && !nameRef.current.value.trim()) nameRef.current.value = customer.name;
      setPhoneHint(<>Returning customer: <strong>{customer.name}</strong></>);
    } catch {
      // The lookup is only a convenience; the action checks again.
    }
  }

  async function lookUpVehicle(plate: string) {
    setPlateHint(null);
    if (!plate.trim()) return;
    try {
      const vehicle = await findVehicleByPlate(plate);
      if (!vehicle) return setPlateHint("New vehicle: a record will be created.");
      const fill = (input: HTMLInputElement | null, value: string | number | undefined) => {
        if (input && !input.value.trim() && value !== undefined) input.value = String(value);
      };
      fill(brandRef.current, vehicle.brand);
      fill(modelRef.current, vehicle.model);
      fill(yearRef.current, vehicle.year);
      const open = await findOpenOrderForVehicle(vehicle.id);
      setPlateHint(
        open
          ? <span className="text-danger">Already in the garage: {open.number} ({open.status}).</span>
          : <>Known vehicle: <strong>{vehicle.brand} {vehicle.model}</strong></>,
      );
    } catch {
      // See lookUpCustomer.
    }
  }

  return (
    <>
      <PageHeader title="Vehicle Check-in" description="Record the customer, the vehicle and the problem. This opens a new repair order." />
      <Form method="post" noValidate className="max-w-3xl">
        <Card>
          {result?.formError && (
            <CardContent className="pb-0">
              <ErrorMessage title="Could not save the check-in" message={result.formError} />
            </CardContent>
          )}
          <CardHeader><CardTitle>Customer</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Input label="Name" name="customerName" ref={nameRef} error={errors.customerName} required />
            <Input
              label="Phone" name="phone" type="tel" inputMode="tel" required
              hint={phoneHint ?? "A returning customer is found by phone number."}
              error={errors.phone}
              onBlur={(e) => lookUpCustomer(e.currentTarget.value)}
            />
          </CardContent>

          <CardHeader className="pt-2"><CardTitle>Vehicle</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <Input
              label="Plate number" name="plateNumber" required wrapperClassName="sm:col-span-3"
              hint={plateHint ?? "e.g. 1กข-1234"}
              error={errors.plateNumber}
              onBlur={(e) => lookUpVehicle(e.currentTarget.value)}
            />
            <Input label="Brand" name="brand" ref={brandRef} error={errors.brand} required />
            <Input label="Model" name="model" ref={modelRef} error={errors.model} required />
            <Input label="Year" name="year" type="number" inputMode="numeric" ref={yearRef} hint="Optional" error={errors.year} />
          </CardContent>

          <CardHeader className="pt-2"><CardTitle>Repair</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <Textarea label="Problem reported" name="problem" rows={3} error={errors.problem} required />
            <DateTimeInput
              label="Received at" name="receivedAt" hint="Up to one week in the past." required wrapperClassName="sm:max-w-xs"
              defaultValue={now} min={new Date(now.getTime() - WEEK_MS)} max={now}
              error={errors.receivedAt}
            />
          </CardContent>

          <CardFooter className="justify-end">
            <Link to="/" className={buttonVariants({ variant: "ghost" })}>Cancel</Link>
            <Button type="submit" loading={submitting}>Check in &amp; open repair order</Button>
          </CardFooter>
        </Card>
      </Form>
    </>
  );
}
