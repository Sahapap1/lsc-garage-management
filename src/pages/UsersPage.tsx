import PageHeader from "../components/PageHeader";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, DataTable, Input, Select } from "../components/ui";
import { sampleUsers } from "../data/sampleData";

// TODO(team): loader — owner only; list /users (without passwords).
// TODO(team): action — validate and add a user (unique username, password ≥ 6 characters).
export default function UsersPage() {
  return (
    <>
      <PageHeader title="Users" description="Owner and staff accounts. Only the owner sees this page." />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <Card>
          <CardContent className="px-0 py-3">
            <DataTable
              aria-label="Users"
              rows={sampleUsers}
              getRowKey={(u) => u.id}
              columns={[
                { key: "name", header: "Name", cell: (u) => <span className="font-medium">{u.name}</span> },
                { key: "username", header: "Username", cell: (u) => <code className="text-ink-muted">{u.username}</code> },
                { key: "role", header: "Role", cell: (u) => <Badge tone={u.role === "owner" ? "violet" : "sky"} className="capitalize">{u.role}</Badge> },
              ]}
            />
          </CardContent>
        </Card>
        <Card className="h-fit">
          <CardHeader><CardTitle>Add user</CardTitle></CardHeader>
          <form method="post" noValidate>
            <CardContent className="grid gap-4">
              <Input label="Name" name="name" required />
              <Input label="Username" name="username" autoComplete="off" required />
              <Input label="Password" name="password" type="password" autoComplete="new-password" required />
              <Select label="Role" name="role" defaultValue="staff">
                <option value="staff">Staff</option>
                <option value="owner">Owner</option>
              </Select>
              <Button type="submit">Add user</Button>
            </CardContent>
          </form>
        </Card>
      </div>
    </>
  );
}
