export function calculateCurrentStreak(
  completions: string[],
  today?: string,
): number {
  if (!completions || completions.length === 0) {
    return 0;
  }

  // Get today's date in YYYY-MM-DD format
  const todayDate = today || new Date().toISOString().split("T")[0];

  // Remove duplicates and sort by date
  const uniqueCompletions = [...new Set(completions)].sort();

  // Check if today is completed
  if (!uniqueCompletions.includes(todayDate)) {
    return 0;
  }

  // Count consecutive days backwards from today
  let streak = 0;
  const currentDate = new Date(todayDate);

  for (let i = uniqueCompletions.length - 1; i >= 0; i--) {
    const completionDate = uniqueCompletions[i];
    const checkDate = currentDate.toISOString().split("T")[0];

    if (completionDate === checkDate) {
      streak++;
      // Move to previous day
      currentDate.setDate(currentDate.getDate() - 1);
    } else if (completionDate < checkDate) {
      // If the completion is before our current check date, streak is broken
      break;
    }
  }

  return streak;
}
