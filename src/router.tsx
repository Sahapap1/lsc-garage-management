import { createBrowserRouter } from "react-router";
import DashboardPageDemo from "./DashboardPageDemo";

export const router = createBrowserRouter([
  { path: "/", element: <DashboardPageDemo /> },
]);
