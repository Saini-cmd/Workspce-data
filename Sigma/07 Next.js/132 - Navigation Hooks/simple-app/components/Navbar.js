'use client'

/*
Theory - usePathname
The usePathname hook returns the current path part of the URL as a string.
This helps components know what page the user is on, so they can update UI accordingly.
For example, you can highlight the active menu item or show different content based on the path.
*/

/*
Theory - useSearchParams
The useSearchParams hook provides access to the URL's query parameters.
It returns a special object similar to URLSearchParams that lets you read values from the query string.
This is useful for dynamic filtering, search queries, or passing extra info in the URL.
You can get values by calling searchParams.get('key').
*/

import React from 'react'
// Importing usePathname and useSearchParams to read URL information
import { usePathname, useSearchParams } from 'next/navigation'

const Navbar = () => {
    // Get the current pathname (e.g., '/home', '/about')
    const path = usePathname()

    // Get the search parameters object to read query parameters (e.g., ?clr=red&shp=circle)
    const searchParams = useSearchParams()

    return (
        <div className='p-5 bg-gray-800'>
            <div className='text-3xl font-semibold'>Navbar</div>
            <div className='flex gap-10'>
                <div>
                    Current path is : <span className='text-yellow-500 font-semibold'>{path}</span>
                </div>
                <div className="flex gap-3">
                    <div>The Query Parameters are</div>
                    <div>
                        {/* Display the value of 'clr' query param if it exists, otherwise 'None' */}
                        <div>Color : <span className="text-pink-500">{searchParams.get('clr') ? searchParams.get('clr') : 'None'}</span></div>
                        {/* Display the value of 'shp' query param if it exists, otherwise 'None' */}
                        <div>Shape : <span className="text-pink-500">{searchParams.get('shp') ? searchParams.get('shp') : 'None'}</span></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
