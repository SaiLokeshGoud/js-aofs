'use strict';

const OBJECT_1 = { name: 'Raju', age: 21 };
const OBJECT_2 = { name: 'Ravi', age: 21 };

/*
Write a function that takes two objects and returns a boolean. `true` if the objects are equal, `false` otherwise.
Call the function and log the value returned by your function.
Note: Please do not change the above variables. Also do not use the same names for any variables in your entire code.

Example 1:
Input: OBJECT_1 = {name: 'Raju', age: 21}, OBJECT_2 = {name: 'Ravi', age: 21}
Output: false

Example 2:
Input: OBJECT_1 = {name: 'Ravi', age: 21}, OBJECT_2 = {name: 'Ravi', age: 21}
Output: true

Example 3:
Input: OBJECT_1 = {name: 'Ravi', age: 21, location: 'Hyderabad'}, OBJECT_2 = {name: 'Ravi', age: 21}
Output: false

Example 4:
Input: OBJECT_1 = {name: 'Ravi', age: 21, address: {pincode: 123456, location: 'Hyderabad'}}, OBJECT_2 = {name: 'Ravi', age: 21, address: {pincode: 123456, location: 'Hyderabad'}}
Output: true

Example 5:
Input: OBJECT_1 = {page: 10, chapter: 'Building webpages'}, OBJECT_2 = {name: 'Ravi', age: 21, address: {pincode: 123456, location: 'Hyderabad'}}
Output: false
*/

function compareOBJECT_Objects(OBJECT_A, OBJECT_B) {

    const OBJECT_A_Keys = Object.keys(OBJECT_A);
    const OBJECT_B_Keys = Object.keys(OBJECT_B);
    let areEqual = (OBJECT_A_Keys.length === OBJECT_B_Keys.length) ? true : false;
    if (areEqual === true) {
        for (let key of OBJECT_A_Keys) {
            if (OBJECT_A[key] !== OBJECT_B[key]) {
                areEqual = false;
            }
        }
    }
    console.log(areEqual);
}

compareOBJECT_Objects(OBJECT_1, OBJECT_2);
