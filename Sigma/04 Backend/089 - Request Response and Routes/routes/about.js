// Importing Express library
const express = require('express');    // Import the express library to create the router
const router = express.Router();       // Create a new instance of an Express Router





/*
  Theory: Use of Express Router
  The Express Router is a way to organize your route handling into smaller, modular pieces. 
  It helps to group related routes together and makes the codebase easier to manage and maintain. 
  In this code, we define a simple route for the "About Us" page and export the router for use in the main app.
*/

// Defining route to handle GET request for the root path of 'about'
router.get('/', (req, res) => {
    res.send('This is ABOUT US !!');   // Send a simple response when visiting the '/about' route
})





/*
  Theory: Exporting the Router
  After defining the routes for the 'about' section, we export the router. This allows us to use 
  this set of routes in the main application file (typically in app.js or server.js).
*/
module.exports = router;  // Export the 'router' to be used in the main application
