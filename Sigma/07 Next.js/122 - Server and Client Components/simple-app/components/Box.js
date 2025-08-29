/* Theory - Client Component in Next.js
   - Runs on both server (initial render) and client (hydration)
   - Enables interactivity: hooks, event handlers, state
   - Requires 'use client' directive at the top
   - Hydration makes it interactive after initial server render
   - Slightly slower than server components due to client-side JS */



'use client' // Critical: Marks this as a Client Component

import React from 'react'
import { useState } from 'react' // Client-side state hook



const Box = () => {

    // Client-side state (only works in Client Components)
    const [count, setCount] = useState(0) // Initializes count to 0



    return (

        /* Container with yellow background and responsive padding */
        <div className='flex flex-col justify-center items-center gap-8 p-[50px] border-2 bg-yellow-300 text-xl'>

            {/* Static text (server-rendered initially) */}
            <div>This is a Client Component. It is inside the Server Component.</div>

            {/* Dynamic display that updates on state change */}
            <div className='text-2xl'>COUNT : {count}</div>

            {/* Interactive button with click handler */}
            <div
                onClick={() => setCount(count + 1)} // Updates state on click
                className='px-5 py-4 text-white bg-blue-800 cursor-pointer'
            >
                Click Me
            </div>

        </div>

    )
}

export default Box
