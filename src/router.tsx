import { createBrowserRouter } from "react-router";
import DashboardLayout from "./components/layout/DashboardLayout";
import CheckInPage from "./pages/CheckInPage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import RepairOrderPage from "./pages/RepairOrderPage";
import RepairOrdersPage from "./pages/RepairOrdersPage";
import UsersPage from "./pages/UsersPage";
import VehicleHistoryPage from "./pages/VehicleHistoryPage";

// Templates only: add each route's loader / action here as the team builds them.
export const router = createBrowserRouter([
  { path: "/login", Component: LoginPage },
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "check-in", Component: CheckInPage },
      { path: "repair-orders", Component: RepairOrdersPage },
      { path: "repair-orders/:id", Component: RepairOrderPage },
      { path: "vehicles/:id", Component: VehicleHistoryPage },
      { path: "users", Component: UsersPage },
    ],
  },
]);
