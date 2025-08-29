/**
 * THEORY: Next.js Middleware Fundamentals
 * - Middleware runs before a request is completed
 * - Can modify requests/responses, redirect, rewrite, or add headers
 * - Executes for all matching routes before rendering
 * Key Benefits:
 * 1. Route protection (authentication)
 * 2. URL manipulation (redirects/rewrites)
 * 3. Response modification (headers, cookies)
 * 4. Performance optimization (block unwanted requests early)
 */



import { NextResponse } from 'next/server'

export function middleware(request) {

    // Redirect Example - Changes URL in browser
    if (request.nextUrl.pathname.startsWith('/about')) {
        // THEORY: Redirects
        // - Sends user to different URL (visible in address bar)
        // - Useful for authentication, deprecated routes
        return NextResponse.redirect(new URL('/', request.url))
    }


    // Rewrite Example - Keeps original URL but serves different content
    if (request.nextUrl.pathname.startsWith('/contact')) {
        // THEORY: Rewrites
        // - Shows original URL but serves content from different path
        // - Good for URL masking or API routing
        return NextResponse.rewrite(new URL('/', request.url))
    }


    // JSON Response Example
    if (request.nextUrl.pathname.startsWith('/database')) {
        // THEORY: Custom Responses
        // - Can return JSON instead of pages
        // - Useful for API endpoints or error messages
        return NextResponse.json({ message: 'Access to database is not allowed' })
    }


    // Header Modification Example
    if (request.nextUrl.pathname.startsWith('/header')) {
        // THEORY: Response Headers
        // - Add/modify headers before response is sent
        // - Useful for security policies, CORS, or custom metadata
        const response = NextResponse.json({ message: 'This response has a custom header' })
        response.headers.set('myHeader', 'Hello World')
        return response
    }

}
