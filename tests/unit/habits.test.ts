import { describe, it, expect } from "vitest";
import { toggleHabitCompletion } from "../../src/lib/habits";
import { Habit } from "../../src/types/habit";

describe("toggleHabitCompletion", () => {
  const createHabit = (completions: string[] = []): Habit => ({
    id: "test-id",
    userId: "user-1",
    name: "Test Habit",
    description: "Test description",
    frequency: "daily",
    createdAt: "2024-01-01T00:00:00.000Z",
    completions,
  });

  it("adds a completion date when the date is not present", () => {
    const habit = createHabit([]);
    const today = new Date().toISOString().split("T")[0];

    const result = toggleHabitCompletion(habit, today);

    expect(result.completions).toContain(today);
    expect(result.completions).toHaveLength(1);
  });

  it("removes a completion date when the date already exists", () => {
    const today = new Date().toISOString().split("T")[0];
    const habit = createHabit([today]);

    const result = toggleHabitCompletion(habit, today);

    expect(result.completions).not.toContain(today);
    expect(result.completions).toHaveLength(0);
  });

  it("does not mutate the original habit object", () => {
    const habit = createHabit([]);
    const today = new Date().toISOString().split("T")[0];

    toggleHabitCompletion(habit, today);

    expect(habit.completions).toHaveLength(0);
  });

  it("does not return duplicate completion dates", () => {
    const today = new Date().toISOString().split("T")[0];
    const habit = createHabit([today]);

    // Toggle off -> removes
    const result1 = toggleHabitCompletion(habit, today);
    expect(result1.completions).toHaveLength(0);

    // Toggle on again -> adds (should not duplicate)
    const result2 = toggleHabitCompletion(result1, today);
    expect(result2.completions).toHaveLength(1);
    expect(result2.completions.filter((d) => d === today)).toHaveLength(1);
  });
});
