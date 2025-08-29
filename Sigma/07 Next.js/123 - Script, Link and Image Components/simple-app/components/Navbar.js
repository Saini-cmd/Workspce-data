/* Theory - Link Component in Next.js
   - Purpose: Enables client-side navigation between pages
   - Key Benefits:
     1. Prefetching: Automatically loads linked pages in background
     2. Smooth transitions: No full page reloads
     3. SEO-friendly: Maintains proper anchor tag semantics
     4. Scroll management: Handles scroll position automatically
*/



/* Theory - Image Component in Next.js
   - Purpose: Optimizes image loading and performance
   - Key Benefits:
     1. Automatic format conversion (WebP/AVIF)
     2. Lazy loading by default
     3. Size optimization (serves correct size for each device)
     4. Built-in placeholder support
*/





import React from 'react';
import Link from "next/link"; // Next.js client-side navigation
import Image from "next/image"; // Next.js optimized image component
import logo from '@/public/vercel.svg'; // Import static image asset



const Navbar = () => {
    return (

        // Main navigation container with flex layout
        <div className="NAV flex justify-between items-center p-4 bg-indigo-500 text-white">

            {/* Logo section with image and text */}
            <div className="flex items-center gap-3">
                {/* 
                  Optimized logo image:
                  - src: Uses imported static file
                  - alt: Required for accessibility
                  - width/height: Explicit dimensions prevent layout shift
                  - Automatic optimization: Converts SVG to optimal format
                */}
                <Image
                    src={logo}
                    alt="Penta Company Logo"
                    width={50}
                    height={50}
                />
                <span className="text-3xl font-semibold">Penta</span>
            </div>



            {/* Navigation links */}
            <ul className="flex gap-8 font-semibold">
                {/* 
                  Each Link wraps a list item:
                  - href: Specifies route destination
                  - Client-side navigation: No full page reload
                  - Prefetching: Automatic for visible links
                */}
                <Link href='/'><li>Home</li></Link>
                <Link href='/about'><li>About</li></Link>
                <Link href='/contact'><li>Contact</li></Link>
            </ul>

        </div>

    )
}

export default Navbar;
