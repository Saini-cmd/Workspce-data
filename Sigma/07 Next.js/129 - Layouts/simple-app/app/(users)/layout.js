/**
 * THEORY: Grouped Layouts in Next.js
 * - Grouped layouts use parentheses in folder names (e.g., `(users)`) to create 
 *   shared layouts for unrelated routes.
 * - Unlike route segments, grouped folders don't affect the URL structure.
 * - Perfect for:
 *   - Organizing routes that share UI (e.g., auth pages, admin sections)
 *   - Applying different styling/headers to specific route groups
 *   - Isolating layout behavior without nesting
 */



/**
 * THEORY: Metadata in Nested Layouts
 * - Metadata defined here applies to all routes in this group.
 * - Overrides root layout metadata but can be further overridden by individual pages.
 */

export const metadata = {
  title: "User Page",  // Default title for all /(users)/* pages
  description: "This is page is for users.",  // Default description
};



/*
 * UsersLayout Component
 * @param {ReactNode} children - The page content from routes within (users) group
 */

export default function UsersLayout({ children }) {
  return (

    /* 
      React Fragment (<>) allows returning multiple elements without a wrapper div
      Unlike the root layout, we don't need <html> or <body> tags here
    */
    <>

      {/*
          Group-specific header - appears ONLY on routes inside (users)
          - Uses Tailwind classes for styling (padding, text size/color, font weight)
          - This won't appear on other routes like /about or /
          */}
      <div className="p-5 text-2xl text-white font-semibold">
        User Page - This is a common header for all the user pages grouped together.
      </div>



      {/*
          Dynamic content from the current route within (users) group
          - Could be /(users)/profile, /(users)/settings, etc.
          - Inherits any styling from parent layouts
          */}
      {children}

    </>

  );
}
