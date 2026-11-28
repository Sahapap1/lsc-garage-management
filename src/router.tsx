import { createBrowserRouter, Navigate } from "react-router";
import DashboardPageDemo from "./DashboardPageDemo";
import DashboardLayout from "./components/layout/DashboardLayout";

export const router = createBrowserRouter([
  {
    element: <DashboardLayout />,
    children: [{ index: true, Component: DashboardPageDemo }],
  },
]);
