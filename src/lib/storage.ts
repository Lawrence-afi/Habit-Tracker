import { User } from "@/types/auth";
import { Habit } from "@/types/habit";

// Storage keys
export const STORAGE_KEYS = {
  USERS: "habit-tracker-users",
  SESSION: "habit-tracker-session",
  HABITS: "habit-tracker-habits",
} as const;

// User storage functions
export function getUsers(): User[] {
  if (typeof window === "undefined") return [];
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
}

export function saveUsers(users: User[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

export function addUser(user: User): void {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
}

export function findUserByEmail(email: string): User | undefined {
  const users = getUsers();
  return users.find((u) => u.email === email);
}

export function findUserById(id: string): User | undefined {
  const users = getUsers();
  return users.find((u) => u.id === id);
}

// Session storage functions
export function getSession(): { userId: string; email: string } | null {
  if (typeof window === "undefined") return null;
  const session = localStorage.getItem(STORAGE_KEYS.SESSION);
  return session ? JSON.parse(session) : null;
}

export function saveSession(session: { userId: string; email: string }): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
}

export function clearSession(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

// Habits storage functions
export function getHabits(): Habit[] {
  if (typeof window === "undefined") return [];
  const habits = localStorage.getItem(STORAGE_KEYS.HABITS);
  return habits ? JSON.parse(habits) : [];
}

export function saveHabits(habits: Habit[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
}

export function getUserHabits(userId: string): Habit[] {
  const habits = getHabits();
  return habits.filter((h) => h.userId === userId);
}

export function addHabit(habit: Habit): void {
  const habits = getHabits();
  habits.push(habit);
  saveHabits(habits);
}

export function updateHabit(updatedHabit: Habit): void {
  const habits = getHabits();
  const index = habits.findIndex((h) => h.id === updatedHabit.id);
  if (index !== -1) {
    habits[index] = updatedHabit;
    saveHabits(habits);
  }
}

export function deleteHabit(habitId: string): void {
  const habits = getHabits();
  const filtered = habits.filter((h) => h.id !== habitId);
  saveHabits(filtered);
}

export function findHabitById(habitId: string): Habit | undefined {
  const habits = getHabits();
  return habits.find((h) => h.id === habitId);
}
