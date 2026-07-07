'use strict';

const { add, subtract, multiply, divide } = require('../src/utils/calculator');

describe('calculator', () => {
  describe('add', () => {
    test('adds positive integers', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('adds negatives and zeros', () => {
      expect(add(-2, 3)).toBe(1);
      expect(add(0, 0)).toBe(0);
    });
  });

  describe('subtract', () => {
    test('subtracts integers', () => {
      expect(subtract(5, 3)).toBe(2);
      expect(subtract(3, 5)).toBe(-2);
    });
  });

  describe('multiply', () => {
    test('multiplies integers', () => {
      expect(multiply(4, 3)).toBe(12);
      expect(multiply(-4, 3)).toBe(-12);
    });

    test('handles floating point', () => {
      expect(multiply(0.1, 0.2)).toBeCloseTo(0.02, 10);
    });
  });

  describe('divide', () => {
    test('divides integers', () => {
      expect(divide(6, 3)).toBe(2);
      expect(divide(-6, 3)).toBe(-2);
    });

    test('handles floating point', () => {
      expect(divide(0.3, 0.1)).toBeCloseTo(3, 10);
    });

    test('throws on division by zero', () => {
      expect(() => divide(1, 0)).toThrow('Division by zero');
    });
  });
});
