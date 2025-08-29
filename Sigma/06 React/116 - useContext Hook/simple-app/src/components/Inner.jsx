// Theory: The `Inner` component consumes the `numContext` using the `useContext` hook. 
// This allows the component to access the shared state (`num` and `setNum`) provided by the `App` component 
// without having to receive them as props from the parent components (`Middle` or `Outer`).
// Any updates made to `num` will trigger a re-render here, allowing the `Inner` component to display the updated value.





import React, { useContext } from 'react'
import { numContext } from '../context/context'

const Inner = () => {

    // Using the `useContext` hook to access the context value (`num` and `setNum`) from `numContext`.
    // This returns an object with { num, setNum } as provided by the `App` component through the `numContext.Provider`.

    const val = useContext(numContext)



    return (
        <div className='in'>

            {/* This is the Inner component */}
            This is Inner component

            <div className='data'>

                {/* Displaying the current value of `num` */}
                {/* Since `num` is part of the context, it reflects the global state set in `App`. */}
                Number : {val.num}

            </div>

        </div>
    )
}

export default Inner
