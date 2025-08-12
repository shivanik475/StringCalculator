import {add} from './stringCalculator';

describe('String Calculator', () => {
   test('empty string returns 0', () => {
    expect(add('')).toBe(0);
  });

  test('single number returns the number', () => {
    expect(add('7')).toBe(7);
  });

  test('two numbers comma delimited return sum', () => {
    expect(add('1,2')).toBe(3);
  });

  test('two numbers newline delimited return sum', () => {
    expect(add('1\n2')).toBe(3);
  });
  test('three numbers return sum', () => {
    expect(add('1,2,3')).toBe(6);
  });

  test('custom delimiter returns sum', () => {
    expect(add('//;\n1;2')).toBe(3);
  });

  test('negative numbers throw error', () => {
    expect(() => add('1,-2,3')).toThrow('Negative numbers not allowed: -2');
  });
  test('numbers bigger than 1000 are ignored', () => {
    expect(add('2,1001')).toBe(2);
  });

  test('multiple custom delimiters return sum', () => {
    expect(add('//[;][%]\n1;2%3')).toBe(6);
  });

  test('handles multiple delimiters with different lengths', () => {
    expect(add('//[***][%%]\n1***2%%3')).toBe(6);
  });

  test('handles multiple delimiters with different characters', () => {
    expect(add('//[;][|]\n1;2|3')).toBe(6);
  });

  test('handles multiple delimiters with different lengths and characters', () => {
    expect(add('//[***][|][%]\n1***2|3%4')).toBe(10);
  });

  test('handles multiple delimiters with different characters and lengths', () => {
    expect(add('//[%][|||][**]\n1%2|||3**4')).toBe(10);
  });
});