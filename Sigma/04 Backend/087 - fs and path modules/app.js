// ===================== THEORY: fs/promises =====================

/* 
The 'fs/promises' module is a part of Node.js that allows you to work with the file system using Promises.
This helps avoid callback hell and allows you to use 'async/await' syntax for handling asynchronous file system operations.
In this code, we are performing tasks like writing, reading, and appending to a file asynchronously using this module.
*/

// Import the 'fs/promises' module to use asynchronous file system methods
import fs from 'fs/promises';

// Write data to a file asynchronously. This creates 'file3.txt' with the content specified.
fs.writeFile('file3.txt', 'This is file3 created using fs/promises');

// Log to console that the write operation is complete
console.log('PROMISE WRITE COMPLETE\n');

// ===================== THEORY: Asynchronous Read =====================

/* 
Here, we are reading the content of 'file3.txt' asynchronously using 'fs.readFile' method.
Since this is an asynchronous operation, we use the 'await' keyword to pause the execution until the file is fully read.
*/

let x = await fs.readFile('file3.txt', 'utf8');  // Read 'file3.txt' with 'utf8' encoding to get the content as a string
console.log(x);  // Log the content of the file to the console
console.log('FIRST PROMISE READ COMPLETE\n');

// ===================== THEORY: Asynchronous Append =====================

/* 
Next, we are appending some new data to 'file3.txt' using the 'fs.appendFile' method.
Again, this is an asynchronous operation that returns a Promise.
*/

fs.appendFile('file3.txt', '\nThis is a new line using promise append');  // Append a new line to 'file3.txt'
console.log('PROMISE APPEND COMPLETE\n');

// ===================== THEORY: Second Read After Append =====================

/* 
After appending data, we read the file again to verify the new content. The same asynchronous read operation is used here.
*/

let y = await fs.readFile('file3.txt', 'utf8');  // Read the updated 'file3.txt' again
console.log(y);  // Log the updated content of the file
console.log('SECOND PROMISE READ COMPLETE\n\n\n');








// ===================== THEORY: path module =====================

/* 
The 'path' module in Node.js provides utilities for working with and manipulating file paths.
It helps in tasks like joining paths, resolving absolute paths, and extracting parts of paths like directories, file names, or extensions.
This is useful in cross-platform development where paths differ between operating systems.
*/

// Import the 'path' module to work with file paths
import path from 'path';

// Define a sample file path to demonstrate path methods
let mypath = '/user/folder/subfolder/file.txt';

// Join multiple path segments into one, normalizing the result for cross-platform compatibility
const fullPath = path.join('folder', 'subfolder', 'file.txt');
console.log(fullPath);  // This will print the normalized path: 'folder/subfolder/file.txt'

// Resolve an absolute path from the given segments. 'path.resolve' will resolve to an absolute path based on the current working directory.
const absolutePath = path.resolve('folder', 'subfolder', 'file.txt');
console.log(absolutePath);  // This will print the absolute path, like '/user/folder/subfolder/file.txt'

// Get the directory name from a file path. This returns the path of the folder containing the file.
const dir = path.dirname(mypath);
console.log(dir);  // This will print '/user/folder/subfolder'

// Get the base name (file name) from a path. This returns only 'file.txt' without the full path.
const base = path.basename(mypath);
console.log(base);  // This will print 'file.txt'

// Get the base name (file name) without the extension. In this case, it will remove '.txt' from 'file.txt'.
const baseWithoutExt = path.basename(mypath, '.txt');
console.log(baseWithoutExt);  // This will print 'file'

// Get the extension of the file from the path. This returns the file extension (e.g., '.txt').
const ext = path.extname(mypath);
console.log(ext);  // This will print '.txt'
