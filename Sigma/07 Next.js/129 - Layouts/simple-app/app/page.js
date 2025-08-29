/**
 * THEORY: Dynamic Metadata Generation
 * - Overrides the default metadata from layout.js
 * - Executes at runtime (can fetch fresh data)
 * - Perfect for personalized or time-sensitive SEO tags
 */

export async function generateMetadata() {

  // Example: Fetch dynamic title from CMS/API
  const dynamicData = {
    title: "Home | Latest Updates",  // Could be fetched from an API
    description: "Welcome to our site - now featuring new products!"
  };

  return {
    title: dynamicData.title,
    description: dynamicData.description,
  };

}



export default function Home() {
  return (

    <div className="p-5">

      <div className="text-2xl text-white font-semibold">Home Page</div>

      {/* 
        ENDPOINT LAYOUT SUMMARY 
        (Displayed as code comments - won't render in browser)
        
        1. / (Home)
           - Layout: RootLayout only
           - Features: Global navbar/footer, font loading
           - File: app/layout.js

        2. /about/*
           - Layout Stack:
             1. RootLayout (html/body wrapper)
             2. AboutLayout (section header)
           - File: app/about/layout.js
           - Applies to: /about/company, /about/workers

        3. /(users)/*
           - Layout Stack:
             1. RootLayout
             2. UsersLayout (group header)
           - File: app/(users)/layout.js
           - Group routes: /admin, /regular, /external (no URL prefix)
           - Special: Parentheses prevent route nesting

        4. Other pages:
           - Default to RootLayout only
           - Example: /contact, /blog
      */}

    </div>

  );
}
