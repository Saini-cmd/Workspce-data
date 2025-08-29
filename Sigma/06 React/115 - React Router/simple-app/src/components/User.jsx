import React from 'react'

// Importing 'useParams' from 'react-router-dom' to access dynamic parameters in the URL

import { useParams } from 'react-router-dom'

const User = () => {

    // Theory: 'useParams' is a hook provided by React Router that gives access to the route parameters.
    // In this case, it's used to access the 'username' parameter from the URL (e.g., /user/:username).

    const params = useParams()

    return (
        <div className='flex justify-center items-center w-full h-[80%] text-xl'>

            {/* 
                Theory: The 'params.username' is dynamically captured from the URL path (e.g., '/user/johndoe').
                If 'params.username' is not null, the username is displayed in the message. Otherwise, it shows nothing.
            */}

            <div>Hello user !! {params.username === null ? '' : `Your name is ${params.username}`}</div>

        </div>
    )
}

export default User
