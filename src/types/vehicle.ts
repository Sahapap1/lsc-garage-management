export type VehicleStatus = "รอตรวจสอบ" | "กำลังซ่อม" | "ซ่อมเสร็จ";

export type Vehicle = {
  id: string;
  customerName: string;
  phone: string;
  brand: string;
  model: string;
  plateNumber: string;
  problem: string;
  receivedAt: string;
  status: VehicleStatus;
};

export type CreateVehicleInput = Omit<
  Vehicle,
  "id" | "receivedAt" | "status"
>;
