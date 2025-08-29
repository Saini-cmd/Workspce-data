// Importing Express library
const express = require('express');    // Import the express library for creating the router
const router = express.Router();       // Create a new instance of an Express Router





/*
  Theory: Use of Express Router
  The Express Router allows you to modularize your routes by creating isolated route handlers 
  that can be used in your main Express app. This approach promotes cleaner, more maintainable code. 
  In this code, we define routes for handling requests related to blogs. After defining the routes, 
  we export the router to be used in the main app.
*/

// Defining route to handle GET request for the root path of 'blog'
router.get('/', (req, res) => {
    res.send('This is BLOGS !!');   // Send a simple response when visiting the '/blog' route
})





/*
  Theory: Dynamic Routing
  Express Router allows for dynamic parameters in the URL. You can define placeholder variables 
  (like ':topic') in the route path, which will match any value passed in that position.
  Here, ':topic' is a dynamic parameter that will capture whatever topic is passed in the URL.
*/

router.get('/:topic', (req, res) => {
    // Access the dynamic parameter from the URL using req.params
    res.send(`This is a BLOG on ${req.params.topic} !!`);  // Send a response with the dynamic topic
})





/*
  Theory: Exporting the Router
  Once the routes are defined, we need to export the router so that it can be imported and used 
  in the main Express app (usually in the app.js or server.js file).
*/
module.exports = router;  // Export the 'router' to be used in other parts of the application
