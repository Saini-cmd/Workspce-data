// Theory: The 'fs' (File System) module in Node.js allows you to interact with the file system. 
// You can read, write, append, and delete files using both asynchronous (non-blocking) and synchronous (blocking) methods. 
// Asynchronous methods involve callbacks that are executed when the operation completes, while synchronous methods block further execution until done.

import fs from 'fs';  // Required to use the File System module for file operations

// Theory: In this section, we are using asynchronous file methods (writeFile, readFile, appendFile).
// Asynchronous methods allow the program to continue executing other code while waiting for the file operation to complete.
// The callback function is executed once the operation is finished. 
// This is a good example of "callback hell," where each subsequent operation is nested inside the previous one. This structure can make the code harder to maintain when there are more operations.

fs.writeFile('file1.txt', 'This is first line of file1', (error, data) => {
    // Asynchronously writes 'This is first line of file1' to 'file1.txt'
    // If an error occurs, it will be passed into the 'error' parameter. If successful, 'data' will contain the result (which is typically empty for write operations).
    console.log('WRITE COMPLETE\n'); // Log message when write is completed

    fs.readFile('file1.txt', 'utf8', (error, data) => {
        // Asynchronously reads the content of 'file1.txt' with 'utf8' encoding (so it's returned as a string)
        console.log(data);  // Logs the content of 'file1.txt'
        console.log('FIRST READ COMPLETE\n');  // Log when the first read is completed

        fs.appendFile('file1.txt', '\nThis is new line added using append', (error, data) => {
            // Appends a new line to 'file1.txt'
            // This operation does not overwrite the file, but adds content to the end.
            console.log('APPEND COMPLETE\n'); // Log when append is done

            fs.readFile('file1.txt', 'utf8', (error, data) => {
                // Read the file again after appending a new line to verify the change
                console.log(data);  // Logs the updated content of 'file1.txt'
                console.log('SECOND READ COMPLETE\n'); // Log when second read is completed
            });
        });
    });
});



/////////////////////////////  SYNCHRONOUS FILE METHODS  ////////////////////////////

// Theory: This section demonstrates the synchronous (blocking) file methods (writeFileSync, readFileSync, appendFileSync).
// Synchronous methods block the execution of code until the operation completes. 
// This can lead to slower execution, but is useful when you need to perform operations in a specific order.

fs.writeFileSync('file2.txt', 'This is file2 and it uses sync');
// Synchronously writes 'This is file2 and it uses sync' to 'file2.txt'
// The program pauses here until the file is written, which ensures the file exists before moving on.

console.log('SYNC WRITE COMPLETE\n'); // Log when sync write is complete

let x = fs.readFileSync('file2.txt', 'utf8');
// Synchronously reads the content of 'file2.txt' with 'utf8' encoding (returns a string)
console.log(x);  // Logs the content of 'file2.txt'
console.log('FIRST SYNC READ COMPLETE\n');  // Log when the first sync read is completed

fs.appendFileSync('file2.txt', '\nThis is a new line using sync append');
// Synchronously appends a new line to 'file2.txt'. The program pauses here until this operation is done.
console.log('SYNC APPEND COMPLETE\n');  // Log when sync append is complete

let y = fs.readFileSync('file2.txt', 'utf8');
// Synchronously reads the updated content of 'file2.txt'
console.log(y);  // Logs the updated content of 'file2.txt'
console.log('SECOND SYNC READ COMPLETE\n\n\n\n');  // Log when second sync read is completed



// Summary of the concepts:

// 1. Asynchronous methods (e.g., fs.writeFile, fs.readFile, fs.appendFile) allow the program to continue executing other code while waiting for the file operation to finish. 
//    These methods are preferred when you want to avoid blocking the execution of your program, especially in server-side applications where performance is critical.

// 2. Synchronous methods (e.g., fs.writeFileSync, fs.readFileSync, fs.appendFileSync) block the program's execution until the operation completes. 
//    These methods are simpler to understand but should be used cautiously in performance-critical situations, as they can slow down the program if used excessively.
