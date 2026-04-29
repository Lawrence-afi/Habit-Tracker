import { Habit } from "@/types/habit";

export function toggleHabitCompletion(habit: Habit, date: string): Habit {
  // Create a new habit object without mutating the original
  const updatedHabit: Habit = {
    ...habit,
    completions: [...habit.completions],
  };

  const dateIndex = updatedHabit.completions.indexOf(date);

  if (dateIndex === -1) {
    // Add the date if it doesn't exist
    updatedHabit.completions.push(date);
  } else {
    // Remove the date if it already exists
    updatedHabit.completions.splice(dateIndex, 1);
  }

  // Ensure no duplicate dates
  updatedHabit.completions = [...new Set(updatedHabit.completions)];

  return updatedHabit;
}
