import { describe, expect, it } from "vitest";
import { PasswordValidator } from "../src/passwordValidator.js";

describe("PasswordValidator", () => {
  it("can be created", () => {
    expect(new PasswordValidator()).toBeDefined();
  });
});
