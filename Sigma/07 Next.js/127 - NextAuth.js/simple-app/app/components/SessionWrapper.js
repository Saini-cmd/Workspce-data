/**
 * THEORY: Session Provider Wrapper
 * The SessionProvider makes authentication state available throughout your Next.js application.
 * Key features:
 * - Provides session data to all child components
 * - Handles session synchronization across tabs/windows
 * - Manages session refresh and revalidation
 * Must be used at the application root level
 */



'use client' // Marks this as a Client Component since we use React context

// Import the SessionProvider from NextAuth
import { SessionProvider } from "next-auth/react"



/**
 * THEORY: SessionProvider Component
 * This wrapper component:
 * - Takes children as props (your application components)
 * - Uses React context to share session data
 * - Automatically handles session updates
 * - Works with both JWT and database sessions
 */

const SessionWrapper = ({ children }) => {
    return (

        <SessionProvider /* SessionProvider makes the auth session available to all child components */>
            {children /* Your entire application goes here */}
        </SessionProvider>

    )
}

export default SessionWrapper
