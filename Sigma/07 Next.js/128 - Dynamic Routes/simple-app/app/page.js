/**
 * THEORY: Root Page and Error Handling Integration
 * 
 * 1. Role of the Main Page:
 *    - Serves as the entry point (`/`) of your application.
 *    - Demonstrates how error boundaries and dynamic routes connect to the home page.
 * 
 * 2. Connection to Other Concepts:
 *    - Links to dynamic routes (`/blog/[slug]`, `/about/[...val]`).
 *    - If errors occur here, they're caught by `error.js`.
 *    - Unmatched routes fall back to `not-found.js`.
 * 
 * 3. Testing Error Boundaries:
 *    - Uncomment the `throw new Error()` line to manually trigger `error.js`.
 */



export default function Home() {

  // Uncomment to test error boundary (will show error.js component)
  // throw new Error('Dummy Error')

  return (

    <div className="p-8">

      {/* Static home page content */}
      <h1 className="text-4xl font-semibold">Home Page</h1>

      {/* 
        In a real app, you'd likely include:
        - Links to dynamic routes: <Link href="/blog/nextjs-tips">
        - Navigation to catch-all routes: <Link href="/about/team/lead">
      */}

    </div>

  );
}
