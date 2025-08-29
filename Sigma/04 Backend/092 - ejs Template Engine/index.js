// Theory: EJS (Embedded JavaScript) is a templating engine that allows you to embed JavaScript code directly into HTML.
// It's used to render dynamic content on the client side, passing data from the Express server to the front-end view.
// Here, we use it to render HTML views with dynamic data like text and arrays, making it easier to display server-side information.
// To use EJS, we set it as the 'view engine' in Express, which tells the server how to render the views.





// Import the express library to create an express application.
const express = require('express')
// Create an instance of the express application.
const app = express()
// Set the server port to 3000.
const port = 3000





// Set 'ejs' as the view engine for rendering dynamic HTML views.
app.set('view engine', 'ejs');

// Import a custom route for handling blog-related URLs.
const blog = require('./routes/blog');
// Use the '/blog' route and associate it with the blog route handler.
app.use('/blog', blog);





// Define a route for the homepage ('/') to render an HTML page with dynamic content.
app.get('/', (req, res) => {
    // Create a custom message to be sent to the EJS view.
    const mssg = "Hey this is a custom message !!";

    // Create an array of objects that will be passed to the EJS view to display a list of names and ages.
    arr = [
        { name: 'Sam', age: 17 },
        { name: 'Jim', age: 16 },
        { name: 'Daisy', age: 18 },
        { name: 'Tom', age: 17 },
        { name: 'Anne', age: 16 },
    ];

    // Render the 'index' view, passing the message and array as dynamic data to the EJS template.
    res.render('index', { text: mssg, info: arr });
})





// Start the server on the defined port (3000).
app.listen(port, () => {
    // Log a message when the server starts successfully.
    console.log(`Example app listening on port ${port}`)
})
