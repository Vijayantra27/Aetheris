export function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function truncate(
  text: string,
  length = 120
) {
  if (text.length <= length) return text;

  return text.substring(0, length) + "...";
}

export function formatPercentage(
  value: number
) {
  return `${value}%`;
}