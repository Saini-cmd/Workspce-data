/* Theory - Next.js Page Components
   - Purpose: Represent individual application routes
   - Key Benefits:
     1. Automatic route mapping (file-system based)
     2. Built-in support for metadata (SEO optimization)
     3. Server-side rendering options
     4. Client-side navigation support
*/



/* Theory - Next.js Metadata
   - Purpose: Manage page metadata for SEO
   - Key Benefits:
     1. Automatic injection into <head>
     2. Supports static or dynamic metadata
     3. Improves search engine visibility
     4. Provides social media sharing previews
*/



import React from 'react'; // Required for JSX syntax

// About page component
const about = () => {
    return (

        <div className='h-[77vh] p-5 text-2xl bg-indigo-950 text-white'>
            You are on the About page.
        </div>

    )
}

export default about; // Default export for the page component



// Page metadata (automatically injected into document head)
export const metadata = {
    title: "About Page", // Page title for browser tab and SEO
    description: "This is the About page.", // SEO description
};
