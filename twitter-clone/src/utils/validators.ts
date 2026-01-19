import isEmail from "email-validator";

export function validateEmail(value: string): string | null {
  if (!isEmail.validate(value)) {
    return "Invalid email";
  }
  return null;
}

export function validatePassword(value: string): string | null {
  if (value.length < 8 || value.length > 256) {
    return "Invalid password. Minimum length 8 symbols, maximum length 256 symbols.";
  }
  return null;
}

export function validateFullName(value: string): string | null {
  if (value.length < 1 || value.length > 512) {
    return "Minimum 1 symbol, maximum 512 symbols";
  }
  return null;
}

export function validateNotEmpty(value: string): string | null {
  if (value.length < 1) {
    return "Required Input!";
  }
  return null;
}
