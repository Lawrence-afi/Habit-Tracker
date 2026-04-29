import {
  getSession,
  clearSession,
  findUserByEmail,
  addUser,
  saveSession,
} from "./storage";
import { User } from "@/types/auth";

export function isAuthenticated(): boolean {
  const session = getSession();
  return session !== null;
}

export function getCurrentUser(): User | null {
  const session = getSession();
  if (!session) return null;

  // We need to import findUserById but it's not exported from storage
  // Let's use a simple approach
  const users =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("habit-tracker-users") || "[]")
      : [];

  return users.find((u: User) => u.id === session.userId) || null;
}

export function signup(
  email: string,
  password: string,
): { success: boolean; error?: string } {
  // Check if user already exists
  const existingUser = findUserByEmail(email);
  if (existingUser) {
    return { success: false, error: "User already exists" };
  }

  // Create new user
  const newUser: User = {
    id: crypto.randomUUID(),
    email,
    password,
    createdAt: new Date().toISOString(),
  };

  // Add user and create session
  addUser(newUser);
  saveSession({ userId: newUser.id, email: newUser.email });

  return { success: true };
}

export function login(
  email: string,
  password: string,
): { success: boolean; error?: string } {
  const user = findUserByEmail(email);

  if (!user || user.password !== password) {
    return { success: false, error: "Invalid email or password" };
  }

  // Create session
  saveSession({ userId: user.id, email: user.email });

  return { success: true };
}

export function logout(): void {
  clearSession();
}
