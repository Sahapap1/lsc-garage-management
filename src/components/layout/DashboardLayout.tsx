import { useEffect, useState } from "react";
import { Outlet, useLoaderData, useLocation } from "react-router";
import type { dashboardLoader } from "../../routes/auth";
import Header from "./Header";
import Sidebar from "./Sidebar";

// loader: dashboardLoader (src/routes/auth.ts) sends signed-out users to /login.
export default function DashboardLayout() {
  const { user } = useLoaderData<typeof dashboardLoader>();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu after moving to another page.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  // Escape closes it too.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="min-w-0 flex-1">
        <Header user={user} menuOpen={menuOpen} onMenuClick={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
