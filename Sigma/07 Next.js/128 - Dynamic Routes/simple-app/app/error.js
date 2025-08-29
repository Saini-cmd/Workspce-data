/**
 * THEORY: Error Handling with error.js in Next.js
 * 
 * 1. Purpose:
 *    - Catches runtime errors in server components, route handlers, or nested components.
 *    - Serves as a "safety net" to prevent the entire app from crashing.
 * 
 * 2. Key Features:
 *    - Automatically wraps the nearest parent layout/page.
 *    - Receives two props:
 *      - `error`: The thrown Error object.
 *      - `reset`: Function to attempt re-rendering the failed component.
 * 
 * 3. Difference from not-found.js:
 *    - `error.js`: For runtime errors (500, API failures, bugs).
 *    - `not-found.js`: For missing routes (404).
 */



'use client' // Required because error handling uses React hooks (useEffect)

import { useEffect } from 'react'

export default function Error({ error, reset }) {

    // Log the error for debugging
    useEffect(() => {
        console.error(error) // Example: "Failed to fetch data"
    }, [error])

    return (

        <div className='flex flex-col justify-center items-center h-screen'>

            {/* Error header */}
            <h2 className='text-5xl text-red-500 font-semibold'>ERROR !!</h2>

            {/* Generic error message (avoid exposing sensitive details) */}
            <div className='pt-3 text-2xl'>Something went wrong</div>

            {/* Recovery button - attempts to re-render the failed component */}
            <button
                onClick={() => reset()}
                className='mt-8 px-5 py-3 text-xl text-white font-semibold bg-blue-400 rounded-2xl cursor-pointer'
            >
                Try again
            </button>

        </div>

    )
}
