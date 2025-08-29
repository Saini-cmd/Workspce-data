// Required Modules
const express = require('express')   // Import the Express library for handling HTTP requests.
const app = express()               // Create an Express application instance.
const port = 3000                   // Define the port number the server will listen on.

app.use(express.static('public'));       // Serve static files (like images, CSS, JS) from the 'public' directory








/*
  Theory: Handling GET, POST, PUT, and DELETE requests
  The Express application can handle different types of HTTP requests, such as GET, POST, PUT, and DELETE, 
  each corresponding to different actions on resources. GET is used for retrieving data, POST is used for creating data, 
  PUT is used for updating existing data, and DELETE is used for removing data. 
  In this section, we define routes for each request method.
*/



/*
  Theory: Serving HTML files
  The `res.sendFile()` method in Express is used to serve static files such as HTML, CSS, and JavaScript. 
  In this code, the `GET` request handler serves an HTML file located in the 'public' directory.
*/

// Handling GET request for root URL by serving an HTML file for it
app.get('/', (req, res) => {
    res.sendFile('public/test.html', { root: __dirname }); // Serve the 'test.html' file from the 'public' folder as a response to a GET request
})

// Handling POST request for root URL
app.post('/', (req, res) => {
    console.log('Received a POST request');   // Log a message to the console
    res.send('POST request was made');        // Send a response indicating a POST request was received
})

// Handling PUT request for root URL
app.put('/', (req, res) => {
    console.log('Received a PUT request');    // Log a message to the console
    res.send('PUT request was made');         // Send a response indicating a PUT request was received
})

// Handling DELETE request for root URL
app.delete('/', (req, res) => {
    console.log('Received a DELETE request'); // Log a message to the console
    res.send('DELETE request was made');      // Send a response indicating a DELETE request was received
})








/* 
  Theory: Chaining of requests on the same route
  Express allows chaining of different HTTP methods for the same route. This technique lets you handle multiple 
  request types in a single block of code. However, it is often recommended to use separate handlers for clarity. 
  In this section, the same set of request handlers (GET, POST, PUT, DELETE) are chained together. 
  The code below is commented out but demonstrates how to chain request handlers.

*/

// Chaining GET, POST, PUT, DELETE requests for the same route
/*
app.get('/', (req, res) => {
    res.sendFile('public/test.html', { root: __dirname });
}).post('/', (req, res) => {
    console.log('Received a POST request');
    res.send('POST request was made');
}).put('/', (req, res) => {
    console.log('Received a PUT request');
    res.send('PUT request was made');
}).delete('/', (req, res) => {
    console.log('Received a DELETE request');
    res.send('DELETE request was made');
})
*/








/*
  Theory: Routing
  In Express, routing is the mechanism for mapping URL patterns to specific request handlers. Routes are defined 
  with methods like `app.get()`, `app.post()`, etc., each corresponding to a different HTTP method. 
  This section demonstrates routing by using middleware for different paths like '/blog' and '/about'.
*/

// Using created routers for handling routes
const blog = require('./routes/blog');  // Import the router for the blog section
const about = require('./routes/about'); // Import the router for the about section

// Mount the 'blog' and 'about' routers on specific paths
app.use('/blog', blog);   // Handle all requests starting with '/blog' using the 'blog' router
app.use('/about', about);  // Handle all requests starting with '/about' using the 'about' router








// Starting the server and listening on the specified port
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);  // Log a message when the server is running
})
