import { useState, type FormEvent } from "react";
import { Form, Link, useActionData, useLoaderData, useNavigation } from "react-router";
import DeferredData from "../components/DeferredData";
import PageHeader from "../components/PageHeader";
import {
  Button, Card, CardContent, CardFooter, ErrorMessage, Input, Select, buttonVariants,
} from "../components/ui";
import { useCurrentUser } from "../context/AppContext";
import { MIN_PASSWORD_LENGTH, type UserEditActionData, type UserField, type userEditLoader } from "../routes/users";
import type { Role } from "../types";

type Errors = Partial<Record<UserField, string>>;

function validate(name: string, password: string): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = "Enter a name.";
  else if (name.trim().length > 100) errors.name = "Name must be 100 characters or fewer.";
  if (password && password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  return errors;
}

export default function UserEditPage() {
  const { user, ready } = useLoaderData<typeof userEditLoader>();
  const isSelf = useCurrentUser().id === user.id;
  const result = useActionData<UserEditActionData>();
  const navigation = useNavigation();
  const saving = navigation.state === "submitting";

  const [name, setName] = useState(user.name);
  const [role, setRole] = useState<Role>(user.role);
  const [password, setPassword] = useState("");
  const [clientErrors, setClientErrors] = useState<Errors | null>(null);

  const errors = clientErrors ?? result?.errors ?? {};

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const found = validate(name, password);
    if (Object.keys(found).length > 0) {
      event.preventDefault();
      setClientErrors(found);
    } else {
      setClientErrors(null);
    }
  }

  return (
    <>
      <PageHeader title={`Edit ${user.name}`} description={<>Username <code>{user.username}</code> cannot be changed.</>} />
      <DeferredData resolve={ready} label="Loading user…">
        {() => (
          <Form method="post" noValidate onSubmit={handleSubmit} className="max-w-xl">
            <Card>
              <CardContent className="grid gap-4">
                {result?.formError && <ErrorMessage title="Could not save" message={result.formError} />}
                <Input
                  label="Name" name="name" required
                  value={name} onChange={(e) => setName(e.target.value)} error={errors.name}
                />
                <input type="hidden" name="role" value={role} />
                <Select
                  label="Role" value={role} onChange={(e) => setRole(e.target.value as Role)} error={errors.role}
                  disabled={isSelf} hint={isSelf ? "You cannot change your own role." : undefined}
                >
                  <option value="staff">Staff</option>
                  <option value="owner">Owner</option>
                </Select>
                <Input
                  label="New password" name="password" type="password" autoComplete="new-password"
                  value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password}
                  hint={`Leave empty to keep the current password. At least ${MIN_PASSWORD_LENGTH} characters.`}
                />
              </CardContent>
              <CardFooter className="justify-end">
                <Link to="/users" className={buttonVariants({ variant: "ghost" })}>Cancel</Link>
                <Button type="submit" loading={saving}>Save</Button>
              </CardFooter>
            </Card>
          </Form>
        )}
      </DeferredData>
    </>
  );
}
