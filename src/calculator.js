#!/usr/bin/env node
/**
 * Node.js CLI calculator.
 *
 * Supported operations (the four basic operations only):
 *   add       (+)  - addition
 *   subtract  (-)  - subtraction
 *   multiply  (*)  - multiplication
 *   divide    (/)  - division (division by zero is rejected with an error)
 *
 * Usage:
 *   node src/calculator.js <operation> <a> <b>
 *
 * Examples:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 10 4  # 6
 *   node src/calculator.js multiply 6 7   # 42
 *   node src/calculator.js divide 8 2     # 4
 */

/** Addition: returns a + b. */
function add(a, b) {
  return a + b;
}

/** Subtraction: returns a - b. */
function subtract(a, b) {
  return a - b;
}

/** Multiplication: returns a * b. */
function multiply(a, b) {
  return a * b;
}

/** Division: returns a / b. Throws if b is zero. */
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed.');
  }
  return a / b;
}

const operations = {
  add,
  subtract,
  multiply,
  divide,
  '+': add,
  '-': subtract,
  '*': multiply,
  '/': divide,
};

function usage() {
  return [
    'Usage: node src/calculator.js <operation> <a> <b>',
    'Operations: add (+), subtract (-), multiply (*), divide (/)',
  ].join('\n');
}

function main(argv) {
  const [operation, rawA, rawB] = argv;
  const fn = operations[operation];

  if (!fn || argv.length !== 3) {
    console.error(usage());
    return 1;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    console.error('Error: both operands must be valid numbers.');
    return 1;
  }

  try {
    console.log(fn(a, b));
    return 0;
  } catch (err) {
    console.error(`Error: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide };
