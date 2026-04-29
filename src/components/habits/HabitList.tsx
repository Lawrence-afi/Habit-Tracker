"use client";
import { Habit } from "@/types/habit";
import { HabitCard } from "./HabitCard";

type HabitListProps = {
  habits: Habit[];
  onEdit: (habit: Habit) => void;
  onDelete: (habit: Habit) => void;
  onToggle: (habit: Habit) => void;
};

export function HabitList({
  habits,
  onEdit,
  onDelete,
  onToggle,
}: HabitListProps) {
  if (!habits || habits.length === 0) {
    return (
      <div data-testid="empty-state" className="text-center py-8">
        <p className="text-gray-500">No habits yet. Create your first habit!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default HabitList;
