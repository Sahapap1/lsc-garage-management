import { useEffect } from "react";
import { Outlet, useLoaderData, useLocation } from "react-router";
import { AppProvider, useApp, useAppDispatch } from "../../context/AppContext";
import type { dashboardLoader } from "../../routes/auth";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function DashboardLayout() {
  const { user } = useLoaderData<typeof dashboardLoader>();

  return (
    <AppProvider user={user}>
      <LayoutContent />
    </AppProvider>
  );
}

function LayoutContent() {
  const { menuOpen } = useApp();
  const dispatch = useAppDispatch();
  const { pathname } = useLocation();

  useEffect(() => {
    dispatch({ type: "menuClosed" });
  }, [pathname, dispatch]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dispatch({ type: "menuClosed" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, dispatch]);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Header />
        <main className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
