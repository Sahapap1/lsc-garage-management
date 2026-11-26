
import {
  LayoutDashboard, CarFront, ClipboardList,
  Users, Wrench, Settings, Bell, Search,
  Plus, ArrowUpRight, Clock, CheckCircle2,
  AlertCircle, MoreHorizontal, Menu, CalendarDays
} from "lucide-react";

import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell
} from "recharts";

import Header from './components/layout/Header'

import { useState } from "react";

// ---------- Types ----------

type RepairStatus =
  | "Inspecting"
  | "In Progress"
  | "Waiting Parts"
  | "Completed";

type Vehicle = {
  id: string;
  name: string;
  plate: string;
  owner: string;
  status: RepairStatus;
  mechanic: string;
  receivedAt: string;
};

// ---------- Mock Data ----------

const vehicles: Vehicle[] = [
  {
    id: "LSC-001",
    name: "Toyota Camry",
    plate: "กข 1234",
    owner: "Somchai",
    status: "Inspecting",
    mechanic: "John",
    receivedAt: "09:00 AM"
  },
  {
    id: "LSC-002",
    name: "Honda Civic",
    plate: "1กก 5678",
    owner: "Sarah",
    status: "In Progress",
    mechanic: "Mike",
    receivedAt: "10:30 AM"
  },
  {
    id: "LSC-003",
    name: "BMW 320d",
    plate: "ขค 9988",
    owner: "Robert",
    status: "Waiting Parts",
    mechanic: "Alex",
    receivedAt: "11:00 AM"
  },
  {
    id: "LSC-004",
    name: "Mazda 3",
    plate: "กท 1122",
    owner: "David",
    status: "Completed",
    mechanic: "John",
    receivedAt: "08:30 AM"
  }
];

const chartData = [
  { day: "Mon", repairs: 3 },
  { day: "Tue", repairs: 5 },
  { day: "Wed", repairs: 2 },
  { day: "Thu", repairs: 6 },
  { day: "Fri", repairs: 4 },
  { day: "Sat", repairs: 3 },
  { day: "Sun", repairs: 1 }
];

const statusData = [
  { name: "In Progress", value: 6, color: "#F97316" },
  { name: "Inspecting", value: 3, color: "#3B82F6" },
  { name: "Completed", value: 3, color: "#22C55E" }
];

// ---------- Reusable Components ----------

function Sidebar() {
  const [active, setActive] = useState("Dashboard");
  const [open, setOpen] = useState(false);

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Vehicles", icon: CarFront },
    { name: "Repair Orders", icon: ClipboardList },
    { name: "Customers", icon: Users },
    { name: "Mechanics", icon: Wrench },
    { name: "Settings", icon: Settings }
  ];

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-neutral-900 p-2 text-white lg:hidden"
      >
        <Menu size={20} />
      </button>

      <aside className={`
        fixed inset-y-0 left-0 z-40 flex w-64 flex-col
        bg-[#171717] p-5 text-white transition-transform
        lg:static lg:translate-x-0
        ${open ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="mb-10 flex items-center gap-3">
          <div className="rounded-lg bg-orange-500 p-2">
            <Wrench size={22} />
          </div>
          <div>
            <h1 className="font-bold tracking-wide">
              LOS SANTOS
            </h1>
            <p className="text-xs tracking-[3px] text-orange-400">
              CUSTOMS
            </p>
          </div>
        </div>

        <p className="mb-3 text-xs text-neutral-500">
          WORKSPACE
        </p>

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
                  ${selected
                    ? "bg-orange-500 text-white"
                    : "text-neutral-400 hover:bg-neutral-800 hover:text-white"}
                `}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto rounded-xl bg-neutral-800 p-4">
          <Wrench className="mb-3 text-orange-400" />
          <p className="text-sm font-semibold">LSC Garage</p>
          <p className="mt-1 text-xs text-neutral-400">
            Garage Management System
          </p>
          <p className="mt-4 text-xs text-orange-400">
            OWNER ACCOUNT
          </p>
        </div>
      </aside>
    </>
  );
}



function PageHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-neutral-900">
          Garage Dashboard
        </h2>
        <p className="mt-1 text-sm text-neutral-500">
          Monitor your garage operations and vehicle repairs.
        </p>
      </div>

      <button className="flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-orange-500">
        <Plus size={17} />
        New Repair Order
      </button>
    </div>
  );
}

type StatCardProps = {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
};

function StatCard({
  title, value, subtitle, icon: Icon, color
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div
          className="rounded-xl p-3"
          style={{ backgroundColor: `${color}18`, color }}
        >
          <Icon size={21} />
        </div>
        <MoreHorizontal size={20} className="text-neutral-400" />
      </div>

      <p className="mt-5 text-sm text-neutral-500">{title}</p>
      <h3 className="mt-1 text-3xl font-bold text-neutral-900">
        {value}
      </h3>
      <p className="mt-2 text-xs text-neutral-400">{subtitle}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: RepairStatus }) {
  const styles: Record<RepairStatus, string> = {
    Inspecting: "bg-blue-50 text-blue-600",
    "In Progress": "bg-orange-50 text-orange-600",
    "Waiting Parts": "bg-yellow-50 text-yellow-700",
    Completed: "bg-green-50 text-green-600"
  };

  return (
    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

function RepairChart() {
  return (
    <section className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-neutral-900">
            Repair Activity Overview
          </h3>
          <p className="text-xs text-neutral-400">
            Repair orders this week
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-neutral-100 px-3 py-2 text-xs text-neutral-600">
          <CalendarDays size={14} />
          This Week
        </button>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="repairGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="repairs"
              stroke="#F97316"
              strokeWidth={3}
              fill="url(#repairGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function StatusChart() {
  return (
    <section className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-neutral-900">
        Vehicles by Status
      </h3>
      <p className="text-xs text-neutral-400">
        Current garage distribution
      </p>

      <div className="relative mt-3 h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={statusData}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={78}
              paddingAngle={4}
              stroke="none"
            >
              {statusData.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-neutral-900">12</span>
          <span className="text-xs text-neutral-400">Vehicles</span>
        </div>
      </div>

      <div className="mt-3 space-y-3">
        {statusData.map((item) => (
          <div key={item.name} className="flex justify-between text-sm">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-neutral-600">{item.name}</span>
            </div>
            <span className="font-semibold text-neutral-800">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function VehicleTable() {
  const [filter, setFilter] = useState("All");

  const filtered = vehicles.filter((vehicle) =>
    filter === "All" || vehicle.status === filter
  );

  return (
    <section className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-neutral-900">
            Vehicles in Garage
          </h3>
          <p className="text-xs text-neutral-400">
            Current repair orders
          </p>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-neutral-200 px-3 py-2 text-xs outline-none"
        >
          <option>All</option>
          <option>Inspecting</option>
          <option>In Progress</option>
          <option>Waiting Parts</option>
          <option>Completed</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-neutral-100 text-xs text-neutral-400">
            <tr>
              <th className="pb-3 font-medium">Vehicle</th>
              <th className="pb-3 font-medium">Repair ID</th>
              <th className="pb-3 font-medium">Mechanic</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((vehicle) => (
              <tr key={vehicle.id} className="border-b border-neutral-50">
                <td className="py-4">
                  <p className="font-semibold text-neutral-800">
                    {vehicle.name}
                  </p>
                  <p className="text-xs text-neutral-400">
                    {vehicle.plate}
                  </p>
                </td>
                <td className="py-4 text-xs text-neutral-500">
                  {vehicle.id}
                </td>
                <td className="py-4 text-neutral-600">
                  {vehicle.mechanic}
                </td>
                <td className="py-4">
                  <StatusBadge status={vehicle.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="py-8 text-center text-sm text-neutral-400">
            No vehicles found.
          </p>
        )}
      </div>
    </section>
  );
}

function RecentActivity() {
  const activities = [
    {
      name: "Toyota Camry",
      action: "Inspection started",
      time: "10:00 AM",
      icon: Clock,
      color: "text-blue-500"
    },
    {
      name: "Honda Civic",
      action: "Repair in progress",
      time: "09:30 AM",
      icon: Wrench,
      color: "text-orange-500"
    },
    {
      name: "Mazda 3",
      action: "Repair completed",
      time: "08:30 AM",
      icon: CheckCircle2,
      color: "text-green-500"
    }
  ];

  return (
    <section className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
      <h3 className="font-semibold text-neutral-900">Recent Activity</h3>
      <p className="mb-5 text-xs text-neutral-400">
        Latest garage operations
      </p>

      <div className="space-y-5">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div key={index} className="flex items-start gap-3">
              <div className={`rounded-full bg-neutral-100 p-2 ${activity.color}`}>
                <Icon size={16} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-neutral-800">
                  {activity.name}
                </p>
                <p className="text-xs text-neutral-500">
                  {activity.action}
                </p>
              </div>
              <span className="text-xs text-neutral-400">
                {activity.time}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ---------- Main Dashboard ----------

export default function DashboardPageDemo() {
  const stats = [
    {
      title: "Vehicles in Garage",
      value: "12",
      subtitle: "Currently inside garage",
      icon: CarFront,
      color: "#F97316"
    },
    {
      title: "Active Repairs",
      value: "06",
      subtitle: "Currently being repaired",
      icon: Wrench,
      color: "#3B82F6"
    },
    {
      title: "Waiting Inspection",
      value: "03",
      subtitle: "Awaiting inspection",
      icon: AlertCircle,
      color: "#EAB308"
    },
    {
      title: "Completed Repairs",
      value: "03",
      subtitle: "Ready for delivery",
      icon: CheckCircle2,
      color: "#22C55E"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F4] lg:flex">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <Header />

        <div className="space-y-6 p-5 lg:p-8">
          <PageHeader />

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.title} {...stat} />
            ))}
          </section>

          <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <RepairChart />
            </div>
            <StatusChart />
          </section>

          <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <VehicleTable />
            </div>
            <RecentActivity />
          </section>

          <footer className="pb-3 text-center text-xs text-neutral-400">
            © 2026 Los Santos Customs. Garage Management System.
          </footer>
        </div>
      </main>
    </div>
  );
}
