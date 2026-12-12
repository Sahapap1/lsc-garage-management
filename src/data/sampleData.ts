// Sample data for the page templates: a snapshot of db.json, already joined
// and counted so the templates need no logic.
// TODO(team): replace each use with data from a route loader (json-server, see src/lib/api.ts).
// Delete this file once no page imports it.
import type { Customer, OrderRow, RepairOrder, RepairOrderStatus, RepairStep, User, Vehicle } from "../types";

/** @deprecated Import `OrderRow` from "../types" instead. */
export type { OrderRow };

export const sampleCurrentUser: Omit<User, "password"> = {
  "id": "u1",
  "username": "owner",
  "name": "Alex Carter",
  "role": "owner"
};

export const sampleUsers: Omit<User, "password">[] = [
  {
    "id": "u1",
    "username": "owner",
    "name": "Alex Carter",
    "role": "owner"
  },
  {
    "id": "u2",
    "username": "staff",
    "name": "Somchai Jaidee",
    "role": "staff"
  },
  {
    "id": "u3",
    "username": "mina",
    "name": "Mina Park",
    "role": "staff"
  }
];

/** Garage Overview numbers. */
export const sampleStats: { inGarage: number; byStatus: Record<RepairOrderStatus, number> } = {
  "inGarage": 5,
  "byStatus": {
    "Received": 1,
    "Inspecting": 2,
    "Repairing": 1,
    "Completed": 1,
    "Delivered": 1,
    "Cancelled": 1
  }
};

/** Every repair order, newest first. */
export const sampleOrderRows: OrderRow[] = [
  {
    "id": "r5",
    "number": "RO-0005",
    "vehicleId": "v4",
    "customerId": "c4",
    "problem": "Battery drains overnight",
    "status": "Received",
    "receivedAt": "2026-12-10T19:02:59.010Z",
    "closedAt": null,
    "vehicle": {
      "id": "v4",
      "customerId": "c4",
      "plateNumber": "4งจ-3456",
      "brand": "Nissan",
      "model": "Almera",
      "year": 2022
    },
    "customer": {
      "id": "c4",
      "name": "Lamar Davis",
      "phone": "0623334455"
    }
  },
  {
    "id": "r4",
    "number": "RO-0004",
    "vehicleId": "v3",
    "customerId": "c3",
    "problem": "Car pulls to the left",
    "status": "Inspecting",
    "receivedAt": "2026-12-10T14:32:59.010Z",
    "closedAt": null,
    "vehicle": {
      "id": "v3",
      "customerId": "c3",
      "plateNumber": "3คง-9012",
      "brand": "Mazda",
      "model": "3",
      "year": 2020
    },
    "customer": {
      "id": "c3",
      "name": "Trevor Philips",
      "phone": "0654443322"
    }
  },
  {
    "id": "r7",
    "number": "RO-0007",
    "vehicleId": "v6",
    "customerId": "c1",
    "problem": "Rear bumper scratch",
    "status": "Inspecting",
    "receivedAt": "2026-12-09T18:32:59.010Z",
    "closedAt": null,
    "vehicle": {
      "id": "v6",
      "customerId": "c1",
      "plateNumber": "6ฉช-2468",
      "brand": "Ford",
      "model": "Ranger",
      "year": 2023
    },
    "customer": {
      "id": "c1",
      "name": "Franklin Clinton",
      "phone": "0812345678"
    }
  },
  {
    "id": "r3",
    "number": "RO-0003",
    "vehicleId": "v1",
    "customerId": "c1",
    "problem": "Engine warning light on",
    "status": "Repairing",
    "receivedAt": "2026-12-08T16:32:59.010Z",
    "closedAt": null,
    "vehicle": {
      "id": "v1",
      "customerId": "c1",
      "plateNumber": "1กข-1234",
      "brand": "Toyota",
      "model": "Camry",
      "year": 2021
    },
    "customer": {
      "id": "c1",
      "name": "Franklin Clinton",
      "phone": "0812345678"
    }
  },
  {
    "id": "r6",
    "number": "RO-0006",
    "vehicleId": "v5",
    "customerId": "c5",
    "problem": "Clutch slipping",
    "status": "Completed",
    "receivedAt": "2026-12-07T12:32:59.010Z",
    "closedAt": null,
    "vehicle": {
      "id": "v5",
      "customerId": "c5",
      "plateNumber": "5จฉ-7890",
      "brand": "Isuzu",
      "model": "D-Max",
      "year": 2018
    },
    "customer": {
      "id": "c5",
      "name": "วิชัย ทองดี",
      "phone": "0901112233"
    }
  },
  {
    "id": "r2",
    "number": "RO-0002",
    "vehicleId": "v2",
    "customerId": "c2",
    "problem": "Air conditioning not cold",
    "status": "Cancelled",
    "receivedAt": "2026-12-02T12:32:59.010Z",
    "closedAt": "2026-12-02T22:32:59.010Z",
    "cancelReason": "Customer decided to repair elsewhere.",
    "vehicle": {
      "id": "v2",
      "customerId": "c2",
      "plateNumber": "2ขค-5678",
      "brand": "Honda",
      "model": "Civic",
      "year": 2019
    },
    "customer": {
      "id": "c2",
      "name": "สมศรี ใจงาม",
      "phone": "0898765432"
    }
  },
  {
    "id": "r1",
    "number": "RO-0001",
    "vehicleId": "v1",
    "customerId": "c1",
    "problem": "Squeaking noise when braking",
    "status": "Delivered",
    "receivedAt": "2026-11-26T16:32:59.010Z",
    "closedAt": "2026-11-28T08:32:59.010Z",
    "vehicle": {
      "id": "v1",
      "customerId": "c1",
      "plateNumber": "1กข-1234",
      "brand": "Toyota",
      "model": "Camry",
      "year": 2021
    },
    "customer": {
      "id": "c1",
      "name": "Franklin Clinton",
      "phone": "0812345678"
    }
  }
];

/** Open repair orders only: the vehicles in the garage. */
export const sampleInGarageRows: OrderRow[] = sampleOrderRows.filter((r) => r.closedAt === null);

/** One repair order with everything its page shows (RO-0003, Repairing). */
export const sampleOrderDetail: { order: RepairOrder; vehicle: Vehicle; customer: Customer; steps: RepairStep[] } = {
  "order": {
    "id": "r3",
    "number": "RO-0003",
    "vehicleId": "v1",
    "customerId": "c1",
    "problem": "Engine warning light on",
    "status": "Repairing",
    "receivedAt": "2026-12-08T16:32:59.010Z",
    "closedAt": null
  },
  "vehicle": {
    "id": "v1",
    "customerId": "c1",
    "plateNumber": "1กข-1234",
    "brand": "Toyota",
    "model": "Camry",
    "year": 2021
  },
  "customer": {
    "id": "c1",
    "name": "Franklin Clinton",
    "phone": "0812345678"
  },
  "steps": [
    {
      "id": "s8",
      "repairOrderId": "r3",
      "kind": "check-in",
      "startedAt": "2026-12-08T16:32:59.010Z",
      "endedAt": "2026-12-08T16:32:59.010Z",
      "startedBy": "u2",
      "endedBy": "u2",
      "note": null
    },
    {
      "id": "s9",
      "repairOrderId": "r3",
      "kind": "inspection",
      "startedAt": "2026-12-08T18:32:59.010Z",
      "endedAt": "2026-12-08T22:32:59.010Z",
      "startedBy": "u2",
      "endedBy": "u3",
      "note": "Faulty oxygen sensor (code P0135)."
    },
    {
      "id": "s10",
      "repairOrderId": "r3",
      "kind": "repair",
      "startedAt": "2026-12-09T14:32:59.010Z",
      "endedAt": null,
      "startedBy": "u3",
      "endedBy": null,
      "note": null
    }
  ]
};

/** One vehicle's repair history (1กข-1234). */
export const sampleVehicleHistory: {
  vehicle: Vehicle;
  customer: Customer;
  orders: { order: RepairOrder; steps: RepairStep[] }[];
} = {
  "vehicle": {
    "id": "v1",
    "customerId": "c1",
    "plateNumber": "1กข-1234",
    "brand": "Toyota",
    "model": "Camry",
    "year": 2021
  },
  "customer": {
    "id": "c1",
    "name": "Franklin Clinton",
    "phone": "0812345678"
  },
  "orders": [
    {
      "order": {
        "id": "r3",
        "number": "RO-0003",
        "vehicleId": "v1",
        "customerId": "c1",
        "problem": "Engine warning light on",
        "status": "Repairing",
        "receivedAt": "2026-12-08T16:32:59.010Z",
        "closedAt": null
      },
      "steps": [
        {
          "id": "s8",
          "repairOrderId": "r3",
          "kind": "check-in",
          "startedAt": "2026-12-08T16:32:59.010Z",
          "endedAt": "2026-12-08T16:32:59.010Z",
          "startedBy": "u2",
          "endedBy": "u2",
          "note": null
        },
        {
          "id": "s9",
          "repairOrderId": "r3",
          "kind": "inspection",
          "startedAt": "2026-12-08T18:32:59.010Z",
          "endedAt": "2026-12-08T22:32:59.010Z",
          "startedBy": "u2",
          "endedBy": "u3",
          "note": "Faulty oxygen sensor (code P0135)."
        },
        {
          "id": "s10",
          "repairOrderId": "r3",
          "kind": "repair",
          "startedAt": "2026-12-09T14:32:59.010Z",
          "endedAt": null,
          "startedBy": "u3",
          "endedBy": null,
          "note": null
        }
      ]
    },
    {
      "order": {
        "id": "r1",
        "number": "RO-0001",
        "vehicleId": "v1",
        "customerId": "c1",
        "problem": "Squeaking noise when braking",
        "status": "Delivered",
        "receivedAt": "2026-11-26T16:32:59.010Z",
        "closedAt": "2026-11-28T08:32:59.010Z"
      },
      "steps": [
        {
          "id": "s1",
          "repairOrderId": "r1",
          "kind": "check-in",
          "startedAt": "2026-11-26T16:32:59.010Z",
          "endedAt": "2026-11-26T16:32:59.010Z",
          "startedBy": "u2",
          "endedBy": "u2",
          "note": null
        },
        {
          "id": "s2",
          "repairOrderId": "r1",
          "kind": "inspection",
          "startedAt": "2026-11-26T18:32:59.010Z",
          "endedAt": "2026-11-26T21:32:59.010Z",
          "startedBy": "u2",
          "endedBy": "u3",
          "note": "Worn front brake pads and low brake fluid."
        },
        {
          "id": "s3",
          "repairOrderId": "r1",
          "kind": "repair",
          "startedAt": "2026-11-27T02:32:59.010Z",
          "endedAt": "2026-11-27T22:32:59.010Z",
          "startedBy": "u3",
          "endedBy": "u3",
          "note": "Replaced front pads, flushed brake fluid, road-tested."
        },
        {
          "id": "s4",
          "repairOrderId": "r1",
          "kind": "delivery",
          "startedAt": "2026-11-28T08:32:59.010Z",
          "endedAt": "2026-11-28T08:32:59.010Z",
          "startedBy": "u1",
          "endedBy": "u1",
          "note": "Customer collected the vehicle."
        }
      ]
    }
  ]
};
