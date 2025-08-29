'use client' // This is a Client Component (interactive, uses React hooks like useRef)

import { useRef } from "react";
import { submitAction } from "@/actions/form"; // Importing a Server Action



/**  
 * THEORY: SERVER ACTIONS IN NEXT.JS  
 * - Server Actions are async functions that execute on the server.  
 * - They handle form submissions, DB mutations, or secure logic without exposing API endpoints.  
 * - Called directly from client components (like this form) using the `action` prop.  
 * - Automatically integrate with Next.js caching, revalidation, and progressive enhancement.  
 */

export default function Home() {

  const ref = useRef() // Creates a ref to access the form DOM element

  return (

    <div className="flex justify-center items-center h-screen bg-amber-200">

      <form
        className="flex flex-col justify-center items-center gap-8 w-[40%] h-[60%] p-8 bg-blue-50 rounded-3xl"
        ref={ref}
        action={async (formData) => { // Form's action prop triggers the Server Action
          await submitAction(formData); // Server Action runs on the server
          ref.current.reset(); // Client-side: Resets form after submission
        }}
      >

        <h1 className="mb-[20px] text-3xl font-semibold">Login</h1>

        {/* Form inputs (client-side) */}

        <div className="flex items-center gap-5 text-xl font-semibold">
          <label htmlFor="uname">Username</label>
          <input
            type="text"
            name="uname"
            id="uname"
            className="px-2 py-1 font-normal bg-pink-200 rounded-lg"
          />
        </div>

        <div className="flex items-center gap-5 text-xl font-semibold">
          <label htmlFor="pass">Password</label>
          <input
            type="password"
            name="pass"
            id="pass"
            className="px-2 py-1 font-normal bg-pink-200 rounded-lg"
          />
        </div>

        <button
          type="submit" // Triggers the form's action
          className="w-[150px] h-[50px] text-xl font-semibold bg-green-400 rounded-lg cursor-pointer"
        >
          Submit
        </button>

      </form>

    </div>

  );
}
