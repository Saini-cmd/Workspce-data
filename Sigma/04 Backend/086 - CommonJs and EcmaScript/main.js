// -----------------------------
// Theory: CommonJS
// -----------------------------
// CommonJS is a module system used primarily in Node.js. 
// You use 'require' to import modules and 'exports' or 'module.exports' to export values, functions, or objects.
// This system is synchronous and works well in server-side environments like Node.js.





// -----------------------------
// Theory: ECMAScript (ES Modules)
// -----------------------------
// ECMAScript (ES) Modules use the 'import' and 'export' syntax for working with modules.
// ES Modules use 'import' to bring in functionalities from other files and 'export' to expose them.
// Unlike CommonJS, ES Modules are asynchronous and have static structure, meaning the imports are resolved before code execution.





// -----------------------------
// Example code showing both syntaxes

// Importing using CommonJS syntax
let ans = require('./CommonJs.js');  // Importing from the 'CommonJs.js' file

console.log(ans);  // Output the entire object from CommonJs
console.log(ans.a);  // Access the 'a' variable exported from CommonJs
console.log(ans.b);  // Access the 'b' variable exported from CommonJs
console.log(ans.x());  // Call the 'x' function exported from CommonJs
console.log(ans.y());  // Call the 'y' function exported from CommonJs



// Importing using ECMAScript syntax
import { add, sub, mult } from './EcmaScript.js';  // Importing specific functions from EcmaScript.js
import gt from './EcmaScript.js';  // Importing the default export from EcmaScript.js

console.log(add(3, 2));  // Using the 'add' function
console.log(sub(12, 3));  // Using the 'sub' function
console.log(mult(5, 4));  // Using the 'mult' function
gt('Sam');  // Calling the default export 'greet' function, passing 'Sam' as an argument





// -----------------------------
// Theory: Key Differences Between CommonJS and ECMAScript
// -----------------------------
// 1. Importing:
//   - CommonJS uses 'require()' while ECMAScript uses 'import'.
// 2. Exporting:
//   - CommonJS uses 'exports' or 'module.exports' to export, while ECMAScript uses 'export' or 'export default'.
// 3. Syntax:
//   - ECMAScript modules are asynchronous (imports happen before execution), while CommonJS modules are synchronous.
// 4. Compatibility:
//   - CommonJS works in Node.js, while ECMAScript modules are becoming the standard in modern JavaScript (used in both Node.js and browsers).
