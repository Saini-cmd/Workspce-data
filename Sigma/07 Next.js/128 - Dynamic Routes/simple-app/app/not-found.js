/**
 * THEORY: Default 404 Handling with not-found.js
 * 
 * 1. Purpose:
 *    - Automatically shown when a route doesn't match any existing page.
 *    - Works alongside dynamic routes (e.g., invalid `/blog/non-existent-post`).
 * 
 * 2. Key Features:
 *    - No configuration needed - Next.js uses this file by default.
 *    - Overrides the generic Next.js 404 page with custom UI.
 *    - Triggered for:
 *      - Hardcoded invalid routes (`/non-existent-route`).
 *      - Dynamic routes with no matching data (`/blog/invalid-slug`).
 * 
 * 3. Difference from error.js:
 *    - `not-found.js`: For missing routes (404).
 *    - `error.js`: For runtime errors (500, component crashes).
 */



import Link from 'next/link'

export default function NotFound() {
    return (

        <div>

            {/* Full-screen centered container */}
            <div className='flex flex-col justify-center items-center h-screen'>

                {/* Error heading */}
                <h2 className='text-5xl text-yellow-500 font-semibold'>NOT FOUND !!</h2>

                {/* Descriptive message */}
                <div className='pt-3 text-2xl'>Could not find requested resource</div>

                {/* Home navigation button */}
                <Link
                    href="/"
                    className='mt-8 px-5 py-3 text-xl text-white font-semibold bg-blue-400 rounded-2xl'
                >
                    Return Home
                </Link>

            </div>

        </div>

    )
}
