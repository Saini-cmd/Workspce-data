// This file uses CommonJs syntax

// Exporting values using CommonJS syntax
// 'exports' is used to expose variables and functions outside this module for use in other files
exports.a = 35;  // Exporting a number '35' under the variable 'a'
exports.b = 'apple';  // Exporting a string 'apple' under the variable 'b'

// Exporting a function using CommonJS syntax
// This is an arrow function assigned to 'exports.x', making it available in other files
exports.x = () => {
    console.log('Using CommonJs');  // When this function is called, it will log this message
};

// Exporting a function using CommonJS syntax (alternative way with function expression)
// 'exports.y' can be called in other files to log 'ABCD'
exports.y = function () {
    console.log('ABCD');  // This function will log 'ABCD' when called
};
