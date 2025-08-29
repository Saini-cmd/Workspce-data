/* Theory - React Functional Components
   - Purpose: Reusable UI building blocks
   - Key Benefits:
     1. Simple function syntax (easy to write/maintain)
     2. Can accept props for customization
     3. Automatically re-renders when state/props change
     4. Lightweight compared to class components
*/



import React from 'react'; // Import React library (required for JSX)

const Footer = () => {
    return (

        <div className="FOOT p-5 text-center bg-indigo-500 text-white">
            Copyright ©️ Penta | All rights reserved
        </div>

    )
}

export default Footer; // Makes component available for import
