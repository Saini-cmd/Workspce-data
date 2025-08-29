// Theory:
// Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It allows
// us to define schemas and models for MongoDB collections and provides methods to interact 
// with the database in an object-oriented way. This simplifies the process of working with 
// MongoDB documents by adding validation, schema enforcement, and various query helpers.

import express from "express"; // Import the Express framework to handle HTTP requests and routing
import mongoose from "mongoose"; // Import Mongoose to interact with MongoDB
import { user } from "./models/user.js"; // Import the 'user' model from a separate file (models/user.js)

// Initialize an Express application
const app = express();

// Define the port for the server to listen on
const port = 3000;





// Theory:
// The connection string 'mongodb://localhost:27017/user' connects to a local MongoDB instance,
// specifying the 'user' database. The 'await' keyword ensures that the connection is established
// before continuing to handle requests. If the connection fails, the app will throw an error.
const conn = await mongoose.connect('mongodb://localhost:27017/user');





// The first route handler: A GET request to the root URL ("/")
app.get('/', (req, res) => {
    // Theory:
    // Here, we are creating instances of the 'user' model. The 'user' model is based on a schema,
    // which defines the structure of the data (name, post, dept, age, salary).
    // Mongoose uses this schema to validate and store the data in MongoDB.
    let user1 = new user({
        name: 'Sam',
        post: 'Manager',
        dept: 'Finance',
        age: '36',
        salary: 40000
    });

    // Theory:
    // The 'save()' method is used to save the document to the database. It is asynchronous, and 
    // we are not handling the promise here, so errors might not be caught.
    user1.save(); // Save the 'user1' document to the database

    let user2 = new user({
        name: 'James',
        post: 'Clerk',
        dept: 'Marketing',
        age: '56',
        salary: 23000
    });
    user2.save(); // Save the 'user2' document to the database
    user2.speak(); // Call a custom method 'speak' defined on the user schema (not shown here)

    // Theory:
    // The 'speak()' method is a custom method defined on the user schema. It can be used to 
    // perform actions or return computed results related to a document. Here we send a response
    // back to the client with the result of the 'speak()' method from user1.
    res.send(user1.speak()); // Send back a response to the client with user1's 'speak' output
});





// The second route handler: A GET request to insert new user data
app.get('/insert/:text', (req, res) => {
    // Theory:
    // Here, we're receiving query parameters through the URL. For example, we might call this URL as
    // /insert?name=Jane&post=Developer&dept=IT&age=28&salary=50000
    // We create a new 'user' document using the values from the query parameters and save it to the database.
    let user1 = new user({
        name: req.query.n, // Get the 'n' query parameter for the name
        post: req.query.p, // Get the 'p' query parameter for the post/position
        dept: req.query.d, // Get the 'd' query parameter for the department
        age: req.query.a, // Get the 'a' query parameter for the age
        salary: req.query.s // Get the 's' query parameter for the salary
    });
    user1.save(); // Save the new 'user1' document to the database

    // Send a response to the client with the result of the 'speak()' method from the new user
    res.send(user1.speak());
});





// The third route handler: A GET request to show all users from the database
app.get('/show', async (req, res) => {
    // Theory:
    // The 'find()' method is used to retrieve all documents from the 'user' collection in the database.
    // It returns a promise, which is why we use the 'await' keyword here to wait for the data to be fetched.
    let list = await user.find(); // Find all user documents in the 'user' collection

    // Send the list of users back as a response to the client
    res.send(list);
});





// Start the server and listen on the specified port
app.listen(port, () => {
    // Theory:
    // Once the server is running, this callback will be called. It logs a message to the console
    // to indicate that the server is ready and listening on the specified port.
    console.log(`Example app listening on port ${port}`);
});
