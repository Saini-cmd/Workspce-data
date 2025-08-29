/* Theory - Next.js Page Files
   - File Convention:
     * 'page.js' is a special filename that Next.js recognizes
     * Creates a public route based on folder structure
     * Example: 'app/contact/page.js' → '/contact' URL
   - Key Features:
     * Can be static or dynamic
     * Supports both Server and Client Components
     * Can export metadata for SEO
   - Differences from Pages Router:
     * No need for special names (like 'index.js')
     * Better code organization with colocated files
*/



// React import (optional in modern Next.js)
import React from 'react'



/* Contact Page Component
   - Basic structure for a contact page
   - Would typically include:
     * Contact form
     * Location information
     * Social media links
     * Team contact details
*/
const Contact = () => {
    return (

        // Main container with responsive padding
        <div className="min-h-screen p-4 sm:p-8">
            {/* Page title */}
            <h1 className="text-2xl sm:text-3xl font-bold mb-6">
                Contact Us
            </h1>

            {/* Basic content */}
            <div className="space-y-4">
                <p>This is the Contact page.</p>
            </div>

            {/* Common elements you might add:
                - Email: contact@example.com
                - Phone: (123) 456-7890
                - Map embed
                - Contact form component
            */}
        </div>

    )
}



export default Contact

/* Potential Enhancements:
   1. Add metadata for better SEO:
      export const metadata = {
        title: "Contact Us",
        description: "Get in touch with our team"
      }

   2. Create a contact form (would require 'use client'):
      - Form validation
      - Submission handling
      - Success/error states

   3. Add a layout specific to contact pages:
      - Special sidebar with contact methods
      - Consistent styling across contact sections
*/
