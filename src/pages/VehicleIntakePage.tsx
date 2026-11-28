import {
  Form,
  Link,
  useActionData,
  useLoaderData,
  useNavigation,
} from "react-router";
import type { VehicleIntakeActionData } from "../actions/vehicleIntakeAction";
import type { Vehicle } from "../types/vehicle";

type LoaderData = { vehicles: Vehicle[] };

export default function VehicleIntakePage() {
  const { vehicles } = useLoaderData() as LoaderData;
  const actionData = useActionData() as VehicleIntakeActionData | undefined;
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">รับรถเข้าซ่อม</h1>
          <p className="mt-1 text-sm text-neutral-500">
            บันทึกข้อมูลลูกค้า รถ และอาการเบื้องต้น
          </p>
        </div>
        <Link
          to="/"
          className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
        >
          ← กลับหน้าโฮม
        </Link>
      </header>

      <Form
        method="post"
        className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
      >
        <h2 className="font-semibold">ข้อมูลรับรถ</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1 text-sm">
            <span className="block">ชื่อลูกค้า</span>
            <input required name="customerName" className="w-full rounded-lg border px-3 py-2" />
          </label>
          <label className="space-y-1 text-sm">
            <span className="block">เบอร์โทรศัพท์</span>
            <input required name="phone" type="tel" className="w-full rounded-lg border px-3 py-2" />
          </label>
          <label className="space-y-1 text-sm">
            <span className="block">ยี่ห้อรถ</span>
            <input required name="brand" className="w-full rounded-lg border px-3 py-2" />
          </label>
          <label className="space-y-1 text-sm">
            <span className="block">รุ่นรถ</span>
            <input required name="model" className="w-full rounded-lg border px-3 py-2" />
          </label>
          <label className="space-y-1 text-sm">
            <span className="block">ทะเบียนรถ</span>
            <input required name="plateNumber" className="w-full rounded-lg border px-3 py-2" />
          </label>
          <label className="space-y-1 text-sm sm:col-span-2">
            <span className="block">อาการเบื้องต้น</span>
            <textarea required name="problem" rows={3} className="w-full rounded-lg border px-3 py-2" />
          </label>
        </div>

        {actionData?.error && (
          <p role="alert" className="text-sm text-red-600">{actionData.error}</p>
        )}
        {!actionData?.error && navigation.state === "idle" && actionData && (
          <p role="status" className="text-sm text-green-700">บันทึกรับรถเรียบร้อยแล้ว</p>
        )}

        <button
          disabled={isSubmitting}
          className="rounded-lg bg-orange-500 px-5 py-2.5 font-medium text-white hover:bg-orange-600 disabled:opacity-60"
        >
          {isSubmitting ? "กำลังบันทึก..." : "บันทึกรับรถ"}
        </button>
      </Form>

      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 font-semibold">รายการรถที่รับเข้า</h2>
        {vehicles.length === 0 ? (
          <p className="text-sm text-neutral-500">ยังไม่มีรายการรับรถ</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b text-neutral-500">
                <tr>
                  <th className="pb-3">ทะเบียน</th>
                  <th className="pb-3">รถ</th>
                  <th className="pb-3">ลูกค้า</th>
                  <th className="pb-3">เบอร์โทร</th>
                  <th className="pb-3">อาการ</th>
                  <th className="pb-3">สถานะ</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((vehicle) => (
                  <tr key={vehicle.id} className="border-b border-neutral-100">
                    <td className="py-3 font-medium">{vehicle.plateNumber}</td>
                    <td className="py-3">{vehicle.brand} {vehicle.model}</td>
                    <td className="py-3">{vehicle.customerName}</td>
                    <td className="py-3">{vehicle.phone}</td>
                    <td className="py-3">{vehicle.problem}</td>
                    <td className="py-3">{vehicle.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
