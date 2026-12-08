import { describe, expect, it } from "vitest";
import { StringCalculator } from "../src/stringCalculator.js";

describe("StringCalculator", () => {
  const calc = new StringCalculator();

  it.each([
    ["", 0],
    ["1", 1],
    ["0", 0],
    ["1,2", 3],
    ["1,2,3,4", 10],
    ["12,30", 42],
    ["1\n2,3", 6],
    ["//;\n1;2", 3],
    ["//;\n1;2,3\n4", 10],
    ["// \n1 2", 3],
    ["0,2", 2],
    ["2,1001", 2],
    ["2,1000", 1002],
    ["//[***]\n1***2", 3],
    ["//[*][%]\n1*2%3", 6],
    ["//[**][%%]\n1**2%%3", 6],
    // a long delimiter is matched as a whole, never character by character
    ["//[a1]\n21a13", 24],
  ])("add case %#", (numbers, expected) => {
    expect(calc.add(numbers)).toBe(expected);
  });

  it("rejects a negative number", () => {
    expect(() => calc.add("1,-2")).toThrow(new Error("negatives not allowed: -2"));
  });

  it("lists every negative number", () => {
    expect(() => calc.add("-1,2,-3")).toThrow(new Error("negatives not allowed: -1, -3"));
  });
});
