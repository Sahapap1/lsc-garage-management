import { createBrowserRouter } from "react-router";
import RouteError from "./components/RouteError";
import DashboardLayout from "./components/layout/DashboardLayout";
import CheckInPage from "./pages/CheckInPage";
import DashboardPage from "./pages/DashboardPage";
import LoadingPage from "./pages/LoadingPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import RepairOrderPage from "./pages/RepairOrderPage";
import RepairOrdersPage from "./pages/RepairOrdersPage";
import UserEditPage from "./pages/UserEditPage";
import UsersPage from "./pages/UsersPage";
import VehicleHistoryPage from "./pages/VehicleHistoryPage";
import { dashboardLoader, loginAction, loginLoader, logoutAction } from "./routes/auth";
import { checkInAction } from "./routes/checkIn";
import { overviewLoader } from "./routes/dashboard";
import { userEditAction, userEditLoader, usersAction, usersLoader } from "./routes/users";
import { repairOrderAction, repairOrderLoader } from "./routes/repairOrder";
import { ordersLoader } from "./routes/repairOrders";
import { vehicleHistoryLoader } from "./routes/vehicles";

function FullScreenLoading() {
  return <LoadingPage fullScreen />;
}

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
    loader: loginLoader,
    action: loginAction,
    HydrateFallback: FullScreenLoading,
    ErrorBoundary: RouteError,
  },
  { path: "/logout", action: logoutAction, loader: logoutAction },
  {
    path: "/",
    Component: DashboardLayout,
    loader: dashboardLoader,
    HydrateFallback: FullScreenLoading,
    ErrorBoundary: RouteError,
    children: [
      {
        ErrorBoundary: RouteError,
        children: [
          { index: true, Component: DashboardPage, loader: overviewLoader },
          { path: "check-in", Component: CheckInPage, action: checkInAction },
          { path: "repair-orders", Component: RepairOrdersPage, loader: ordersLoader },
          { path: "repair-orders/:id", Component: RepairOrderPage, loader: repairOrderLoader, action: repairOrderAction },
          { path: "vehicles/:id", Component: VehicleHistoryPage, loader: vehicleHistoryLoader },
          { path: "users", Component: UsersPage, loader: usersLoader, action: usersAction },
          { path: "users/:id/edit", Component: UserEditPage, loader: userEditLoader, action: userEditAction },
          { path: "*", Component: NotFoundPage },
        ],
      },
    ],
  },
]);
