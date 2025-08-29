// Theory: Middleware in Express
/*
Middleware in Express is a function that has access to the request (req), response (res), and the next function in the application’s request-response cycle. It can modify the request or response, or end the request-response cycle. Middleware functions are executed in the order they are defined in the code. They are commonly used for tasks like logging, authentication, error handling, serving static files, etc.
*/

// Importing required modules
const express = require('express');
const fs = require("fs");
const about = require('./routes/about');  // Importing custom route for about page
const app = express();
const port = 3000;








// Theory: Built-in Middleware
/*
Express has built-in middleware functions that perform various tasks, such as parsing incoming requests, handling static files, etc.
One common built-in middleware is 'express.static' which serves static files such as images, CSS, and JavaScript.
*/

// Built-in middleware to serve static files (e.g., images, CSS)
app.use(express.static('public')); // Serve files in the "public" folder as static files








// Middleware to handle '/about' route
app.use('/about', about);  // This tells Express to use the 'about' route for requests to '/about'








// Theory: Application-level Middleware
/*
Application-level middleware is middleware that is applied to all incoming requests in your application.
It can be used for things like logging, security checks, or request handling that should apply to all routes.
*/

// Application-level middleware to log "MW1" to the console for all incoming requests
app.use((req, res, next) => {
    console.log('\nMW1');  // Log a simple message for debugging
    next();  // Pass control to the next middleware function
})

// Application-level middleware to log time and request method in a 'logs.txt' file for all incoming requests
app.use((req, res, next) => {
    console.log('MW2');  // Log a message for debugging
    const timestamp = Date.now();  // Get the current timestamp
    const date = new Date(timestamp);  // Create a Date object using the timestamp
    const log = 'Time -> ' + date.toString() + ' | Method : ' + req.method;  // Create a log string with the date and HTTP method
    console.log(log);  // Print the log to the console
    fs.appendFileSync('logs.txt', `${log}\n`);  // Append the log to a file named 'logs.txt'
    next();  // Pass control to the next middleware function
})



// Theory: Conditional Middleware
/*
Conditional middleware only applies to requests that match certain conditions.
For example, we can check the HTTP method (GET, POST, etc.) and apply different logic based on that.
*/

// Application-level middleware that restricts HTTP methods to only GET requests
app.use((req, res, next) => {
    console.log('MW3');  // Log a message for debugging
    if (req.method != 'GET') {  // Check if the method is not GET
        res.send(`${req.method} request is not allowed !!`);  // Respond with a message if the method is not GET
    }
    else {
        next();  // If the method is GET, pass control to the next middleware function
    }
})








// Theory: Route Handling and Response
/*
After all middleware, we define route handlers for specific paths (like '/'). These handlers generate responses to be sent to the client.
In this case, when the user visits the root path '/', we send a simple 'Hello World!' response.
*/

// Route handler for GET requests to the root path
app.get('/', (req, res) => {
    res.send('Hello World! This is GET request');  // Send a simple response
})

// Route handler for GET requests to the '/myself' path
app.get('/myself', (req, res) => {
    res.sendFile('public/myfile.txt', {root : __dirname});  // Send 'myfile.txt' when the '/myself' route is accessed
})








// Theory: Error Handling Middleware
/*
Error handling middleware functions in Express are defined with four arguments: (err, req, res, next).
These middleware functions catch and handle errors that may occur in any of the previous middleware or route handlers.
*/

// Middleware to handle errors (404 Not Found)
app.use((req, res) => {
    console.log('ERROR !!');  // Log an error message for debugging
    res.status(404).send('Something went wrong !! ERROR occurred !!');  // Send a 404 response if no routes matched
});








// Start the Express server and listen on port 3000
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);  // Log a message when the server starts successfully
})
