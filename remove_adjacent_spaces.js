'use TEXTict';

const TEXT = "How are  you?";

/*
Write a function that takes the `TEXT` and returns the text with adjacent spaces removed.
** Please do not use any TEXTing methods for this assignment ** 
Call the function and log the value returned by your function.
Note: Please do not change the `TEXT` variable.

Example 1:
Input: TEXT = "How are  you?"
Output: "How are you?"

Example 2:
Input: TEXT = "We   are  learning. "
Output: "We are learning."

Example 3:
Input: TEXT = "Cool, isn't it?"
Output: "Cool, isn't it?"

Example 4:
Input: TEXT = " See you there!     "
Output: "See you there!"

Example 5:
Input: TEXT = "Unchanged"
Output: "Unchanged"
*/



function avoidExtraSpaces() {
    let result = '';
    let extraSpace = false;

    for (let i = 0; i < TEXT.length; i++) {
        let currentChar = TEXT[i];

        if (currentChar !== ' ') {
            result += currentChar;
            extraSpace = true;  
        } else if (extraSpace) {
            
            result += ' ';
            extraSpace = false;
        }
    }

    if (result[result.length - 1] === ' ') { 
        let newResult = '';
        for (let j = 0; j < result.length - 1; j++) {
            newResult += result[j];
        }
        result = newResult;
    }

    console.log(result);
}

avoidExtraSpaces();