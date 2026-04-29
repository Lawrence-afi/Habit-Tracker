export function getHabitSlug(name: string): string {
  return (
    name
      .toLowerCase()
      .trim()
      // Replace one or more spaces with a single hyphen
      .replace(/\s+/g, "-")
      // Remove non-alphanumeric characters except hyphens
      .replace(/[^a-z0-9-]/g, "")
  );
}
