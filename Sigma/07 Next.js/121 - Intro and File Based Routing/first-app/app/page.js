/* Theory - Next.js Basics & File-Based Routing
   - Next.js is a React framework that supercharges your app with:
     * Server-side rendering (better SEO and performance)
     * Automatic code splitting (faster page loads)
     * Simplified routing (no manual setup needed)
   - File-Based Routing:
     * Every file in the 'app' directory becomes a route
     * 'page.js' is special - it represents the homepage route ('/')
     * Example: 'app/about/page.js' → '/about' route
   - Key Features Used Here:
     * <Image> component: Optimizes images automatically
     * Layout structure: Uses Tailwind CSS for styling
     * Client-side navigation: Built-in <Link> component (though we see regular <a> tags here)
*/





// Next.js optimized image component (better than HTML <img>)
import Image from "next/image";



// Home component - default export for the root route ('/')
export default function Home() {
  return (

    // Main container with responsive grid layout
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">

      {/* Animated header element with hover effects */}
      <div className="p-4 transition-all duration-300 ease-in-out border-2 border-[#1A1A1A] rounded-full text-xl text-gray-300 hover:text-white hover:scale-110 hover:bg-[#1A1A1A]">
        This is the first Next.js App.
      </div>

      {/* Main content area */}
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        {/* Next.js logo with dark mode inversion */}
        <Image
          className="dark:invert" // Auto-inverts in dark mode
          src="/next.svg" // From public folder
          alt="Next.js logo"
          width={180} // Required for optimization
          height={38}
          priority // Preloads this important image
        />

        {/* Instruction list with custom font */}
        <ol className="list-inside list-decimal text-sm/6 text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
          <li className="mb-2 tracking-[-.01em]">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-[family-name:var(--font-geist-mono)] font-semibold">
              app/page.js
            </code>
          </li>
          <li className="tracking-[-.01em]">
            Save and see your changes instantly.
          </li>
        </ol>

        {/* Action buttons container (column on mobile, row on desktop) */}
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          {/* Deploy button with Vercel logo */}
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>

          {/* Documentation button */}
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </div>
      </main>

      {/* Footer with three link items */}
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        {/* Learn link */}
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>

        {/* Examples link */}
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>

        {/* Next.js website link */}
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>

  );
}
