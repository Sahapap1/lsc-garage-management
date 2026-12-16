import { Menu } from "lucide-react";
import type { User } from "../../types";
import { Badge, Button } from "../ui";

type Props = {
  user: Omit<User, "password">;
  menuOpen: boolean;
  /** Opens the sidebar on small screens. */
  onMenuClick: () => void;
};

export default function Header({ user, menuOpen, onMenuClick }: Props) {
  return (
    <header className="sticky top-0 z-30 mb-6 flex items-center gap-4 border-b border-line bg-surface/85 px-5 py-4 backdrop-blur lg:px-8">
      <Button
        variant="ghost"
        size="sm"
        className="lg:hidden"
        aria-label="Open menu"
        aria-controls="main-sidebar"
        aria-expanded={menuOpen}
        onClick={onMenuClick}
      >
        <Menu />
      </Button>
      <div className="flex-1" />
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm leading-tight font-medium">{user.name}</p>
          <Badge tone={user.role === "owner" ? "violet" : "sky"} className="mt-0.5 px-2 py-0 capitalize">
            {user.role}
          </Badge>
        </div>
        <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
          {user.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
        </span>
      </div>
    </header>
  );
}
