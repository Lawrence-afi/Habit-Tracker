import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { signup, login, logout, isAuthenticated, getCurrentUser } from "../../src/lib/auth";

// Setup localStorage for tests
const setup = () => {
  if (typeof window !== "undefined") {
    localStorage.clear();
  }
};

const teardown = () => {
  if (typeof window !== "undefined") {
    localStorage.clear();
  }
};

describe("auth flow", () => {
  beforeEach(() => {
    setup();
  });

  afterEach(() => {
    teardown();
  });

  it("submits the signup form and creates a session", () => {
    const result = signup("test@example.com", "password123");

    expect(result.success).toBe(true);
    expect(result.error).toBeUndefined();

    // Check session was created
    const session = JSON.parse(localStorage.getItem("habit-tracker-session"));
    expect(session).not.toBeNull();
    expect(session.email).toBe("test@example.com");
  });

  it("shows an error for duplicate signup email", () => {
    // First signup
    signup("test@example.com", "password123");

    // Try duplicate signup
    const result = signup("test@example.com", "password456");

    expect(result.success).toBe(false);
    expect(result.error).toBe("User already exists");
  });

  it("submits the login form and stores the active session", () => {
    // First create a user
    signup("test@example.com", "password123");
    logout();

    // Now login
    const result = login("test@example.com", "password123");

    expect(result.success).toBe(true);
    expect(isAuthenticated()).toBe(true);
    expect(getCurrentUser()?.email).toBe("test@example.com");

    // Check session was created
    const session = JSON.parse(localStorage.getItem("habit-tracker-session"));
    expect(session).not.toBeNull();
    expect(session.email).toBe("test@example.com");
  });

  it("shows an error for invalid login credentials", () => {
    // First create a user
    signup("test@example.com", "password123");
    logout();

    // Try login with wrong password
    const result = login("test@example.com", "wrongpassword");

    expect(result.success).toBe(false);
    expect(result.error).toBe("Invalid email or password");
  });
});
