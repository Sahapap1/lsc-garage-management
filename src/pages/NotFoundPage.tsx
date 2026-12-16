import { SearchX } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "../components/ui";

type Props = {
  message?: string;
};

export default function NotFoundPage({ message = "The page you are looking for does not exist." }: Props) {
  return (
    <div className="grid min-h-[60vh] place-items-center p-8 text-center">
      <div className="flex flex-col items-center">
        <span className="grid size-16 place-items-center rounded-full bg-accent-soft text-accent-text">
          <SearchX className="size-8" />
        </span>
        <p className="mt-6 text-6xl font-bold tracking-tight text-accent-text">404</p>
        <h1 className="mt-3 text-xl font-semibold">Page not found</h1>
        <p className="mt-2 max-w-sm text-sm text-ink-muted">{message}</p>
        <Link to="/" className={buttonVariants({ className: "mt-6" })}>
          Back to Garage Overview
        </Link>
      </div>
    </div>
  );
}
