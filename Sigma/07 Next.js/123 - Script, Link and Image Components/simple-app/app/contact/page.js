/* Theory - Next.js Page Components
   - Purpose: Serve as route endpoints in the application
   - Key Features:
     1. File-system based routing (pages create routes automatically)
     2. Support for both client and server-side rendering
     3. Can export metadata for SEO optimization
     4. Participate in the Next.js layout hierarchy
*/



/* Theory - Page Metadata in Next.js
   - Purpose: Control how pages appear in search results and social media
   - Key Features:
     1. Static or dynamic metadata configuration
     2. Automatic <head> tag management
     3. Supports OpenGraph, Twitter cards, etc.
     4. Improves click-through rates from search results
*/



import React from 'react'; // Required for JSX transformation

// Contact page functional component
const contact = () => {
    return (

        <div className='h-[77vh] p-5 text-2xl bg-indigo-950 text-white'>
            You are on the Contact page.
        </div>

    )
}

// Default export makes this the page component
export default contact;



// Metadata configuration for this route
export const metadata = {
    title: "Contact Page", // Appears in browser tab and search results
    description: "This is the Contact page.", // SEO description snippet
};
