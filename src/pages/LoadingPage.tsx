import { CarFront } from "lucide-react";
import { LoadingState } from "../components/ui";

type Props = {
  fullScreen?: boolean;
};

export default function LoadingPage({ fullScreen = false }: Props) {
  return (
    <div className={fullScreen ? "grid min-h-screen place-items-center" : "grid min-h-[60vh] place-items-center"}>
      <div className="flex flex-col items-center">
        <span className="grid size-14 place-items-center rounded-full bg-accent text-highlight shadow-glow">
          <CarFront className="size-7" />
        </span>
        <LoadingState label="Loading data…" className="py-6" />
      </div>
    </div>
  );
}
