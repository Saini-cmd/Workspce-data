/**
 * THEORY: Catch-All Routes with [...val] in Next.js
 * 
 * 1. Folder Structure:
 *    - `[...val]` captures ALL segments after `/about/` into an array.
 *    - Example: `/about/team/lead` → `val = ["team", "lead"]`.
 * 
 * 2. Key Differences from [slug]:
 *    - `[slug]` matches a single segment (e.g., `/about/team` → `slug: "team"`).
 *    - `[...val]` matches N segments (e.g., `/about/team/lead/india` → `val: ["team", "lead", "india"]`).
 * 
 * 3. Use Cases:
 *    - Nested paths (e.g., `/docs/getting-started/react`).
 *    - Flexible hierarchies (e.g., `/categories/electronics/phones`).
 */



// This is a catch-all route for `/about/[...val]`
export default async function Page({ params }) {

    // `params.val` is an array of all URL segments after `/about/`
    // Example: `/about/john/usa/30` → `params.val = ["john", "usa", "30"]`
    let data = await params;

    return (

        <div className="p-8">

            {/* Static header */}
            <h1 className="text-4xl font-semibold">About Page</h1>

            {/* Dynamic content using the catch-all segments */}
            <div className="py-5 text-2xl">
                This page is about {data.val[0]} from {data.val[1]} who is {data.val[2]} years old.
                {/* Example output for `/about/john/usa/30`:
                   "This page is about john from usa who is 30 years old." */}
            </div>

        </div>

    );
}
