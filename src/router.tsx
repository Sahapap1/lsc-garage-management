import { createBrowserRouter } from "react-router";
import DashboardPageDemo from "./DashboardPageDemo";
import DashboardLayout from "./components/layout/DashboardLayout";
import VehicleIntakePage from "./pages/VehicleIntakePage";
import { vehicleIntakeAction } from "./actions/vehicleIntakeAction";
import { vehicleIntakeLoader } from "./loaders/vehicleIntakeLoader";

export const router = createBrowserRouter([
  {
    element: <DashboardLayout />,
    children: [
      { index: true, Component: DashboardPageDemo },
      {
        path: "admin/vehicle-intake",
        Component: VehicleIntakePage,
        loader: vehicleIntakeLoader,
        action: vehicleIntakeAction,
      },
    ],
  },
]);
