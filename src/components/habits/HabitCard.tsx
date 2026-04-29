"use client";
import { Habit } from "@/types/habit";
import { getHabitSlug } from "@/lib/slug";
import { calculateCurrentStreak } from "@/lib/streaks";

type HabitCardProps = {
  habit: Habit;
  onEdit: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
  onToggle: (habit: Habit) => void;
};

export function HabitCard({
  habit,
  onEdit,
  onDelete,
  onToggle,
}: HabitCardProps) {
  const slug = getHabitSlug(habit.name);
  const today = new Date().toISOString().split("T")[0];
  const streak = calculateCurrentStreak(habit.completions, today);
  const isCompletedToday = habit.completions.includes(today);

  return (
    <div
      data-testid={`habit-card-${slug}`}
      className="w-full max-w-md bg-gray-100 rounded-2xl p-5 shadow-md flex justify-between items-center"
    >
      {/* Left */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            {habit.description || "💧"}
          </div>

          <div className="flex gap-2 ml-auto">
            <button
              data-testid={`habit-edit-${slug}`}
              onClick={() => onEdit(habit)}
              className="p-2 hover:bg-gray-200 rounded"
            >
              ✏️
            </button>
            <button
              data-testid={`habit-delete-${slug}`}
              onClick={() => onDelete(habit)}
              className="p-2 hover:bg-gray-200 rounded"
            >
              🗑️
            </button>
          </div>
        </div>

        <h3 className="font-semibold text-gray-800">{habit.name}</h3>
        <p className="text-sm text-gray-500 uppercase">
          {habit.description || "No description"} • {habit.frequency}
        </p>

        <div className="flex items-center gap-2 mt-3 text-gray-600 text-sm">
          <span>🔥</span>
          <span data-testid={`habit-streak-${slug}`}>{streak} day streak</span>
        </div>
      </div>

      {/* Right (Check Button) */}
      <button
        data-testid={`habit-complete-${slug}`}
        onClick={() => onToggle(habit)}
        className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition
          ${
            isCompletedToday
              ? "bg-blue-600 border-blue-600 text-white"
              : "border-blue-600 text-blue-600"
          }`}
      >
        ✓
      </button>
    </div>
  );
}

export default HabitCard;
