/* Theory - Image Component in Next.js
   - Purpose: Automatically optimizes images for better performance.
   - Key Benefits:
     1. Automatic resizing, compression and modern format conversion (WebP/AVIF)
     2. Built-in lazy loading (images load only when visible)
     3. Prevents layout shift by requiring explicit dimensions
     4. Built-in placeholder support
     5. CDN caching for faster subsequent loads
*/



/* Theory - Link Component in Next.js
   - Purpose: Enables client-side navigation between pages
   - Key Benefits:
     1. Prefetches linked pages automatically (faster page transitions)
     2. No full page reload (smoother user experience)
     3. Better SEO through proper link relationships
     4. Supports scroll restoration
*/



/* Theory - Script Component in Next.js
   - Purpose: Optimizes loading of third-party scripts
   - Key Benefits:
     1. Multiple loading strategies (beforeInteractive, afterInteractive, lazyOnload)
     2. Automatic deduplication of scripts
     3. Better error handling with onLoad/onError callbacks
     4. Prevents common hydration errors
*/





import Image from "next/image"; // Importing Next.js optimized Image component

export default function Home() {
  return (

    // Main container with full viewport height (77vh) and indigo background
    <div className='h-[77vh] p-5 text-2xl bg-indigo-950 text-white'>
      Welcome !! This is the Home page.

      {/* Image container with fixed dimensions, centered with flexbox */}
      <div className="flex justify-center items-center relative w-[300px] h-[300px] m-5 border-2">

        {/* 
          Next.js Image Component Implementation:
          - src: External image URL (note: needs domain whitelisting in next.config.js)
          - width/height: Sets render dimensions (required for layout stability)
          - alt: Accessibility description (important for SEO and screen readers)
          - Automatic optimizations:
            * Converts to WebP/AVIF if browser supports
            * Generates multiple sizes for responsive loading
            * Lazy loads by default
            * Adds blur placeholder while loading
        */}
        <Image
          src="http://images.pexels.com/photos/707046/pexels-photo-707046.jpeg?auto=compress&cs=tinysrgb&w=600"
          alt="A scenic landscape photo from Pexels" // Descriptive alt text
          width={250}  // Display width in pixels
          height={250} // Display height in pixels
        // Note: For external images, add domain to next.config.js images.domains
        />

      </div>

    </div>

  );
}
