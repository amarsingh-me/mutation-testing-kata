import { describe, expect, it } from "vitest";
import { PasswordValidator, type ValidationResult } from "../src/passwordValidator.js";

const LENGTH_8 = "password must be at least 8 characters";
const LENGTH_12 = "password must be at least 12 characters";
const DIGITS = "password must contain at least 2 digits";
const CAPITAL = "password must contain at least one capital letter";
const SPECIAL = "password must contain at least one special character";
const SPECIAL_2 = "password must contain at least 2 special characters";

const ok = (): ValidationResult => ({ valid: true, errors: [] });
const fail = (...errors: string[]): ValidationResult => ({ valid: false, errors });

describe("PasswordValidator", () => {
  const validator = new PasswordValidator();

  it.each([
    ["Abcdef12!", ok()],
    ["Abcd12!", fail(LENGTH_8)],
    ["Abcde12!", ok()],
    ["Abcdefg09!", ok()],
    ["Abcdefg1!", fail(DIGITS)],
    ["abcdef12!", fail(CAPITAL)],
    ["Abcdefg12", fail(SPECIAL)],
    ["abc", fail(LENGTH_8, DIGITS, CAPITAL, SPECIAL)],
  ])("validate case %#", (password, expected) => {
    expect(validator.validate(password)).toEqual(expected);
  });

  it.each([
    ["Abcdefg12!?x", ok()],
    ["Abcdef12!?x", fail(LENGTH_12)],
    ["Abcdefgh12!x", fail(SPECIAL_2)],
  ])("validateAdmin case %#", (password, expected) => {
    expect(validator.validateAdmin(password)).toEqual(expected);
  });
});
