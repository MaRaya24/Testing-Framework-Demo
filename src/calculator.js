// Simple calculator with two functions
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

// A function that uses a logger, for mocking demo
import { log } from "./logger.js";
export function doOperation(op, a, b) {
  const result = op === "add" ? add(a, b) : subtract(a, b);
  log(`Operation ${op} on ${a},${b} = ${result}`);
  return result;
}