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
import { usersAction, usersLoader } from "./routes/users";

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
      { index: true, Component: DashboardPage },
      { path: "check-in", Component: CheckInPage, action: checkInAction },
      { path: "repair-orders", Component: RepairOrdersPage },
      { path: "repair-orders/:id", Component: RepairOrderPage },
      { path: "vehicles/:id", Component: VehicleHistoryPage },
      { path: "users", Component: UsersPage, loader: usersLoader, action: usersAction },
    ],
  },
]);
