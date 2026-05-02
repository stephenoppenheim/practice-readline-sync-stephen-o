const readline = require('readline-sync');

// Get user's name and welcome them to the quiz
console.log("\nWelcome to the Great Readline Quiz!");
let userName = readline.question("What is your name? ");
console.log(`Hello, ${userName}! Let's get started with the quiz.\n`);
let score = 0;

// Question 1
console.log("Question 1:\n");
console.log("const sum = '10' + 10;");
console.log("const sumType = typeof sum;\n");
let answer1 = readline.question("What is the value of sumType? ");
const correctAnswer1 = "string";

// Check the user's answer for Question 1
console.log(`\nYou wrote: ${answer1}\n`);
if (answer1.toLowerCase() === correctAnswer1) {
    score++;
    console.log("Correct! The value of sumType is 'string' because the '+' operator concatenates the string '10' with the number 10, resulting in the string '1010'.");
} else {
    console.log("Incorrect. The correct answer is 'string' because the '+' operator concatenates the string '10' with the number 10, resulting in the string '1010'.");
}

// Question 2
console.log("\nQuestion 2:\n");
console.log("const product = '10' * 10;\n");
let answer2 = readline.question("What is the value of product? ");
const correctAnswer2 = 100;

// Check the user's answer for Question 2
console.log(`\nYou wrote: ${answer2}\n`);
if (+answer2 === correctAnswer2) {
    score++;
    console.log("Correct! The value of product is 100 because the '*' operator converts the string '10' to a number and multiplies it by 10.");
} else {
    console.log("Incorrect. The correct answer is 100 because the '*' operator converts the string '10' to a number and multiplies it by 10.");
}

// Question 3
console.log("\nQuestion 3:\n");
console.log("let variableName;\n");
let answer3 = readline.question("What is the value of variableName? ");
const correctAnswer3 = undefined;

// Check the user's answer for Question 3
console.log(`\nYou wrote: ${answer3}\n`);
if (answer3 === correctAnswer3 || answer3.toLowerCase() === "undefined") {
    score++;
    console.log("Correct! The value of variableName is undefined because it has yet to be initialized.");
} else {
    console.log("Incorrect. The correct answer is undefined because variableName has yet to be initialized.");
}

// Question 4
console.log("\nQuestion 4:\n");
console.log("const addingBools = true + true + false + true;\n");
let answer4 = readline.question("What is the value of addingBools? ");
const correctAnswer4 = 3;

// Check the user's answer for Question 4
console.log(`\nYou wrote: ${answer4}\n`);
if (parseInt(answer4) === correctAnswer4) {
    score++;
    console.log("Correct! The value of addingBools is 3 because the '+' operator converts boolean values to 1 or 0, and adds them together.");
} else {
    console.log("Incorrect. The correct answer is 3 because the '+' operator converts boolean values to 1 or 0, and adds them together.");
}

// Question 5
console.log("\nQuestion 5:\n");
console.log("const testVariable;\n");
let answer5 = readline.question("Will this code throw an error? (yes/no) ");
const correctAnswer5 = "yes";

// Check the user's answer for Question 5
console.log(`\nYou wrote: ${answer5}\n`);
if (answer5.toLowerCase() === correctAnswer5) {
    score++;
    console.log("Correct! This will indeed throw an error, due to the const being declared without an initial value.");
} else {
    console.log("Incorrect. This will throw an error due to the const being declared without an initial value.");
}

console.log(`\nQuiz complete! Your final score is ${score} out of 5.`);