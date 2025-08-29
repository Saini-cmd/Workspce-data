// Theory:
// Node.js is a runtime environment built on the V8 JavaScript engine (the same engine used by Google Chrome).
// It enables JavaScript to run on the server-side, making it possible to write both client-side and server-side code using the same language.
// Node.js is event-driven and non-blocking, allowing it to handle multiple connections efficiently without waiting for previous tasks to finish.

console.log('This is node.js and npm');





// Theory:
// Node.js is widely used in backend development to build scalable web applications, APIs, real-time applications (like chat apps), and much more.
// Its non-blocking nature means it can handle many requests simultaneously, making it suitable for applications that need to manage a lot of I/O operations like database queries or file reading.

const { createServer } = require('node:http');  // Importing 'createServer' from the http module to set up an HTTP server
const { json } = require('node:stream/consumers');  // Importing 'json' from the 'stream/consumers' module (not used in this example but shows how to work with streams)





// Theory:
// In the following part of the code, we define the hostname and port for the server to listen on.
// 'hostname' represents the server's IP address (127.0.0.1 is localhost, which means the server runs on your own machine),
// and 'port' represents the specific port number where the server listens for incoming requests (3000 is a common default port for local servers).

const hostname = '127.0.0.1';  // Localhost address, meaning the server runs on the same machine
const port = 3000;  // Port number on which the server will listen for incoming requests





// Theory:
// This section creates the HTTP server and specifies how the server should handle incoming requests.
// 'createServer' is a function that takes a callback function with two parameters: 'req' (request) and 'res' (response).
// - 'req' is the request object that contains information about the incoming request (like the URL, headers, etc.),
// - 'res' is the response object used to send back the response to the client.
// Inside the callback, we set a response status code (200 means "OK") and specify the content type as 'text/plain'.
// Finally, we send the response back to the client with the message "Hello World!".

const server = createServer((req, res) => {  // Creating the server and handling incoming requests
  res.statusCode = 200;  // Setting the HTTP status code to 200 (indicating a successful request)
  res.setHeader('Content-Type', 'text/plain');  // Setting the response's content type to plain text
  res.end('Hello World!');  // Ending the response and sending the 'Hello World!' message back to the client
});





// Theory:
// This section makes the server listen on the specified port and hostname.
// 'server.listen' binds the server to the provided port (3000) and hostname (127.0.0.1, i.e., localhost).
// When the server successfully starts, the callback function logs a message to the console indicating that the server is running.

server.listen(port, hostname, () => {  // Start the server and have it listen for incoming requests
  console.log(`Server running at http://${hostname}:${port}/`);  // Log the server URL once it is running
});





// Theory:
// npm (Node Package Manager) is a tool that helps manage libraries (called packages) that your Node.js project needs to function.
// npm allows you to install, update, and manage packages that add functionality to your app (e.g., Express for web frameworks, Mongoose for MongoDB integration).
// npm is bundled with Node.js, so you don’t need to install it separately.
// The basic process of working with npm involves initializing a project, installing dependencies, and managing those dependencies in a 'package.json' file.

// How to install packages using npm:
// 1. Run `npm init` to initialize your Node.js project, which creates a 'package.json' file. This file keeps track of all the dependencies and other project settings.
// 2. To install a package, use the command `npm install <package-name>`. For example, `npm install express` installs the Express.js framework for building web servers in Node.js.
// 3. To install development dependencies, like testing frameworks, use `npm install <package-name> --save-dev`.

// Example:
// npm install express  // This command installs the Express framework in your project folder
