"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/auth";
import {
  getSession,
  getUserHabits,
  addHabit,
  updateHabit,
  deleteHabit,
} from "@/lib/storage";
import { toggleHabitCompletion } from "@/lib/habits";
import { Habit } from "@/types/habit";
import { HabitForm, HabitFormData } from "@/components/habits/HabitForm";
import { HabitList } from "@/components/habits/HabitList";

export default function Dashboard() {
  const router = useRouter();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Habit | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadHabits = () => {
    const session = getSession();
    if (session) {
      const userHabits = getUserHabits(session.userId);
      setHabits(userHabits);
    }
  };

  useEffect(() => {
    const session = getSession();
    if (!session) {
      setTimeout(() => {
        router.replace("/login");
      }, 2000);
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadHabits();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoading(false);
  }, [router]);

  const handleCreateHabit = (data: HabitFormData) => {
    const session = getSession();
    if (!session) return;

    const newHabit: Habit = {
      id: crypto.randomUUID(),
      userId: session.userId,
      name: data.name,
      description: data.description,
      frequency: "daily",
      createdAt: new Date().toISOString(),
      completions: [],
    };

    addHabit(newHabit);
    loadHabits();
    setShowForm(false);
  };

  const handleEditHabit = (habit: Habit) => {
    setEditingHabit(habit);
    setShowForm(true);
  };

  const handleUpdateHabit = (data: HabitFormData) => {
    if (!editingHabit) return;

    const updatedHabit: Habit = {
      ...editingHabit,
      name: data.name,
      description: data.description,
    };

    updateHabit(updatedHabit);
    loadHabits();
    setShowForm(false);
    setEditingHabit(null);
  };

  const handleDeleteClick = (habit: Habit) => {
    setDeleteConfirm(habit);
  };

  const handleConfirmDelete = () => {
    if (!deleteConfirm) return;

    deleteHabit(deleteConfirm.id);
    loadHabits();
    setDeleteConfirm(null);
  };

  const handleToggle = (habit: Habit) => {
    const today = new Date().toISOString().split("T")[0];
    const updatedHabit = toggleHabitCompletion(habit, today);
    updateHabit(updatedHabit);
    loadHabits();
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingHabit(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div data-testid="dashboard-page" className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">My Habits</h1>
          <button
            data-testid="auth-logout-button"
            onClick={handleLogout}
            className="text-sm text-red-600 hover:text-red-800"
          >
            Logout
          </button>
        </div>

        {!showForm && (
          <button
            data-testid="create-habit-button"
            onClick={() => setShowForm(true)}
            className="w-full mb-6 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700"
          >
            + Create New Habit
          </button>
        )}

        {showForm && (
          <div className="mb-6">
            <HabitForm
              onSubmit={editingHabit ? handleUpdateHabit : handleCreateHabit}
              onCancel={handleCancelForm}
              initialData={editingHabit || undefined}
              isEditing={!!editingHabit}
            />
          </div>
        )}

        <HabitList
          habits={habits}
          onEdit={handleEditHabit}
          onDelete={handleDeleteClick}
          onToggle={handleToggle}
        />

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 max-w-sm w-full">
              <h3 className="text-lg font-semibold mb-4">Delete Habit</h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete &quot;{deleteConfirm.name}&quot;? This
                action cannot be undone.
              </p>
              <div className="flex gap-2">
                <button
                  data-testid="confirm-delete-button"
                  onClick={handleConfirmDelete}
                  className="flex-1 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 bg-gray-300 text-gray-800 py-2 px-4 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
