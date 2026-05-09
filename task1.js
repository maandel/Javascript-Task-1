// Task 1: Write a JavaScript statement that asks the user for input and reverses it.
let userInputStr = prompt("Task 1: Please enter a string to reverse:");
if (userInputStr !== null) {
    let reversedStr = userInputStr.split('').reverse().join('');
    console.log(`Reversed string of '${userInputStr}': ${reversedStr}`);
    alert(`Task 1 - Reversed string: ${reversedStr}`);
}

// Task 2: Write short notes on the following data types and give 3 methods that can be used with them:
/*
a. String data type:
The String data type in JavaScript is used to represent and manipulate a sequence of characters (text). 
Strings are enclosed in single quotes (''), double quotes (""), or backticks (``). 
Strings are immutable, meaning once created, their values cannot be changed directly.

3 Methods for String:
1. toUpperCase(): Converts all characters in the string to uppercase.
2. toLowerCase(): Converts all characters in the string to lowercase.
3. split(): Splits a string into an array of substrings based on a specified separator.

b. Number data type:
The Number data type represents numeric values, both integers (e.g., 42) and floating-point numbers (e.g., 3.14). 
Unlike some other languages, JavaScript does not have separate types for integers and floats; all numbers are represented as 64-bit floating-point values.

3 Methods for Number:
1. toFixed(): Formats a number using fixed-point notation (rounds to a specified number of decimals).
2. toString(): Converts a number to its string representation.
3. toPrecision(): Formats a number to a specified length.
*/

// Task 3: Write an if statement that checks a variable and prints out a remark
function evaluateScore(score) {
    if (isNaN(score) || score < 0 || score > 100) {
        return "invalid score";
    } else if (score >= 70 && score <= 100) {
        return "Excellent";
    } else if (score >= 60 && score <= 69) {
        return "Very good";
    } else if (score >= 50 && score <= 59) {
        return "Good";
    } else if (score >= 40 && score <= 49) {
        return "Poor";
    } else if (score >= 0 && score <= 39) {
        return "Very poor";
    } else {
        return "invalid score";
    }
}

let userInputScore = prompt("Task 3: Please enter a score to evaluate (0-100):");
if (userInputScore !== null) {
    let numericScore = Number(userInputScore);
    let remark = evaluateScore(numericScore);
    console.log(`Score entered: ${numericScore}, Remark: ${remark}`);
    alert(`Task 3 - Score: ${userInputScore}\nRemark: ${remark}`);
}
