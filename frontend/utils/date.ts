export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function currentDate() {
  return new Date();
}

export function currentTimestamp() {
  return Date.now();
}