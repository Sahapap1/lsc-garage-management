import { data, redirect, type ActionFunctionArgs, type LoaderFunctionArgs } from "react-router";
import { ApiError } from "../api/client";
import { getRepairSteps } from "../api/repairStepAPI";
import {
  createUser, deleteUser, findUserById, getPublicUsers, getUsers, toPublicUser, updateUser,
} from "../api/userAPI";
import { requireOwner, setCurrentUser } from "../lib/auth";
import type { Role } from "../types";
import { fakeDelay, withDelay } from "../lib/delay";

export type UserField = "name" | "username" | "password" | "role";

export type UsersActionData =
  | { ok: true; intent: "create" | "delete"; message: string }
  | { ok: false; intent: string; errors: Partial<Record<UserField, string>>; formError?: string };

export type UserEditActionData = {
  errors: Partial<Record<UserField, string>>;
  formError?: string;
};

export const MIN_PASSWORD_LENGTH = 6;
const ROLES: Role[] = ["owner", "staff"];

async function loadUsers() {
  const users = await getPublicUsers();
  return users.sort(
    (a, b) => (a.role === b.role ? a.name.localeCompare(b.name) : a.role === "owner" ? -1 : 1),
  );
}

export function usersLoader() {
  requireOwner();
  return { users: withDelay(loadUsers) };
}

const fail = (intent: string, errors: Partial<Record<UserField, string>>, formError?: string, status = 400) =>
  data<UsersActionData>({ ok: false, intent, errors, formError }, { status });

function validateName(name: string) {
  if (!name) return "Enter a name.";
  if (name.length > 100) return "Name must be 100 characters or fewer.";
}

function validatePassword(password: string) {
  if (password.length < MIN_PASSWORD_LENGTH) return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
}

export async function usersAction({ request }: ActionFunctionArgs) {
  const currentUser = requireOwner();
  const form = await request.formData();
  const intent = String(form.get("intent") ?? "create");
  const text = (key: string) => String(form.get(key) ?? "").trim();

  try {
    const users = await getUsers();
    const owners = users.filter((u) => u.role === "owner");

    if (intent === "create") {
      const name = text("name");
      const username = text("username");
      const password = String(form.get("password") ?? "");
      const role = text("role") as Role;
      const errors: Partial<Record<UserField, string>> = {};

      const nameError = validateName(name);
      if (nameError) errors.name = nameError;
      if (!username) errors.username = "Enter a username.";
      else if (!/^[A-Za-z0-9._-]{3,30}$/.test(username))
        errors.username = "Use 3–30 letters, numbers, dots, dashes or underscores.";
      else if (users.some((u) => u.username.toLowerCase() === username.toLowerCase()))
        errors.username = "This username is already taken.";
      const passwordError = validatePassword(password);
      if (passwordError) errors.password = passwordError;
      if (!ROLES.includes(role)) errors.role = "Choose a role.";
      if (Object.keys(errors).length > 0) return fail(intent, errors);

      await createUser({ username, password, name, role });
      return { ok: true, intent, message: `Added ${name} (${username}).` } satisfies UsersActionData;
    }

    const id = text("id");
    const target = users.find((u) => u.id === id);
    if (!target) return fail(intent, {}, "That user no longer exists.", 404);

    if (intent === "delete") {
      if (target.id === currentUser.id) return fail(intent, {}, "You cannot delete your own account.");
      if (target.role === "owner" && owners.length <= 1) return fail(intent, {}, "There must be at least one owner.");
      const steps = await getRepairSteps();
      if (steps.some((s) => s.startedBy === target.id || s.endedBy === target.id)) {
        return fail(intent, {}, `${target.name} has recorded repair steps, so the account is kept for the history.`);
      }
      await deleteUser(id);
      return { ok: true, intent, message: `Deleted ${target.name}.` } satisfies UsersActionData;
    }

    return fail(intent, {}, "Unknown action.");
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return fail(intent, {}, error.message, 502);
  }
}

export async function userEditLoader({ params }: LoaderFunctionArgs) {
  requireOwner();
  const user = await findUserById(params.id ?? "");
  if (!user) throw data(null, { status: 404, statusText: "User not found" });
  return { user, ready: fakeDelay() };
}

export async function userEditAction({ request, params }: ActionFunctionArgs) {
  const currentUser = requireOwner();
  const form = await request.formData();
  const name = String(form.get("name") ?? "").trim();
  const role = String(form.get("role") ?? "").trim() as Role;
  const password = String(form.get("password") ?? "");

  try {
    const users = await getUsers();
    const target = users.find((u) => u.id === params.id);
    if (!target) throw data(null, { status: 404, statusText: "User not found" });
    const owners = users.filter((u) => u.role === "owner");

    const errors: Partial<Record<UserField, string>> = {};
    const nameError = validateName(name);
    if (nameError) errors.name = nameError;
    if (!ROLES.includes(role)) errors.role = "Choose a role.";
    else if (target.id === currentUser.id && role !== "owner") errors.role = "You cannot remove your own owner role.";
    else if (target.role === "owner" && role !== "owner" && owners.length <= 1) errors.role = "There must be at least one owner.";
    const passwordError = password ? validatePassword(password) : undefined;
    if (passwordError) errors.password = passwordError;
    if (Object.keys(errors).length > 0) return data<UserEditActionData>({ errors }, { status: 400 });

    const updated = await updateUser(target.id, { name, role, ...(password && { password }) });
    if (updated.id === currentUser.id) setCurrentUser(toPublicUser(updated));
    return redirect("/users");
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return data<UserEditActionData>({ errors: {}, formError: error.message }, { status: 502 });
  }
}
