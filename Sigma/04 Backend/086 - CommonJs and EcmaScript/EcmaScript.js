// This file uses EcmaScript syntax

// Exporting functions using ES Module syntax
// 'export' allows functions to be accessed in other files
export let add = (p, q) => p + q;  // Arrow function that adds two numbers

export let sub = (p, q) => p - q;  // Arrow function that subtracts two numbers

// Exporting a function using the traditional 'function' syntax
export let mult = function (p, q) {
    return p * q;  // This function multiplies two numbers and returns the result
};

// Default export: Only one default export is allowed per module
// 'export default' is used for functions or variables you want to export as the default from this file
let greet;
export default greet = (name) => {
    console.log(`Hello ${name}`);  // Logs a greeting message with the provided name
};
