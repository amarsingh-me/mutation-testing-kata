import { describe, expect, it } from "vitest";
import { orderTotal } from "../src/orderTotal.js";

describe("orderTotal", () => {
  it.each([
    [1, 1, "standard", 6], // small orders pay 5 shipping
    [10, 5, "standard", 55], // exactly 50 still pays shipping
    [51, 1, "standard", 51], // above 50 ships free
    [99, 1, "standard", 99], // no bulk discount below 100
    [100, 1, "standard", 90], // 10% off at 100
    [10, 10, "gold", 95], // gold: 5% off
    [1, 1, "gold", 5.95], // gold discount applies before shipping
    [100, 1, "gold", 85.5], // both discounts stack
  ])("orderTotal case %#", (quantity, unitPrice, tier, expected) => {
    expect(orderTotal(quantity, unitPrice, tier)).toBeCloseTo(expected, 9);
  });
});
