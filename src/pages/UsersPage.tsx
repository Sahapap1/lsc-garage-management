import { Pencil, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Form, useActionData, useFetcher, useLoaderData, useNavigation } from "react-router";
import PageHeader from "../components/PageHeader";
import {
  Badge, Button, Card, CardContent, CardHeader, CardTitle, ConfirmDialog, DataTable, ErrorMessage, Input, Select,
} from "../components/ui";
import { MIN_PASSWORD_LENGTH, type UsersActionData, type usersLoader } from "../routes/users";
import type { PublicUser, Role } from "../types";

// loader / action: src/routes/users.ts (owner only).
export default function UsersPage() {
  const { users, currentUser } = useLoaderData<typeof usersLoader>();
  const result = useActionData<UsersActionData>();
  const navigation = useNavigation();
  const adding = navigation.state === "submitting" && navigation.formData?.get("intent") === "create";

  const createResult = result?.intent === "create" ? result : undefined;
  const createErrors = createResult && !createResult.ok ? createResult.errors : {};
  // Clear the form after each successful add.
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (createResult?.ok) formRef.current?.reset();
  }, [createResult]);

  const [editing, setEditing] = useState<PublicUser | null>(null);
  const [deleting, setDeleting] = useState<PublicUser | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <>
      <PageHeader title="Users" description="Owner and staff accounts. Only the owner sees this page." />
      {notice && (
        <p role="status" className="mb-4 rounded-lg border border-line bg-accent-soft px-4 py-3 text-sm text-accent-text">{notice}</p>
      )}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <Card>
          <CardContent className="px-0 py-3">
            <DataTable
              aria-label="Users"
              rows={users}
              getRowKey={(u) => u.id}
              columns={[
                {
                  key: "name", header: "Name",
                  cell: (u) => (
                    <span className="font-medium">
                      {u.name}
                      {u.id === currentUser.id && <span className="ml-2 text-xs font-normal text-ink-muted">(you)</span>}
                    </span>
                  ),
                },
                { key: "username", header: "Username", cell: (u) => <code className="text-ink-muted">{u.username}</code> },
                { key: "role", header: "Role", cell: (u) => <Badge tone={u.role === "owner" ? "violet" : "sky"} className="capitalize">{u.role}</Badge> },
                {
                  key: "actions", header: <span className="sr-only">Actions</span>,
                  cell: (u) => (
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" aria-label={`Edit ${u.name}`} onClick={() => { setNotice(null); setEditing(u); }}>
                        <Pencil />
                      </Button>
                      <Button
                        variant="ghost" size="sm" aria-label={`Delete ${u.name}`}
                        className="hover:bg-danger-soft hover:text-danger"
                        disabled={u.id === currentUser.id}
                        title={u.id === currentUser.id ? "You cannot delete your own account" : undefined}
                        onClick={() => { setNotice(null); setDeleting(u); }}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  ),
                },
              ]}
            />
          </CardContent>
        </Card>
        <Card className="h-fit">
          <CardHeader><CardTitle>Add user</CardTitle></CardHeader>
          <Form method="post" noValidate ref={formRef}>
            <input type="hidden" name="intent" value="create" />
            <CardContent className="grid gap-4">
              {createResult?.ok && <p role="status" className="text-sm text-accent-text">{createResult.message}</p>}
              {createResult && !createResult.ok && createResult.formError && <ErrorMessage message={createResult.formError} />}
              <Input label="Name" name="name" error={createErrors.name} required />
              <Input label="Username" name="username" autoComplete="off" error={createErrors.username} required />
              <Input
                label="Password" name="password" type="password" autoComplete="new-password" required
                hint={`At least ${MIN_PASSWORD_LENGTH} characters.`} error={createErrors.password}
              />
              <Select label="Role" name="role" defaultValue="staff" error={createErrors.role}>
                <option value="staff">Staff</option>
                <option value="owner">Owner</option>
              </Select>
              <Button type="submit" loading={adding}>Add user</Button>
            </CardContent>
          </Form>
        </Card>
      </div>

      {editing && (
        <EditUserDialog
          key={editing.id}
          user={editing}
          isSelf={editing.id === currentUser.id}
          onDone={(message) => { setEditing(null); setNotice(message); }}
          onCancel={() => setEditing(null)}
        />
      )}
      {deleting && (
        <DeleteUserDialog
          key={deleting.id}
          user={deleting}
          onDone={(message) => { setDeleting(null); setNotice(message); }}
          onCancel={() => setDeleting(null)}
        />
      )}
    </>
  );
}

type DialogProps = { user: PublicUser; onDone: (message: string) => void; onCancel: () => void };

function EditUserDialog({ user, isSelf, onDone, onCancel }: DialogProps & { isSelf: boolean }) {
  const fetcher = useFetcher<UsersActionData>();
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState<Role>(user.role);
  const [password, setPassword] = useState("");
  const result = fetcher.state === "idle" ? fetcher.data : undefined;
  const errors = result && !result.ok ? result.errors : {};

  useEffect(() => {
    if (result?.ok) onDone(result.message);
  }, [result, onDone]);

  return (
    <ConfirmDialog
      open
      title={`Edit ${user.name}`}
      description={<>Username <code>{user.username}</code> cannot be changed.</>}
      confirmLabel="Save"
      loading={fetcher.state !== "idle"}
      onCancel={onCancel}
      onConfirm={() => fetcher.submit({ intent: "update", id: user.id, name, role, password }, { method: "post" })}
    >
      <div className="grid gap-4">
        {result && !result.ok && result.formError && <ErrorMessage message={result.formError} />}
        <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} required />
        <Select
          label="Role" value={role} onChange={(e) => setRole(e.target.value as Role)} error={errors.role}
          disabled={isSelf} hint={isSelf ? "You cannot change your own role." : undefined}
        >
          <option value="staff">Staff</option>
          <option value="owner">Owner</option>
        </Select>
        <Input
          label="New password" type="password" autoComplete="new-password" value={password}
          onChange={(e) => setPassword(e.target.value)} error={errors.password}
          hint={`Leave empty to keep the current password. At least ${MIN_PASSWORD_LENGTH} characters.`}
        />
      </div>
    </ConfirmDialog>
  );
}

function DeleteUserDialog({ user, onDone, onCancel }: DialogProps) {
  const fetcher = useFetcher<UsersActionData>();
  const result = fetcher.state === "idle" ? fetcher.data : undefined;

  useEffect(() => {
    if (result?.ok) onDone(result.message);
  }, [result, onDone]);

  return (
    <ConfirmDialog
      open
      tone="danger"
      title={`Delete ${user.name}?`}
      description={<>The account <code>{user.username}</code> will no longer be able to sign in. This cannot be undone.</>}
      confirmLabel="Delete user"
      loading={fetcher.state !== "idle"}
      onCancel={onCancel}
      onConfirm={() => fetcher.submit({ intent: "delete", id: user.id }, { method: "post" })}
    >
      {result && !result.ok && result.formError ? <ErrorMessage title="Cannot delete" message={result.formError} /> : null}
    </ConfirmDialog>
  );
}
