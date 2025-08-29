// Theory: Intro to Express.js
// Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for building web and mobile applications. 
// It simplifies routing, handling HTTP requests, serving static files, and much more.


// Import the express library to create the app and manage requests
const express = require('express');

// Import path module to handle and resolve file paths
const path = require('path');

// Initialize the express app
const app = express();

// Define the port on which the server will run
const port = 3000;






// Theory: Basic Express.js App
// After importing Express, you set up your Express app. This involves initializing the app and setting up middleware to handle static files.
// The app listens to requests and routes them based on the URL and HTTP method (GET, POST, etc.).

// Theory: Static Files in Express.js
// Express makes it easy to serve static files like images, CSS, and JavaScript. 
// The app.use(express.static()) middleware allows us to specify a folder from which static assets will be served.
// Here we use the middleware to serve static files from the 'public' folder
// This allows us to serve images, CSS files, JavaScript files, etc. from the 'public' directory.
app.use(express.static('public'));







// Theory: Routing in Express.js
// Routing is how we define endpoints for handling different HTTP requests. A route in Express links an incoming request to a function that responds to that request.
// For example, app.get() is used to handle GET requests and map them to specific URL paths.

// Define a route for the root URL ('/') to send a simple response
app.get('/', (req, res) => {
    res.send('Hello World!');  // Sends 'Hello World!' when user visits the homepage
});




// Define a new route for '/welcome' that sends a custom welcome message
app.get('/welcome', (req, res) => {
    res.send('This is the Welcome Page!!'); // Sends a custom welcome message when user visits '/welcome'
});




// Define a route for '/info' that sends a file located in the 'public' folder
app.get('/info', (req, res) => {
    // Send the 'file.txt' file located in the 'public' folder
    res.sendFile(path.join(__dirname, 'public', 'file.txt'));
});







// Theory: Parameter and Query Variables in Express.js
// Express allows us to use dynamic routes with URL parameters (e.g., '/:param') and query variables (e.g., '?key=value').
// Parameters are used for values included directly in the URL path, and query variables are sent in the URL after the '?' symbol.


// Define a dynamic route that captures any value in the URL path (e.g., '/myPage')
app.get('/:var1', (req, res) => {
    // Example of a URL: http://localhost:3000/myPage?mode=dark&region=india
    // 'var1' will capture the value 'myPage' from the URL and make it available in req.params.

    res.send(`Hey ${req.params.var1}`);  // Respond with 'Hey myPage' or any dynamic value from the URL

    // Log the URL parameters, this will print { var1: 'myPage' }
    console.log(req.params);

    // Log the query string from the URL, this will print { mode: 'dark', region: 'india' }
    console.log(req.query);

    // Print a blank line for cleaner output
    console.log(' ');
});







// Start the server on the specified port and log the URL where it is running
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`http://localhost:${port}/`);  // Log the URL for easy access
});
