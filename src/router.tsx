import { createBrowserRouter } from "react-router";
import RouteError from "./components/RouteError";
import DashboardLayout from "./components/layout/DashboardLayout";
import CheckInPage from "./pages/CheckInPage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import RepairOrderPage from "./pages/RepairOrderPage";
import RepairOrdersPage from "./pages/RepairOrdersPage";
import UsersPage from "./pages/UsersPage";
import VehicleHistoryPage from "./pages/VehicleHistoryPage";
import { dashboardLoader, loginAction, loginLoader, logoutAction } from "./routes/auth";
import { checkInAction } from "./routes/checkIn";
import { overviewLoader } from "./routes/dashboard";
import { usersAction, usersLoader } from "./routes/users";
import { repairOrderAction, repairOrderLoader } from "./routes/repairOrder";
import { ordersLoader } from "./routes/repairOrders";
import { vehicleHistoryLoader } from "./routes/vehicles";

// Loaders and actions live in src/routes/*.ts (one file per area) and are wired up here.
// Guard a page with requireUser() / requireOwner() from src/lib/auth.ts.
export const router = createBrowserRouter([
  { path: "/login", Component: LoginPage, loader: loginLoader, action: loginAction, ErrorBoundary: RouteError },
  { path: "/logout", action: logoutAction, loader: logoutAction },
  {
    path: "/",
    Component: DashboardLayout,
    loader: dashboardLoader,
    ErrorBoundary: RouteError,
    children: [
      { index: true, Component: DashboardPage, loader: overviewLoader },
      { path: "check-in", Component: CheckInPage, action: checkInAction },
      { path: "repair-orders", Component: RepairOrdersPage, loader: ordersLoader },
      { path: "repair-orders/:id", Component: RepairOrderPage, loader: repairOrderLoader, action: repairOrderAction },
      { path: "vehicles/:id", Component: VehicleHistoryPage, loader: vehicleHistoryLoader },
      { path: "users", Component: UsersPage, loader: usersLoader, action: usersAction },
    ],
  },
]);
