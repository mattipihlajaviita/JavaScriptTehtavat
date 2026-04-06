/*Write a program that asks the user for numbers until the user
gives zero. The given numbers are printed in the console from
the largest to the smallest. (2p) */

'use strict';

let numbers = [];

let number = parseInt(prompt('Type number (0 to exit)'));

while (number !== 0) {
    numbers.push(number);
    number = parseInt(prompt('Type number (0 to exit)'));
}

numbers.sort()
numbers.reserve()
console.log(numbers);