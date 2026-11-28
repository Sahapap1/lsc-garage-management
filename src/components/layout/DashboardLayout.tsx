import { Outlet } from "react-router";

import Header from "./Header";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  return (
    <>
      <div className="min-h-screen bg-[#F5F5F4] lg:flex">
        <Sidebar />

        <main className="min-w-0 flex-1">
          <Header />

          <div className="space-y-6 p-5 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
}
