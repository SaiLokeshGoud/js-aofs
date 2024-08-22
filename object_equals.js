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

function compareValuesOfObjects(objectA, objectB) {
    if (objectA !== null && objectB !== null) {
        const objectAKeys = Object.keys(objectA);
        const objectBKeys = Object.keys(objectB);
        if (objectAKeys.length !== objectBKeys.length) {
            return false;
        }
        for (let key of objectAKeys) {
            const innerobjA = objectA[key];
            const innerobjB = objectB[key];
            if (typeof innerobjA === 'object' && typeof innerobjB === 'object' && innerobjA !== null && innerobjB !== null) {
                if (compareValuesOfObjects(innerobjA, innerobjB) === false) {
                    return false;
                }
            }
            else if (innerobjA !== innerobjB) {
                return false;
            }
        }
        return true;
    }
    return true;
}

const result = compareValuesOfObjects(OBJECT_1, OBJECT_2);
console.log(result); 
