type HabitCardProps = {
  title: string;
  category: string;
  frequency: string;
  progressText: string;
  completed?: boolean;
  icon?: React.ReactNode;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggle?: () => void;
};

export default function HabitCard({
  title,
  category,
  frequency,
  progressText,
  completed = false,
  icon,
  onEdit,
  onDelete,
  onToggle,
}: HabitCardProps) {
  return (
    <div className="w-full max-w-md bg-gray-100 rounded-2xl p-5 shadow-md flex justify-between items-center">
      {/* Left */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            {icon || "💧"}
          </div>

          <div className="flex gap-2 ml-auto">
            <button onClick={onEdit}>✏️</button>
            <button onClick={onDelete}>🗑️</button>
          </div>
        </div>

        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500 uppercase">
          {category} • {frequency}
        </p>

        <div className="flex items-center gap-2 mt-3 text-gray-600 text-sm">
          <span>⏱</span>
          <span>{progressText}</span>
        </div>
      </div>

      {/* Right (Check Button) */}
      <button
        onClick={onToggle}
        className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition
          ${
            completed
              ? "bg-blue-600 border-blue-600 text-white"
              : "border-blue-600 text-blue-600"
          }`}
      >
        ✓
      </button>
    </div>
  );
}
