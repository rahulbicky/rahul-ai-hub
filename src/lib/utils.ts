/**
 * Joins truthy CSS class names into a single space-separated string.
 */
export function cn(
  ...classes: Array<string | undefined | null | false>
): string {
  return classes.filter(Boolean).join(" ");
}
