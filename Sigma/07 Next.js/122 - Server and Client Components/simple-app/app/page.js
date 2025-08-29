/* Theory - Server Component in Next.js
   - Renders exclusively on the server during build time/request
   - Cannot use React hooks or browser APIs (useState, useEffect)
   - Ideal for data fetching, as it happens on the server
   - More secure as sensitive logic stays server-side
   - Better performance (no client-side JavaScript bundle needed) */



import Box from "@/components/Box";

export default function Home() {

  // This fetch happens on SERVER (visible in terminal, not browser console)
  fetch('https://jsonplaceholder.typicode.com/todos/64')
    .then(response => response.json())
    .then(json => console.log(json)) // Logs to server console



  return (

    // Main container with full viewport height and blue background
    <div className="flex justify-center items-center h-screen bg-blue-300">

      {/* Nested container with green background and border */}
      <div className="flex flex-col justify-center items-center gap-8 p-[50px] border-2 bg-green-500">

        {/* Static text rendered as pure HTML */}
        <div className="text-xl">This is a Server Component</div>

        {/* Box component - could be server or client component */}
        <Box />

      </div>

    </div>

  );
}
