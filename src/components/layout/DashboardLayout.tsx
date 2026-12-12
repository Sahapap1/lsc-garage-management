import { Outlet, useLoaderData } from "react-router";
import type { dashboardLoader } from "../../routes/auth";
import Header from "./Header";
import Sidebar from "./Sidebar";

// loader: dashboardLoader (src/routes/auth.ts) sends signed-out users to /login.
export default function DashboardLayout() {
  const { user } = useLoaderData<typeof dashboardLoader>();
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} />
      <div className="min-w-0 flex-1">
        <Header user={user} />
        <main className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
