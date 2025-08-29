'use client'

/*
Theory - useRouter (again)
The useRouter hook gives access to navigation methods like push, back, replace.
You can use it to programmatically change routes when users interact with buttons or links.
This is useful to redirect users or navigate without needing anchor tags.
*/

import React from 'react'
import { useRouter } from "next/navigation";

const About = () => {
    // Initialize router for navigation
    const router = useRouter()

    // Function to navigate to the home page when clicked
    const handleClick = () => {
        router.push('/') // Go to the root page
    }

    return (
        <div className='p-5'>
            <div className="text-2xl">Hello !! This is the About Page.</div>
            {/* Div that acts like a button to navigate back to home */}
            <div onClick={handleClick} className="w-fit p-5 mt-5 bg-green-500 cursor-pointer">
                Click here to navigate to home page
            </div>
        </div>
    )
}

export default About
