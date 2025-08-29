/**
 * THEORY: Authentication UI with NextAuth
 * This page demonstrates:
 * - How to check authentication status
 * - Displaying user data from the session
 * - Implementing sign-in/sign-out functionality
 * Note: Must be a Client Component to use hooks and interactive elements
 */



'use client' // Required for using hooks and event handlers

// Import NextAuth React hooks for session management
import { useSession, signIn, signOut } from "next-auth/react"

export default function Home() {

  /**
   * THEORY: useSession Hook
   * - Provides access to the current auth session
   * - Returns { data: session, status } object
   * - Automatically revalidates session
   * - Works with all configured providers
   */

  const { data: session } = useSession()



  // If user is authenticated, show profile
  if (session) {
    return <>
      <div className="flex justify-center items-center h-screen bg-purple-400">

        <div className="flex flex-col justify-center items-center gap-[50px] w-[50%] h-[75%] bg-white rounded-3xl">

          <div className="flex flex-col justify-center items-center gap-[20px]">

            {/* Display user avatar from provider */}
            <img src={session.user.image} alt="logo" className="w-[80px] rounded-full border-2" />

            <h1 className="text-2xl font-semibold">Sign in successful</h1>

            {/* Display user email from provider */}
            <h1 className="text-2xl">Email ID : {session.user.email}</h1>

            {/* Display username from provider */}
            <h1 className="text-2xl">Username : {session.user.name}</h1>

          </div>

          {/* Sign out button - triggers NextAuth signOut flow */}
          <button onClick={() => signOut()} className="px-6 py-4 text-white text-xl font-semibold bg-green-500 rounded-2xl cursor-pointer">
            Sign out
          </button>

        </div>

      </div>
    </>
  }



  /**
   * THEORY: Sign-in Flow
   * Shows when no session exists
   * - signIn('github') automatically handles OAuth flow
   * - Can be customized with redirects/callbacks
   */

  return <>
    <div className="flex justify-center items-center h-screen bg-purple-400">

      <div className="flex flex-col justify-center items-center gap-[50px] w-[50%] h-[60%] bg-white rounded-3xl">

        <h1 className="text-3xl font-semibold">Sign in page</h1>

        {/* Sign in button - triggers GitHub OAuth flow */}
        <button onClick={() => signIn('github')} className="px-6 py-4 text-white text-xl font-semibold bg-green-500 rounded-2xl cursor-pointer">
          Sign in using GitHub
        </button>

      </div>

    </div>
  </>
}
