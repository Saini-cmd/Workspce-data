/**
 * THEORY: NextAuth.js Authentication API Route
 * This file defines the core authentication configuration for your Next.js app.
 * It handles:
 * - Setting up authentication providers (GitHub, Google, etc.)
 * - Managing secure token exchange
 * - Creating session cookies
 * The route `/api/auth/*` is automatically handled by NextAuth.js
 */



// Import NextAuth core library and GitHub provider plugin
import NextAuth from 'next-auth'
import GithubProvider from "next-auth/providers/github"



/**
 * THEORY: Authentication Providers
 * NextAuth supports multiple providers (OAuth, Email, Credentials).
 * GitHub OAuth is used here as an example:
 * - Requires clientId and clientSecret from environment variables
 * - Handles OAuth flow automatically
 * - Returns user profile data after authentication
 */

// Configure NextAuth handler with providers and settings
const handler = NextAuth({
    providers: [
        GithubProvider({
            clientId: process.env.GITHUB_ID, // GitHub OAuth App Client ID
            clientSecret: process.env.GITHUB_SECRET, // GitHub OAuth App Client Secret
            // Additional GitHub provider options can be added here
        }),
        // Other providers can be added in this array
        // GoogleProvider({...}),
        // EmailProvider({...}),
    ],

    /**
     * THEORY: Session Management
     * NextAuth automatically handles session creation and management.
     * Optional callbacks can be added here to customize:
     * - jwt: For JWT token customization
     * - session: To modify session data
     * - redirect: For custom redirects after auth
     */

})



/**
 * THEORY: Auth API Endpoints
 * NextAuth automatically creates these API routes:
 * - GET  /api/auth/signin
 * - POST /api/auth/signin/:provider
 * - GET/POST /api/auth/signout
 * - GET /api/auth/session
 * - etc.
 * We export the handler for both GET and POST methods
 */

export { handler as GET, handler as POST }
