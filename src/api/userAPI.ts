import type { PublicUser, User } from "../types";
import { request, requestOrNull } from "./client";

export function toPublicUser({ password: _password, ...user }: User): PublicUser {
  return user;
}

export function getUsers() {
  return request<User[]>("/users");
}

export async function getPublicUsers() {
  const users = await getUsers();
  return users.map(toPublicUser);
}

export function createUser(user: Omit<User, "id">) {
  return request<User>("/users", {
    method: "POST",
    body: JSON.stringify(user),
  });
}

export function updateUser(id: string, changes: Partial<Omit<User, "id">>) {
  return request<User>(`/users/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteUser(id: string) {
  return request<User>(`/users/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export async function findUserById(id: string) {
  const user = await requestOrNull<User>(`/users/${encodeURIComponent(id)}`);
  return user ? toPublicUser(user) : null;
}
