import { useState } from "react";
import {LayoutDashboard, CarFront, ClipboardList, Users, Wrench, Settings, Menu} from "lucide-react"

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");
  const [open, setOpen] = useState(false);

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Vehicles", icon: CarFront },
    { name: "Repair Orders", icon: ClipboardList },
    { name: "Customers", icon: Users },
    { name: "Mechanics", icon: Wrench },
    { name: "Settings", icon: Settings },
  ];

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-neutral-900 p-2 text-white lg:hidden"
      >
        <Menu size={20} />
      </button>

      <aside
        className={`
        fixed inset-y-0 left-0 z-40 flex w-64 flex-col
        bg-[#171717] p-5 text-white transition-transform
        lg:static lg:translate-x-0
        ${open ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-lg bg-orange-500 p-2">
            <Wrench size={22} />
          </div>
          <div>
            <h1 className="font-bold tracking-wide">LOS SANTOS</h1>
            <p className="text-xs tracking-[3px] text-orange-400">CUSTOMS</p>
          </div>
        </div>

        <p className="mb-3 text-xs text-neutral-500">WORKSPACE</p>

        <nav className="space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;
            const selected = active === item.name;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name);
                  setOpen(false);
                }}
                className={`
                  flex w-full items-center gap-3 rounded-xl
                  px-3 py-3 text-sm transition
                  ${
                    selected
                      ? "bg-orange-500 text-white"
                      : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                  }
                `}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

