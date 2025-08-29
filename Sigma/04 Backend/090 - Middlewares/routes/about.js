// Theory: Router-Level Middleware
/*
Router-level middleware works similarly to application-level middleware, but it is applied only to routes handled by a specific router instance.
You can define a router with specific middleware that applies to all routes inside it. This helps organize your app by grouping related routes and their middleware.
*/

// Importing Express and creating a router instance
const express = require('express');
const router = express.Router();





// Theory: Applying Router-Level Middleware
/*
Router-level middleware is used to handle specific routes defined by a router instance (like this one).
In this case, the middleware will log a message whenever any request is made to the '/about' route.
*/

// Router-level middleware to log a message when entering the 'about' route
router.use((req, res, next) => {
    console.log('\nEntering ABOUT\n');  // Log a message whenever the '/about' route is accessed
    next();  // Continue to the next middleware or route handler
})





// Route handler for GET requests to the '/about' path
router.get('/', (req, res) => {
    res.send('This is ABOUT section');  // Send a simple response when the '/about' route is accessed
})





// Export the router to be used in the main app
module.exports = router;
