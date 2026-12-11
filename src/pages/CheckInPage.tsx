import { Link } from "react-router";
import PageHeader from "../components/PageHeader";
import {
  Button, Card, CardContent, CardFooter, CardHeader, CardTitle, DateTimeInput, Input, Textarea, buttonVariants,
} from "../components/ui";

// TODO(team): action — validate the form (name, Thai phone, plate, brand, model, year, problem,
// received time not in the future), find or create the customer (by phone) and vehicle (by plate),
// refuse a vehicle that already has an open repair order, create the repair order (status
// "Received") and its "check-in" repair step, then redirect to /repair-orders/:id.
export default function CheckInPage() {
  return (
    <>
      <PageHeader title="Vehicle Check-in" description="Record the customer, the vehicle and the problem. This opens a new repair order." />
      <form method="post" noValidate className="max-w-3xl">
        <Card>
          <CardHeader><CardTitle>Customer</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <Input label="Name" name="customerName" required />
            <Input label="Phone" name="phone" type="tel" inputMode="tel" hint="A returning customer is found by phone number." required />
          </CardContent>

          <CardHeader className="pt-2"><CardTitle>Vehicle</CardTitle></CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <Input label="Plate number" name="plateNumber" hint="e.g. 1กข-1234" required wrapperClassName="sm:col-span-3" />
            <Input label="Brand" name="brand" required />
            <Input label="Model" name="model" required />
            <Input label="Year" name="year" type="number" inputMode="numeric" hint="Optional" />
          </CardContent>

          <CardHeader className="pt-2"><CardTitle>Repair</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <Textarea label="Problem reported" name="problem" rows={3} required />
            <DateTimeInput label="Received at" name="receivedAt" hint="Up to one week in the past." required wrapperClassName="sm:max-w-xs" />
          </CardContent>

          <CardFooter className="justify-end">
            <Link to="/" className={buttonVariants({ variant: "ghost" })}>Cancel</Link>
            <Button type="submit">Check in &amp; open repair order</Button>
          </CardFooter>
        </Card>
      </form>
    </>
  );
}
