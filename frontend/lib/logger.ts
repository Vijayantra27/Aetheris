export function logInfo(
  message: string
) {
  console.log(
    `[INFO] ${message}`
  );
}

export function logError(
  error: unknown
) {
  console.error(
    "[ERROR]",
    error
  );
}

export function logWarning(
  message: string
) {
  console.warn(
    `[WARNING] ${message}`
  );
}