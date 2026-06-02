export function capitalize(word) {
    return word = word.charAt(0).toUpperCase() + word.slice(1);
}

export function reverseString(word) {
    return reverse_word = word.split('').reverse().join('');
}

export function add(num1, num2) {
    return num1 + num2;
}

export function subtract(num1, num2) {
    return num1 - num2;
}

export function multiply(num1, num2) {
    return num1 * num2;
}

export function divide(num1, num2) {
    return num1 / num2;
}

export function caesarCipher(word, key) {
    let array_of_code = [];
    let array_of_string = word.split('');

    for(let i = 0; i < array_of_string.length; i++) {
        let code = array_of_string[i].charCodeAt(0) + key;
        array_of_code.push(code);
    }
    console.log(array_of_code);
    return String.fromCharCode(...array_of_code);
}

export function analyzeArray(array) {
    let min = 1;
    let max = 0;
    let total_sum = 0;
    let len = array.length;

    for(let i = 0; i < array.length; i++) {
        if(array[i] < min) {
            min = array[i];
        }

        if(array[i] > max) {
            max = array[i];
        }

        total_sum += array[i];
    }

    let avg = total_sum / len;
    
    return {
        "average": avg,
        "min": min,
        "max": max,
        "length": len
    }
}