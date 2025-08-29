// Theory: 
// This is an API route handler for Next.js. The four functions (GET, POST, PUT, DELETE) 
// correspond to different HTTP methods that the API will handle. 
// The Next.js API route simplifies the process of creating server-side routes 
// that can manage different types of requests. 



import { NextResponse } from "next/server";



// Theory: The GET function handles HTTP GET requests. 
// GET requests are typically used to retrieve data from the server. 
// In this case, when a GET request is made to the API endpoint, 
// the response will return a message confirming the success of the request.

export async function GET() {
    return NextResponse.json('GET request was successful.') // Sends a JSON response confirming a successful GET request.
}



// Theory: The POST function handles HTTP POST requests. 
// POST requests are generally used to send data to the server (for example, to create or add data). 
// Here, it simply returns a success message when the POST request is made.

export async function POST() {
    return NextResponse.json('POST request was successful.') // Returns a success message for the POST request.
}



// Theory: The PUT function handles HTTP PUT requests. 
// PUT requests are typically used to update data on the server. 
// In this function, the PUT request triggers the API to return a confirmation message.

export async function PUT() {
    return NextResponse.json('PUT request was successful.') // Confirms the PUT request has been successfully processed.
}



// Theory: The DELETE function handles HTTP DELETE requests. 
// DELETE requests are used to remove data from the server. 
// Here, it simply returns a confirmation message when the DELETE request is made.

export async function DELETE() {
    return NextResponse.json('DELETE request was successful.') // Sends a response confirming the DELETE action was successful.
}
