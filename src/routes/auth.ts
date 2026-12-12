// Loaders and actions for signing in and out. Wired up in src/router.tsx.
import { data, redirect, type ActionFunctionArgs } from "react-router";
import { getUsers, toPublicUser } from "../lib/api";
import { clearCurrentUser, getCurrentUser, requireUser, setCurrentUser } from "../lib/auth";

export type LoginActionData = { error: string; username: string };

/** /login: a signed-in user goes straight to the dashboard. */
export function loginLoader() {
  if (getCurrentUser()) return redirect("/");
  return null;
}

/** /login: check username/password against /users, remember the user, go to "/". */
export async function loginAction({ request }: ActionFunctionArgs) {
  const form = await request.formData();
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");

  if (!username || !password) {
    return data<LoginActionData>({ error: "Enter your username and password.", username }, { status: 400 });
  }

  const users = await getUsers();
  const user = users.find((u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
  if (!user) {
    return data<LoginActionData>({ error: "Incorrect username or password.", username }, { status: 401 });
  }

  setCurrentUser(toPublicUser(user));
  return redirect("/");
}

/** "/" layout: signed-out visitors go to /login; pages get the signed-in user. */
export function dashboardLoader() {
  return { user: requireUser() };
}

/** /logout: forget the user, then go to /login. */
export function logoutAction() {
  clearCurrentUser();
  return redirect("/login");
}
