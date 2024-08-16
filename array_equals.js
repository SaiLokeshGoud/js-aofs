'use strict';

const ARRAY_1 = [1, 2, 3];
const ARRAY_2 = [1, 2, 3];

/*
Write a function that takes two arrays and returns a boolean. `true` if the arrays are equal, `false` otherwise.
Call the function and log the value returned by your function.
Note: Please do not change the above variables. Also do not use the same names for any variables in your entire code.

Example 1:
Input: ARRAY_1=[1, 2, 3], ARRAY_2=[1, 2, 3]
Output: true

Example 2:
Input: ARRAY_1=[5, 10, 'hello'], ARRAY_2=[5, 10, 'hello']
Output: true

Example 3:
Input: ARRAY_1=[5, 10, 'hi'], ARRAY_2=[5, 10, 'hello']
Output: false

Example 4:
Input: ARRAY_1=[5, 10, ['a', 'b', 'c']], ARRAY_2=[5, 10, ['a', 'b', 'c']]
Output: true

Example 5:
Input: ARRAY_1=[5, 10, ['a', 'b', 'c']], ARRAY_2=[5, 10]
Output: false
*/

function arraysAreEqualOrNot(ARRAY_A, ARRAY_B) {

    let areSame = (ARRAY_A.length === ARRAY_B.length) ? true : false;

    if (ARRAY_A.length == ARRAY_B.length) {

        for (let index1 = 0; index1 < ARRAY_1.length; index1++) {

            if (Array.isArray(ARRAY_A[index1]) && Array.isArray(ARRAY_B[index1])) {

                arraysAreEqualOrNot(ARRAY_A[index1], ARRAY_B[index1]);

            } 
            else if (ARRAY_A[index1] !== ARRAY_B[index1]) {

                areSame = false;

            }
        }
    }

    result = areSame;
}

let result;
arraysAreEqualOrNot(ARRAY_1, ARRAY_2);
console.log(result);
