# Testing Framework Demo

This toy project uses **Vitest** (a Vite-native test runner) to demonstrate:

- Writing a simple test case
- Running the test suite
- Mocking modules in tests

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run tests:

   ```bash
   npm test
   # or `npx vitest` directly
   ```

## Project Structure

```
/src
  calculator.js         # simple functions and a logger-dependent operation
  logger.js             # exports a log function (will be mocked in tests)
/tests
  calculator.test.js    # Vitest test cases

vitest.config.js        # optional configuration
package.json            # scripts and dependencies
```

## What’s inside

- `tests/calculator.test.js` contains:
  - A basic `add`/`subtract` test suite
  - A mocked logger example using `vi.mock` and `vi.fn`

Feel free to add more functions and tests as needed!
