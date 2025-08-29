// Theory: 
// This code demonstrates a React component in a Next.js application that interacts 
// with an API through different HTTP methods (GET, POST, PUT, DELETE). Using these HTTP 
// methods, the app can retrieve, create, update, or delete data from an API. 
// These methods are the building blocks of interacting with back-end systems in web development,
// and Next.js APIs make it simple to handle these requests with server-side functions.



// 'use client' allows this code to run on the client-side. This is required when using 
// React hooks such as useState, which are designed to run on the client-side in React.

'use client'



import { useState } from "react"

export default function Home() {

  // Theory: useState is a hook used to manage the component's state in React. 
  // Here, 'label' holds a string ('Hello World !!') that will be displayed in the UI.
  // 'setLabel' is the function that will update the value of 'label' based on the responses from the API calls.

  const [label, setLabel] = useState('Hello World !!')



  // Theory: handleGet is a function that sends a GET request to the API.
  // GET requests are used to retrieve data from a server. In this case, when triggered, 
  // the API data is fetched, and the state of 'label' is updated to display the received data.

  const handleGet = async () => {
    fetch('/api', {
      method: 'GET', // The GET method is used to fetch data from the API.
    })
      .then((response) => response.json()) // The response is converted to JSON format.
      .then((data) => setLabel(data)) // The data received from the API is stored in 'label'.
  }



  // Theory: handlePost is a function that sends a POST request to the API.
  // POST requests are typically used to send new data to a server.
  // In this case, it sends a request to the '/api' endpoint, and the response is stored in 'label'.

  const handlePost = async () => {
    fetch('/api', {
      method: 'POST', // The POST method is used to send data to the server.
    })
      .then((response) => response.json()) // The response is parsed as JSON.
      .then((data) => setLabel(data)) // The resulting data is used to update the state 'label'.
  }



  // Theory: handlePut is a function that sends a PUT request to the API.
  // PUT requests are used to update existing data on the server. 
  // Here, it sends a request to update data at the '/api' endpoint, 
  // and the updated data is reflected in the 'label' state.

  const handlePut = async () => {
    fetch('/api', {
      method: 'PUT', // The PUT method is used to update data on the server.
    })
      .then((response) => response.json()) // Parse the server response as JSON.
      .then((data) => setLabel(data)) // Update the 'label' with the returned data.
  }



  // Theory: handleDelete is a function that sends a DELETE request to the API.
  // DELETE requests are used to remove data from the server.
  // Here, it sends a request to delete data at the '/api' endpoint, 
  // and the server response is used to update 'label'.

  const handleDelete = async () => {
    fetch('/api', {
      method: 'DELETE', // The DELETE method is used to delete data from the server.
    })
      .then((response) => response.json()) // Convert the response to JSON.
      .then((data) => setLabel(data)) // Update 'label' with the server's response.
  }



  return (

    // Theory: The return statement renders the component’s UI. 
    // It displays the current 'label' value and buttons to trigger each of the API methods.
    // These buttons call their respective handle functions when clicked (GET, POST, PUT, DELETE).

    <div className="flex justify-center items-center h-screen bg-blue-400">

      <div className="flex flex-col justify-center items-center gap-10 w-[60%] h-[70%] bg-green-400 border-2">

        <div className="text-3xl">{label}</div>  {/* Display the label value (API response). */}

        <div className="flex gap-10">

          {/* Theory: These divs act as buttons that trigger the corresponding fetch function (GET, POST, PUT, DELETE).
          When clicked, they execute their associated event handlers, which make API requests to the server. */}

          <div onClick={handleGet} className="px-8 py-4 text-xl font-semibold bg-yellow-300 border-2 cursor-pointer">GET</div>
          <div onClick={handlePost} className="px-8 py-4 text-xl font-semibold bg-yellow-300 border-2 cursor-pointer">POST</div>
          <div onClick={handlePut} className="px-8 py-4 text-xl font-semibold bg-yellow-300 border-2 cursor-pointer">PUT</div>
          <div onClick={handleDelete} className="px-8 py-4 text-xl font-semibold bg-yellow-300 border-2 cursor-pointer">DELETE</div>

        </div>

      </div>

    </div>

  );

}



// Theory: 
// This code implements a simple UI with buttons that correspond to different HTTP methods: GET, POST, PUT, DELETE.
// Each button triggers a different fetch request to interact with the API. 
// These HTTP methods are essential for interacting with RESTful APIs in web development. 
// Next.js simplifies this interaction by allowing you to easily create API routes 
// and manage data flow between the client and the server. 
// The main benefits include:
// 1. Seamless server-side logic with API routes.
// 2. Easy state management with React hooks like useState.
// 3. Simplified asynchronous requests using fetch().
