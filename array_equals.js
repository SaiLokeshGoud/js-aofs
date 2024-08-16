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

function arraysAreEqualOrNot() {

    let areSame = (ARRAY_1.length === ARRAY_2.length) ? true : false;

    if (ARRAY_1.length == ARRAY_2.length) {

        for (let index1 = 0; index1 < ARRAY_1.length; index1++) {

            if (ARRAY_1[index1] !== ARRAY_2[index1]) {

                areSame = false;

            }

        }

    }

    console.log(areSame);

}

arraysAreEqualOrNot();
