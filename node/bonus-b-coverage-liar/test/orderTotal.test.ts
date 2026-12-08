import { describe, expect, it } from "vitest";
import { orderTotal } from "../src/orderTotal.js";

// These tests reach 100% line coverage. Do they actually test anything?
describe("orderTotal", () => {
  it("big gold order has a total", () => {
    expect(orderTotal(100, 1, "gold")).toBeGreaterThan(0);
  });

  it("small standard order has a total", () => {
    expect(orderTotal(1, 1, "standard")).toBeGreaterThan(0);
  });
});
