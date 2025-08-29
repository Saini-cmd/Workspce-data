import React from 'react'

// Importing NavLink from react-router-dom to create navigation links with automatic active state tracking

import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <div>

            {/* The 'nav' element contains the navigation links, styled using Tailwind CSS classes */}

            <nav className='flex gap-[10px] h-[60px] bg-cyan-300 text-lg'>

                {/* 
                Theory: The 'NavLink' component is used to create links that automatically 
                apply an active style when the link corresponds to the current URL. 
                The 'to' prop specifies the target URL (route).
                */}



                {/* Link for the home page */}
                {/* 
                    Theory: 'e.isActive' checks if the current link's route matches the current URL.
                    If it's active, the 'bg-blue-500' class is added to highlight the link.
                */}

                <NavLink
                    to={'/'}
                    className={(e) => {
                        return `flex justify-center items-center p-5 h-full ${e.isActive ? 'bg-blue-500' : ''}`
                    }}
                > Home </NavLink>



                {/* Link for the about page */}
                {/* 
                    Theory: Same behavior as the home link, 'e.isActive' applies the 'bg-blue-500' 
                    class if the current URL matches this route ('/about').
                */}

                <NavLink
                    to={'/about'}
                    className={(e) => {
                        return `flex justify-center items-center p-5 h-full ${e.isActive ? 'bg-blue-500' : ''}`
                    }}
                > About </NavLink>



                {/* Link for the contact page */}
                {/* 
                    Theory: Same behavior for the contact link, highlighting when this route is active.
                */}

                <NavLink
                    to={'/contact'}
                    className={(e) => {
                        return `flex justify-center items-center p-5 h-full ${e.isActive ? 'bg-blue-500' : ''}`
                    }}
                > Contact </NavLink>

            </nav>

        </div>
    )
}

export default Navbar
