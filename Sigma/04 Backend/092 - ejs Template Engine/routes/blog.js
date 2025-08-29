// Theory: This is a route file for handling requests related to blogs.
// The router allows you to handle specific routes for blogs and pass dynamic data to the EJS views.



// Import the express library to handle routes.
const express = require('express')
// Create a new router instance for defining routes.
const router = express.Router()



// Define a GET route for the blog homepage ('/').
router.get('/', (req, res) => {
    // Define the book, author, and year that will be passed to the EJS view.
    const bk = 'Harry Potter';
    const ath = 'J.K. Rowling';
    const y = 1987;

    // Render the 'blog' view and pass dynamic data (book, author, year) to the template.
    res.render('blog', { book: bk, author: ath, year: y });
})



// Define a dynamic GET route for specific blog posts ('/:info').
router.get('/:info', (req, res) => {
    // Get query parameters passed in the URL and pass them to the blog template.
    res.render('blog', {
        book: req.query.bk,
        author: req.query.atr,
        year: req.query.yr
    });
})



// Export the router so it can be used in app.js.
module.exports = router
