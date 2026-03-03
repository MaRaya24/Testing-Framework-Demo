import { describe, it, expect, vi } from "vitest";
import { add, subtract, doOperation } from "../src/calculator.js";

// simple test cases
describe("calculator functions", () => {
  it("adds two numbers", () => {
    expect(add(1, 2)).toBe(3);
  });

  it("subtracts two numbers", () => {
    expect(subtract(5, 3)).toBe(2);
  });
});

//  example
vi.mock("../src/logger.js", () => {
  return {
    log: vi.fn(),
  };
});

import { log } from "../src/logger.js";

describe("doOperation with mocked logger", () => {
  it("calls logger and returns correct result", () => {
    const result = doOperation("add", 4, 6);
    expect(result).toBe(10);
    expect(log).toHaveBeenCalledWith("Operation add on 4,6 = 10");
  });
});