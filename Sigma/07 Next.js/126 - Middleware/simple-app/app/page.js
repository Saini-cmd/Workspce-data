/**
 * THEORY: Connecting Middleware to Pages
 * - This page demonstrates the effects of the middleware
 * - Each list item corresponds to a middleware operation
 * - The middleware handles these routes before they reach the page
 */



export default function Home() {
  return (

    <div className="p-8">

      <h1 className='mb-5 text-3xl font-semibold'>Home page</h1>

      <ul className="flex flex-col gap-3 list-disc text-xl">

        {/* Connected to middleware's redirect example */}
        <li className="ml-[40px]">
          <span className="font-semibold">/about:</span> You will be redirected to this page if you attempt to access the /about page.
          {/* Middleware intercepts /about and sends user here */}
        </li>


        {/* Connected to middleware's rewrite example */}
        <li className="ml-[40px]">
          <span className="font-semibold">/contact:</span> You will be rewritten to this page if you attempt to access the /contact page.
          {/* URL stays /contact but content comes from home */}
        </li>


        {/* Connected to middleware's JSON response example */}
        <li className="ml-[40px]">
          <span className="font-semibold">/database:</span> You will receive a JSON response when accessing the /database endpoint.
          {/* Middleware blocks page render and returns JSON instead */}
        </li>


        {/* Connected to middleware's header modification example */}
        <li className="ml-[40px]">
          <span className="font-semibold">/header:</span> You will receive a response containing a custom header when accessing the /header endpoint.
          {/* Middleware adds 'myHeader' to the response */}
        </li>

      </ul>

    </div>

  );
}
