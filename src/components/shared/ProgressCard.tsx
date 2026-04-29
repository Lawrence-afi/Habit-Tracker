type ProgressCardProps = {
  title?: string;
  subtitle?: string;
  progress: number; // 0 - 100
};

export default function ProgressCard({
  title = "Daily Progress",
  subtitle = "You're doing better than 85% of users today!",
  progress,
}: ProgressCardProps) {
  return (
    <div className="w-full max-w-md bg-blue-600 text-white rounded-2xl p-6 shadow-lg">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-sm opacity-90 mb-4">{subtitle}</p>

      {/* Progress bar */}
      <div className="w-full h-3 bg-blue-400/40 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-3 text-sm font-medium">{progress}% Complete</p>
    </div>
  );
}
