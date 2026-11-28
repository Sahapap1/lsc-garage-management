import { Bell } from "lucide-react";
import { Link } from "react-router";

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 bg-white px-6 py-4 lg:px-8">
      <div className="flex min-w-0 flex-1 items-center gap-3 pl-12 lg:pl-0">
        {/* <div className="flex max-w-md flex-1 items-center gap-2 rounded-xl bg-neutral-100 px-4 py-2.5">
          <Search size={17} className="text-neutral-400" />
          <input
            placeholder="Search vehicles, repair orders..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div> */}
      </div>

      <div className="flex items-center gap-4">
        <Link
          to="/admin/vehicle-intake"
          className="rounded-lg bg-orange-500 px-3 py-2 text-sm font-medium text-white hover:bg-orange-600"
        >
          รับรถเข้า (Admin)
        </Link>
        <button className="relative text-neutral-500">
          <Bell size={20} />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-orange-500" />
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-sm font-bold text-white">
            AC
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-neutral-800">
              Alex Carter
            </p>
            <p className="text-xs text-neutral-500">Owner</p>
          </div>
        </div>
      </div>
    </header>
  );
}
