'use client'

/*
Theory - Next.js Navigation Hooks
Next.js provides special hooks to handle navigation and URL management inside React components.
These hooks allow you to programmatically move between pages, read current URL info, and access route parameters.
They are essential for building dynamic and interactive web apps where navigation depends on user actions or data.
Common hooks include useRouter, usePathname, useParams, and useSearchParams.
They are all imported from 'next/navigation' and used inside client components.
*/

// Importing the useRouter hook from Next.js to control navigation programmatically
import { useRouter } from "next/navigation";

export default function Home() {
  // Initialize the router object to access navigation methods
  const router = useRouter()

  // Function to handle user clicking the button to navigate to the /about page
  const handleClick = () => {
    router.push('/about') // Using router.push to programmatically navigate to '/about'
  }

  return (
    <div className="p-5">
      <div className="text-2xl">Home Page</div>
      {/* Clickable div that triggers navigation when clicked */}
      <div onClick={handleClick} className=" w-fit p-5 mt-5 bg-blue-500 cursor-pointer">
        Click here to navigate to /about
      </div>
    </div>
  );
}
