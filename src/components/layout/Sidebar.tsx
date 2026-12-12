import { CarFront, ClipboardList, LayoutDashboard, LogOut, PlusCircle, Users, type LucideIcon } from "lucide-react";
import { Form, NavLink } from "react-router";
import type { PublicUser } from "../../types";
import { cn } from "../ui";

const NAV: { to: string; label: string; icon: LucideIcon; end?: boolean; ownerOnly?: boolean }[] = [
  { to: "/", label: "Garage Overview", icon: LayoutDashboard, end: true },
  { to: "/check-in", label: "Vehicle Check-in", icon: PlusCircle },
  { to: "/repair-orders", label: "Repair Orders", icon: ClipboardList },
  { to: "/users", label: "Users", icon: Users, ownerOnly: true },
];

type Props = { user: PublicUser };

export default function Sidebar({ user }: Props) {
  const items = NAV.filter((item) => !item.ownerOnly || user.role === "owner");
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-surface-raised p-5 lg:flex">
      <div className="mb-9 px-1">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-accent text-highlight shadow-glow">
            <CarFront className="size-5" />
          </span>
          <div>
            <p className="leading-tight font-bold tracking-tight">Los Santos <span className="text-accent-text">Customs</span></p>
            <p className="text-xs text-ink-muted">Garage · Repair tracking</p>
          </div>
        </div>
      </div>
      <nav aria-label="Main" className="flex-1">
        <ul className="space-y-1.5">
          {items.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    "relative flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm transition-colors",
                    isActive
                      ? "bg-accent-soft font-semibold text-accent-text before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-full before:bg-accent"
                      : "text-ink-muted hover:bg-surface-sunken hover:text-ink",
                  )
                }
              >
                <Icon className="size-4.5" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {/* The /logout action clears the signed-in user, then redirects to /login. */}
      <Form method="post" action="/logout">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm text-ink-muted transition-colors hover:bg-danger-soft hover:text-danger"
        >
          <LogOut className="size-4.5" />
          Log out
        </button>
      </Form>
    </aside>
  );
}
