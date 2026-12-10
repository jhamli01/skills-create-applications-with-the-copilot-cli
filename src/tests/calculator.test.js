const path = require('path');
const { spawnSync } = require('child_process');
const { add, subtract, multiply, divide } = require('../calculator');

const CLI = path.join(__dirname, '..', 'calculator.js');
const runCli = (...args) => spawnSync('node', [CLI, ...args], { encoding: 'utf8' });

describe('add', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('handles negative numbers', () => {
    expect(add(-2, -3)).toBe(-5);
    expect(add(-2, 3)).toBe(1);
  });
  test('handles zero', () => {
    expect(add(0, 0)).toBe(0);
    expect(add(7, 0)).toBe(7);
  });
  test('handles decimals', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
  test('handles large numbers', () => expect(add(1e15, 1e15)).toBe(2e15));
});

describe('subtract', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('can produce negative results', () => expect(subtract(4, 10)).toBe(-6));
  test('handles negative operands', () => expect(subtract(-5, -3)).toBe(-2));
  test('handles zero', () => {
    expect(subtract(5, 0)).toBe(5);
    expect(subtract(0, 5)).toBe(-5);
  });
  test('handles decimals', () => expect(subtract(0.3, 0.1)).toBeCloseTo(0.2));
});

describe('multiply', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('handles negative numbers', () => {
    expect(multiply(-3, 4)).toBe(-12);
    expect(multiply(-3, -4)).toBe(12);
  });
  test('multiplying by zero gives zero', () => {
    expect(multiply(5, 0)).toBe(0);
    expect(multiply(0, 0)).toBe(0);
  });
  test('multiplying by one is identity', () => expect(multiply(9, 1)).toBe(9));
  test('handles decimals', () => expect(multiply(0.5, 0.5)).toBeCloseTo(0.25));
});

describe('divide', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('can produce non-integer results', () => expect(divide(1, 4)).toBe(0.25));
  test('handles negative numbers', () => {
    expect(divide(-10, 2)).toBe(-5);
    expect(divide(-10, -2)).toBe(5);
  });
  test('zero divided by a number is zero', () => expect(divide(0, 5)).toBe(0));
  test('dividing by one is identity', () => expect(divide(9, 1)).toBe(9));
  test('throws on division by zero', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero is not allowed.');
  });
  test('throws on zero divided by zero', () => {
    expect(() => divide(0, 0)).toThrow('Division by zero');
  });
});

describe('CLI', () => {
  test.each([
    ['add', '2', '3', '5'],
    ['subtract', '10', '4', '6'],
    ['multiply', '45', '2', '90'],
    ['divide', '20', '5', '4'],
    ['+', '2', '3', '5'],
    ['-', '10', '4', '6'],
    ['*', '45', '2', '90'],
    ['/', '20', '5', '4'],
  ])('%s %s %s prints %s', (op, a, b, expected) => {
    const result = runCli(op, a, b);
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe(expected);
  });

  test('division by zero exits with an error', () => {
    const result = runCli('divide', '1', '0');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Division by zero');
  });

  test('unknown operation prints usage', () => {
    const result = runCli('pow', '2', '3');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Usage:');
  });

  test('missing operands prints usage', () => {
    const result = runCli('add', '2');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Usage:');
  });

  test('non-numeric operands are rejected', () => {
    const result = runCli('add', 'abc', '3');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('valid numbers');
  });
});
