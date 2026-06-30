export function sleep(ms: number) {
  return new Promise((resolve) =>
    setTimeout(resolve, ms)
  );
}

export function randomId() {
  return crypto.randomUUID();
}

export function randomColor() {
  return (
    "#" +
    Math.floor(Math.random() * 16777215).toString(16)
  );
}