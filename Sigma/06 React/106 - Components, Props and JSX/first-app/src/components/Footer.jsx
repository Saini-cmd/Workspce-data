// The Footer component renders a simple footer with copyright text. It is a static component that does not require props.

import React from 'react' // Import React for creating the Footer component
import './Footer.css' // Import styling for the Footer

const Footer = () => {
    return (
        <div className="foot">
            {/* Display a simple footer with copyright and a "Made with ❤️" message */}
            <p>&copy; 2025 DecaMaze. All rights reserved. | Made with ❤️</p>
        </div>
    )
}

export default Footer // Export the Footer component so it can be used in the App component
