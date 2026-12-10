const path = require('path');
const { spawnSync } = require('child_process');
const { add, subtract, multiply, divide, modulo, power, squareRoot } = require('../calculator');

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

describe('modulo', () => {
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('returns 0 when evenly divisible', () => expect(modulo(10, 5)).toBe(0));
  test('returns the dividend when it is smaller than the divisor', () => {
    expect(modulo(2, 5)).toBe(2);
  });
  test('result takes the sign of the dividend', () => {
    expect(modulo(-7, 3)).toBe(-1);
    expect(modulo(7, -3)).toBe(1);
  });
  test('handles decimals', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('zero modulo a number is zero', () => expect(modulo(0, 5)).toBe(0));
  test('throws on modulo by zero', () => {
    expect(() => modulo(5, 0)).toThrow('Modulo by zero is not allowed.');
  });
  test('throws on zero modulo zero', () => {
    expect(() => modulo(0, 0)).toThrow('Modulo by zero');
  });
});

describe('power', () => {
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('exponent of zero gives one', () => {
    expect(power(5, 0)).toBe(1);
    expect(power(0, 0)).toBe(1);
  });
  test('exponent of one is identity', () => expect(power(7, 1)).toBe(7));
  test('zero base gives zero', () => expect(power(0, 3)).toBe(0));
  test('handles negative exponents', () => expect(power(2, -2)).toBe(0.25));
  test('handles negative bases', () => {
    expect(power(-2, 3)).toBe(-8);
    expect(power(-2, 2)).toBe(4);
  });
  test('handles fractional exponents', () => expect(power(9, 0.5)).toBe(3));
  test('negative base with fractional exponent is NaN', () => {
    expect(power(-8, 0.5)).toBeNaN();
  });
});

describe('squareRoot', () => {
  test('sqrt(16) = 4', () => expect(squareRoot(16)).toBe(4));
  test('sqrt(0) = 0', () => expect(squareRoot(0)).toBe(0));
  test('sqrt(1) = 1', () => expect(squareRoot(1)).toBe(1));
  test('handles non-perfect squares', () => {
    expect(squareRoot(2)).toBeCloseTo(1.41421356);
  });
  test('handles decimals', () => expect(squareRoot(0.25)).toBe(0.5));
  test('throws on negative numbers', () => {
    expect(() => squareRoot(-1)).toThrow('Square root of a negative number is not allowed.');
    expect(() => squareRoot(-0.0001)).toThrow('negative number');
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
    ['modulo', '5', '2', '1'],
    ['%', '5', '2', '1'],
    ['power', '2', '3', '8'],
    ['^', '2', '3', '8'],
  ])('%s %s %s prints %s', (op, a, b, expected) => {
    const result = runCli(op, a, b);
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe(expected);
  });

  test('sqrt takes a single operand', () => {
    const result = runCli('sqrt', '16');
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe('4');
  });

  test('sqrt of a negative number exits with an error', () => {
    const result = runCli('sqrt', '-4');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('negative number');
  });

  test('sqrt with two operands prints usage', () => {
    const result = runCli('sqrt', '16', '2');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Usage:');
  });

  test('modulo by zero exits with an error', () => {
    const result = runCli('modulo', '5', '0');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Modulo by zero');
  });

  test('binary operation with a single operand prints usage', () => {
    const result = runCli('power', '2');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Usage:');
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
