import { CarFront } from "lucide-react";
import { Form, useActionData, useNavigation } from "react-router";
import { Button, Card, CardContent, ErrorMessage, Input } from "../components/ui";
import type { LoginActionData } from "../routes/auth";

// loader / action: src/routes/auth.ts (loginLoader, loginAction).
export default function LoginPage() {
  const result = useActionData<LoginActionData>();
  const navigation = useNavigation();
  const submitting = navigation.state !== "idle" && navigation.formAction === "/login";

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
          <Form method="post" noValidate className="space-y-4">
            {result?.error && <ErrorMessage title="Sign in failed" message={result.error} />}
            <Input label="Username" name="username" autoComplete="username" defaultValue={result?.username} autoFocus required />
            <Input label="Password" name="password" type="password" autoComplete="current-password" required />
            <Button type="submit" size="lg" className="w-full" loading={submitting}>Sign in</Button>
          </Form>
          <p className="mt-6 text-center text-xs text-ink-muted">
            Demo accounts (db.json): <code>owner</code> / <code>owner123</code> · <code>staff</code> / <code>staff123</code>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
