// The Navbar component is responsible for rendering the navigation bar with links. 
// JSX is used to create the structure of the navigation bar.

import React from 'react' // Import React for creating the component
import './Navbar.css' // Import styling for the Navbar
import logo from '../assets/react.svg' // Import the logo image to display in the Navbar

const Navbar = () => {
    return (
        <div className='top'>
            {/* Display the logo image */}
            <img src={logo} alt="logo" />

            {/* Create a list for the navigation links */}
            <ul>
                <li>Home</li>
                <li>Products</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </div>
    )
}

export default Navbar // Export the Navbar component so it can be used in other files
