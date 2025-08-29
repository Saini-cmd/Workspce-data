// Theory: The `Outer` component is a simple container component in this case, which nests other components.
// It is the parent of the `Middle` component, and it will be able to pass down any context values or props to its children,
// if those children are using them. However, in this case, `Outer` itself does not directly use the context but provides it to 
// the `Middle` component via the context provider in the parent (`App` component).





import React from 'react'
import Middle from './Middle'

const Outer = () => {
    return (
        <div className='out'>

            {/* This is the Outer component */}
            This is Outer component



            {/* The `Outer` component renders the `Middle` component */}
            <Middle />

        </div>
    )
}

export default Outer
