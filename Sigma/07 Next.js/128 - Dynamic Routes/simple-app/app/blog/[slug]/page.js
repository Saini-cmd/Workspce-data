/**
 * THEORY: Dynamic Routes with [slug] in Next.js
 * 
 * 1. Folder Structure: 
 *    - `[slug]` is a placeholder for dynamic segments in the URL.
 *    - Example: `/blog/nextjs` → `slug = "nextjs"`.
 * 
 * 2. How It Works:
 *    - Next.js automatically passes `params` prop to the page, containing the dynamic segment.
 *    - `params.slug` maps to the value in the URL (e.g., `/blog/foo` → `params.slug = "foo"`).
 * 
 * 3. Benefits:
 *    - Reusable template: One page handles infinite paths (e.g., blog posts, products).
 *    - SEO-friendly: Each URL is unique and indexable.
 *    - Clean code: No manual route parsing.
 */



// This is a dynamic route page for `/blog/[slug]`
export default async function Page({ params }) {

    // `params` is automatically injected by Next.js
    // For `/blog/nextjs`, `params` = { slug: "nextjs" }
    let data = await params;

    return (

        <div className="p-8">

            {/* Static header */}
            <h1 className="text-4xl font-semibold">Blog Page</h1>

            {/* Dynamic content based on URL */}
            <div className="pt-5 text-2xl">
                Topic: {data.slug} {/* Displays the slug (e.g., "nextjs") */}
            </div>

            <div className="pt-3 text-2xl">
                This is a blog on {data.slug}. {/* Reuses slug for dynamic text */}
            </div>

        </div>

    );
}
