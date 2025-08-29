'use client'

/*
Theory - useParams
The useParams hook lets you access dynamic route parameters in a Next.js page or component.
For example, in a route like /blog/[name], the [name] part is dynamic and can change.
useParams returns an object where each key is a dynamic segment name, and the value is the actual URL part.
This allows you to render content based on the URL, like showing a blog post by its name.
*/

import React from 'react'
// Import useParams hook to get dynamic route parameters
import { useParams } from 'next/navigation'

const Blog = () => {
    // Get the route parameters from the URL
    const params = useParams()

    return (
        <div>
            <div className="p-5 text-2xl">
                {/* Display the blog name from URL parameter */}
                This is a blog about <span className='text-purple-500'>{params.name}</span>
            </div>
        </div>
    )
}

export default Blog
