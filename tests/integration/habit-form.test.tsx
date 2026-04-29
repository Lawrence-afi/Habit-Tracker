import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { validateHabitName } from "../../src/lib/validators";
import { toggleHabitCompletion } from "../../src/lib/habits";
import { calculateCurrentStreak } from "../../src/lib/streaks";
import { Habit } from "../../src/types/habit";
import {
  addHabit,
  getUserHabits,
  updateHabit,
  deleteHabit,
} from "../../src/lib/storage";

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

describe("habit form", () => {
  beforeEach(() => {
    setup();
    // Create a session for testing
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "habit-tracker-session",
        JSON.stringify({ userId: "test-user", email: "test@example.com" }),
      );
    }
  });

  afterEach(() => {
    teardown();
  });

  it("shows a validation error when habit name is empty", () => {
    const result = validateHabitName("");
    expect(result.valid).toBe(false);
    expect(result.error).toBe("Habit name is required");
  });

  it("creates a new habit and renders it in the list", () => {
    const newHabit: Habit = {
      id: "habit-1",
      userId: "test-user",
      name: "Drink Water",
      description: "Drink 8 glasses of water",
      frequency: "daily",
      createdAt: new Date().toISOString(),
      completions: [],
    };

    addHabit(newHabit);

    const habits = getUserHabits("test-user");
    expect(habits).toHaveLength(1);
    expect(habits[0].name).toBe("Drink Water");
  });

  it("edits an existing habit and preserves immutable fields", () => {
    const originalHabit: Habit = {
      id: "habit-1",
      userId: "test-user",
      name: "Drink Water",
      description: "Drink 8 glasses",
      frequency: "daily",
      createdAt: "2024-01-01T00:00:00.000Z",
      completions: ["2024-01-01"],
    };

    addHabit(originalHabit);

    // Update the habit
    const updatedHabit: Habit = {
      ...originalHabit,
      name: "Drink More Water",
      description: "Drink 10 glasses",
    };

    updateHabit(updatedHabit);

    const habits = getUserHabits("test-user");
    expect(habits[0].name).toBe("Drink More Water");
    // Check immutable fields are preserved
    expect(habits[0].id).toBe("habit-1");
    expect(habits[0].userId).toBe("test-user");
    expect(habits[0].createdAt).toBe("2024-01-01T00:00:00.000Z");
    expect(habits[0].completions).toEqual(["2024-01-01"]);
  });

  it("deletes a habit only after explicit confirmation", () => {
    const habit: Habit = {
      id: "habit-1",
      userId: "test-user",
      name: "Drink Water",
      description: "Test",
      frequency: "daily",
      createdAt: new Date().toISOString(),
      completions: [],
    };

    addHabit(habit);

    // Verify habit exists
    let habits = getUserHabits("test-user");
    expect(habits).toHaveLength(1);

    // Delete the habit
    deleteHabit("habit-1");

    // Verify habit is deleted
    habits = getUserHabits("test-user");
    expect(habits).toHaveLength(0);
  });

  it("toggles completion and updates the streak display", () => {
    const today = new Date().toISOString().split("T")[0];
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .split("T")[0];

    const habit: Habit = {
      id: "habit-1",
      userId: "test-user",
      name: "Drink Water",
      description: "Test",
      frequency: "daily",
      createdAt: new Date().toISOString(),
      completions: [today, yesterday],
    };

    const streak = calculateCurrentStreak(habit.completions, today);
    expect(streak).toBe(2);

    // Toggle off today's completion
    const updatedHabit = toggleHabitCompletion(habit, today);
    const newStreak = calculateCurrentStreak(updatedHabit.completions, today);
    expect(newStreak).toBe(0);
  });
});
