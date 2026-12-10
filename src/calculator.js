#!/usr/bin/env node
/**
 * Node.js CLI calculator.
 *
 * Supported operations:
 *   add       (+)  - addition
 *   subtract  (-)  - subtraction
 *   multiply  (*)  - multiplication
 *   divide    (/)  - division (division by zero is rejected with an error)
 *   modulo    (%)  - remainder of a divided by b (modulo by zero is rejected)
 *   power     (^)  - base raised to the exponent
 *   sqrt           - square root of n (negative numbers are rejected)
 *
 * Usage:
 *   node src/calculator.js <operation> <a> <b>
 *   node src/calculator.js sqrt <n>
 *
 * Examples:
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js subtract 10 4  # 6
 *   node src/calculator.js multiply 6 7   # 42
 *   node src/calculator.js divide 8 2     # 4
 *   node src/calculator.js modulo 10 3    # 1
 *   node src/calculator.js power 2 8      # 256
 *   node src/calculator.js sqrt 16        # 4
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

/** Modulo: returns the remainder of a divided by b. Throws if b is zero. */
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed.');
  }
  return a % b;
}

/** Power: returns base raised to the exponent. */
function power(base, exponent) {
  return Math.pow(base, exponent);
}

/** Square root: returns the square root of n. Throws if n is negative. */
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Square root of a negative number is not allowed.');
  }
  return Math.sqrt(n);
}

// Operations that take one operand rather than two.
const unaryOperations = new Set([squareRoot]);

const operations = {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  sqrt: squareRoot,
  '+': add,
  '-': subtract,
  '*': multiply,
  '/': divide,
  '%': modulo,
  '^': power,
};

function usage() {
  return [
    'Usage: node src/calculator.js <operation> <a> <b>',
    '       node src/calculator.js sqrt <n>',
    'Operations: add (+), subtract (-), multiply (*), divide (/), modulo (%), power (^), sqrt',
  ].join('\n');
}

function main(argv) {
  const [operation, ...rawOperands] = argv;
  const fn = operations[operation];

  if (!fn || rawOperands.length !== (unaryOperations.has(fn) ? 1 : 2)) {
    console.error(usage());
    return 1;
  }

  const operands = rawOperands.map(Number);
  if (!operands.every(Number.isFinite)) {
    console.error('Error: operands must be valid numbers.');
    return 1;
  }

  try {
    console.log(fn(...operands));
    return 0;
  } catch (err) {
    console.error(`Error: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot };
