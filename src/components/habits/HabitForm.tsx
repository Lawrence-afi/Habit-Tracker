"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { validateHabitName } from "@/lib/validators";
import { Habit } from "@/types/habit";

export type HabitFormData = {
  name: string;
  description: string;
  frequency: "daily";
};

type HabitFormProps = {
  onSubmit: (data: HabitFormData) => void;
  onCancel?: () => void;
  initialData?: Habit;
  isEditing?: boolean;
};

export function HabitForm({
  onSubmit,
  onCancel,
  initialData,
  isEditing,
}: HabitFormProps) {
  const [nameError, setNameError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<HabitFormData>({
    defaultValues: {
      name: initialData?.name || "",
      description: initialData?.description || "",
      frequency: "daily",
    },
  });

  const handleFormSubmit = (data: HabitFormData) => {
    const validation = validateHabitName(data.name);

    if (!validation.valid) {
      setNameError(validation.error);
      return;
    }

    setNameError(null);
    onSubmit({
      ...data,
      name: validation.value,
    });

    if (!isEditing) {
      reset();
    }
  };

  return (
    <form
      data-testid="habit-form"
      onSubmit={handleSubmit(handleFormSubmit)}
      className="bg-white p-4 rounded-lg shadow-md"
    >
      <div className="mb-4">
        <label
          htmlFor="habit-name-input"
          className="block text-sm font-medium text-gray-700"
        >
          Habit Name *
        </label>
        <input
          id="habit-name-input"
          data-testid="habit-name-input"
          type="text"
          {...register("name")}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter habit name"
        />
        {nameError && <p className="mt-1 text-sm text-red-600">{nameError}</p>}
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div className="mb-4">
        <label
          htmlFor="habit-description-input"
          className="block text-sm font-medium text-gray-700"
        >
          Description
        </label>
        <textarea
          id="habit-description-input"
          data-testid="habit-description-input"
          {...register("description")}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter description (optional)"
          rows={3}
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="habit-frequency-select"
          className="block text-sm font-medium text-gray-700"
        >
          Frequency
        </label>
        <select
          id="habit-frequency-select"
          data-testid="habit-frequency-select"
          {...register("frequency")}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="daily">Daily</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button
          data-testid="habit-save-button"
          type="submit"
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {isEditing ? "Update" : "Create"} Habit
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
