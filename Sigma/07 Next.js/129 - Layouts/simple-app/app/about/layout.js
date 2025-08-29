/**
 * THEORY: Route Segment Layouts in Next.js
 * - Layouts defined in route folders (e.g., `app/about/layout.js`) automatically wrap 
 *   all pages in that segment and its sub-routes.
 * - They stack with parent layouts (root → about → sub-routes).
 * - Key differences from grouped layouts:
 *   1. Affects the URL structure (/about/*)
 *   2. Creates a clear hierarchy in both routes and UI
 *   3. Perfect for section-specific headers/breadcrumbs
 */



/**
 * THEORY: Metadata Inheritance
 * - This metadata overrides the root layout's defaults
 * - Applies to ALL /about/* pages (e.g., /about/team, /about/history)
 * - Can be overridden again by individual pages in the segment
 */

export const metadata = {
  title: "About Page",  // Default for all /about/* routes
  description: "This is the About Page of this website.",
};



/*
 * AboutLayout Component
 * @param {ReactNode} children - Pages in /about/* segment
 */

export default function AboutLayout({ children }) {
  return (

    /* 
      Fragment shorthand - avoids unnecessary DOM wrapper
      Inherits <html>, <body>, and global styles from root layout
    */
    <>

      {/*
          Section-specific header - appears ONLY on /about/* routes
          - Uses same styling pattern as users layout for consistency
          - Will NOT appear on /(users)/* or other routes
          */}
      <div className="p-5 text-2xl text-white font-semibold">
        About Page - This header is common for all the pages in About section.
      </div>



      {/*
          Nested content structure:
          1. RootLayout wraps everything
          2. AboutLayout injects this header
          3. Individual about pages render here
          */}
      {children}

    </>

  );
}
