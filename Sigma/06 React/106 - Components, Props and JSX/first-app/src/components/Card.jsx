// The Card component is designed to display individual cards with a title and description.
// It receives props (title, desp) from the parent component (App) to customize each card's content.

import React from 'react' // Import React to create the Card component
import './Card.css' // Import styling for the Card component

const Card = (props) => {
    return (
        <div className='card'>
            {/* Display the title passed as a prop */}
            <span>{props.title}</span>

            {/* Display the description passed as a prop */}
            <p>{props.desp}</p>

            {/* Render buttons for the Card */}
            <div className='btn b1'>Like</div>
            <div className='btn b2'>Share</div>
        </div>
    )
}

export default Card // Export the Card component so it can be used in the App component
