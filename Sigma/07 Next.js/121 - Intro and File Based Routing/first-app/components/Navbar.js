/* Theory - Next.js Components
   - Components are reusable UI pieces that can be used across pages
   - Key features in Next.js:
     * Can be Server or Client Components (default: Server)
     * Automatic code splitting
     * Can be placed anywhere in the 'app' or 'components' folders
   - Best Practices:
     * Use small, focused components
     * Place shared components in a 'components' folder
     * Client Components need 'use client' directive if using interactivity
*/



// Basic React import (not strictly needed in modern Next.js)
import React from 'react'



/* Navbar Component
   - Will appear on every page via the RootLayout
   - Currently a static component (no interactivity)
   - Could be enhanced with:
     * Navigation links
     * Mobile menu toggle
     * User auth status
*/
const Navbar = () => {
    return (

        // Simple container div
        <div className="p-4 bg-gray-100 dark:bg-gray-800 text-center">
            {/* Static text content */}
            <p className="text-gray-800 dark:text-gray-200">
                This is a Navbar which is displayed on every page.
            </p>

            {/* Future enhancement areas:
                - Next.js <Link> components for navigation
                - Dark mode toggle button
                - User profile section
            */}
        </div>

    )
}



// Default export makes it importable elsewhere
export default Navbar

/* Key Notes:
   1. This is currently a Server Component (no 'use client' directive)
   2. It inherits the fonts/styles from RootLayout
   3. Dark mode classes work via parent's configuration
   4. Would typically contain navigation links in a real app */
