import { Outlet } from "react-router";
import { sampleCurrentUser } from "../../data/sampleData";
import Header from "./Header";
import Sidebar from "./Sidebar";

// TODO(team): a loader that sends signed-out users to /login, and the real signed-in user.
export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Header user={sampleCurrentUser} />
        <main className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
