import multiply, { add, subtract } from './mathModule.js';
import { toUpperCase, toLowerCase } from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';
import { addAndLogUpper } from './mathModule.js';

addAndLogUpper(10, 20);
console.log('Multiply: ', multiply(4, 5));
console.log('Subtract: ', subtract(5, 3));
console.log('Uppercase: ', toUpperCase('hello world!'));

console.log('Max: ', findMax([1, 2, 3, 4, 5]));
console.log('Reversed: ', reverseArray([1, 2, 3]));

console.log(toUpperCase('the answer is ' + (multiply(findMax([1, 8, 9, 4, 12])), 5)));