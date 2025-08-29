import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'

const app = express() // Create an Express application
const port = 5000 // Define the port number for the server



/*
  Theory - CORS (Cross-Origin Resource Sharing):
  CORS is a security feature implemented by web browsers to prevent web pages from making requests
  to a different domain than the one that served the web page. This is known as the "same-origin policy."
  In a React-Express setup, the React app (running on one port, e.g., 3000) needs to communicate
  with the Express server (running on another port, e.g., 5000). CORS allows this cross-origin communication.
  The `cors` middleware enables CORS in the Express server, allowing requests from the React app.
*/

app.use(cors()) // Enable CORS for all routes



/*
  Theory - Connecting React to Express:
  React (frontend) communicates with Express (backend) using HTTP requests (e.g., POST, GET).
  The `body-parser` middleware is used to parse incoming request bodies in JSON format.
  This allows the Express server to access data sent from the React app in `req.body`.
*/

app.use(bodyParser.json()) // Parse incoming JSON data in request bodies



// Define a GET route for the root URL
app.get('/', (req, res) => {
    res.send('Hello World!') // Send a response to the client
})



/*
  Define a POST route for the root URL.
  This route handles form submissions from the React app.
*/

app.post('/', (req, res) => {
    // Check if the username is 'chuck_66' (blocked user)
    if (req.body.uname === 'chuck_66') {
        res.send('no') // Send 'no' response to the client
        console.log('USER BLOCKED !!') // Log blocked user to the console
    }
    else {
        res.send('yes') // Send 'yes' response to the client
        console.log('USER REGISTERED :', req.body) // Log registered user data to the console
    }
})



// Start the Express server and listen on the specified port
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`) // Log server start message
})
