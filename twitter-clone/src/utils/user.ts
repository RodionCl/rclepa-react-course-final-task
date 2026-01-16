import { User } from "../interfaces/User";

export function getCurrentUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

export function isAuthenticated() {
  return Boolean(getCurrentUser());
}

export function getUser() {
  return JSON.parse(localStorage.getItem("user")!) as User;
}
