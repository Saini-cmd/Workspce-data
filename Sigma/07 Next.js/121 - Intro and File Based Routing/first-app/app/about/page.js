/* Theory - Next.js File-Based Routing (About Page Example)
   - Route Creation: 
     * File path 'app/about/page.js' automatically creates '/about' route
     * No manual route configuration needed
   - Key Features:
     * Can be static or dynamic
     * Supports nested layouts (e.g., 'app/about/layout.js')
     * SEO-friendly through metadata exports
   - Differences from pages/:
     * New 'app' router uses 'page.js' naming
     * Supports React Server Components by default
*/



// React import (optional in modern Next.js)
import React from 'react'



/* About Page Component
   - Simple page component demonstrating file-based routing
   - Would typically contain:
     * Page-specific content
     * Possibly a custom layout
     * Metadata exports
*/
const About = () => {
    return (

        // Basic page container
        <div className="min-h-screen p-8">
            {/* Page heading */}
            <h1 className="text-3xl font-bold mb-4">About Us</h1>

            {/* Page content */}
            <p className="text-lg">
                This is the About page.
            </p>

            {/* Example of what could be added:
                - Team member cards
                - Company history timeline
                - Mission statement
            */}
        </div>

    )
}



export default About

/* Potential Enhancements:
   1. Add metadata for better SEO:
      export const metadata = {
        title: "About Our Company",
        description: "Learn about our mission and team"
      }
      
   2. Create a shared 'about' layout:
      - Would live at 'app/about/layout.js'
      - Could include about-specific sidebar/navigation

   3. Add interactive elements (would require 'use client')
*/
