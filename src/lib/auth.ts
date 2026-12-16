import { redirect } from "react-router";
import type { PublicUser } from "../types";

const STORAGE_KEY = "lsc.currentUser";

function isPublicUser(value: unknown): value is PublicUser {
  if (typeof value !== "object" || value === null) return false;
  const u = value as Record<string, unknown>;
  return (
    typeof u.id === "string" &&
    typeof u.username === "string" &&
    typeof u.name === "string" &&
    (u.role === "owner" || u.role === "staff")
  );
}

export function getCurrentUser(): PublicUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    return isPublicUser(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function setCurrentUser({ id, username, name, role }: PublicUser) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ id, username, name, role }));
}

export function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEY);
}

export function requireUser(): PublicUser {
  const user = getCurrentUser();
  if (!user) throw redirect("/login");
  return user;
}

export function requireOwner(): PublicUser {
  const user = requireUser();
  if (user.role !== "owner") throw redirect("/");
  return user;
}
