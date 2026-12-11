import { CarFront } from "lucide-react";
import { Button, Card, CardContent, Input } from "../components/ui";

// TODO(team): action — check username/password against /users, remember the user, redirect to "/".
export default function LoginPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-[radial-gradient(ellipse_at_top,var(--color-accent-soft),transparent_60%)] p-5">
      <Card className="w-full max-w-md">
        <CardContent className="p-8">
          <div className="mb-8 flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-full bg-accent text-highlight shadow-glow">
              <CarFront className="size-6" />
            </span>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Los Santos <span className="text-accent-text">Customs</span></h1>
              <p className="text-sm text-ink-muted">Garage management · Sign in</p>
            </div>
          </div>
          <form method="post" noValidate className="space-y-4">
            <Input label="Username" name="username" autoComplete="username" />
            <Input label="Password" name="password" type="password" autoComplete="current-password" />
            <Button type="submit" size="lg" className="w-full">Sign in</Button>
          </form>
          <p className="mt-6 text-center text-xs text-ink-muted">
            Demo accounts (db.json): <code>owner</code> / <code>owner123</code> · <code>staff</code> / <code>staff123</code>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
