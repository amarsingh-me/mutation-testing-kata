import { describe, expect, it } from "vitest";
import { StringCalculator } from "../src/stringCalculator.js";

describe("StringCalculator", () => {
  it("can be created", () => {
    expect(new StringCalculator()).toBeDefined();
  });
});
