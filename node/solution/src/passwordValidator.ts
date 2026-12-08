export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

function count(password: string, predicate: (c: string) => boolean): number {
  return [...password].filter(predicate).length;
}

const isDigit = (c: string) => c >= "0" && c <= "9";
const isUpperCase = (c: string) => c !== c.toLowerCase();
const isSpecial = (c: string) => !/[\p{L}\p{N}]/u.test(c);

function check(password: string, minLength: number, minSpecial: number): ValidationResult {
  const errors: string[] = [];
  if (password.length < minLength) {
    errors.push(`password must be at least ${minLength} characters`);
  }
  if (count(password, isDigit) < 2) {
    errors.push("password must contain at least 2 digits");
  }
  if (count(password, isUpperCase) < 1) {
    errors.push("password must contain at least one capital letter");
  }
  if (count(password, isSpecial) < minSpecial) {
    errors.push(
      minSpecial === 1
        ? "password must contain at least one special character"
        : `password must contain at least ${minSpecial} special characters`,
    );
  }
  return { valid: errors.length === 0, errors };
}

export class PasswordValidator {
  validate(password: string): ValidationResult {
    return check(password, 8, 1);
  }

  validateAdmin(password: string): ValidationResult {
    return check(password, 12, 2);
  }
}
