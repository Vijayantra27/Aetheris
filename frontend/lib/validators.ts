export function validateEmail(
  email: string
) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email
  );
}

export function validatePassword(
  password: string
) {
  return password.length >= 8;
}

export function validateName(
  name: string
) {
  return name.trim().length >= 2;
}