import {
    capitalize,
    reverseString,
    add,
    subtract,
    multiply,
    divide,
    caesarCipher,
    analyzeArray
} from './index.js'

test('capitalize word', () => {
    expect(capitalize('boy')).toBe('Boy');
});

test('reverse word', () => {
    expect(reverseString('hello')).toBe('olleh');
});

test('add two numbers', () => {
    expect(add(1, 2)).toBe(3);
});

test('subtract two numbers', () => {
    expect(subtract(5,2)).toBe(3);
});

test('multiply two numbers', () => {
    expect(multiply(2,5)).toBe(10);
});

test('divide two numbers', () => {
    expect(divide(10,5)).toBe(2);
});

test('cipher word', () => {
    expect(caesarCipher('Hello', 3)).toBe('Khoor');
});

test('analyze array', () => {
   expect(analyzeArray([1,8,3,4,2,6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    });
});