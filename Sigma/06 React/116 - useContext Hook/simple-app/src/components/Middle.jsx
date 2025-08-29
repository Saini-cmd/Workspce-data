// Theory: The `useContext` hook is used to access the value of a context (in this case, `numContext`) 
// that was provided by a `Provider` higher up in the component tree. 
// In this case, `useContext(numContext)` gives us access to the `num` value and `setNum` function provided by the `App` component.

// The `Middle` component consumes the context data (`num` and `setNum`) and can use them as if they were normal state variables.





import React, { useContext } from 'react'
import Inner from './Inner'
import { numContext } from '../context/context'

const Middle = () => {

    // Accessing the context value (num and setNum) using useContext hook.
    // `val` will be an object containing { num, setNum } as provided by the `App` component's `numContext.Provider`.

    const val = useContext(numContext)



    return (
        <div className='mid'>

            {/* This is the Middle component */}
            <div>This is Middle component. Click

                {/* When clicked, this will update the 'num' by incrementing it by 1 */}
                <span onClick={() => { val.setNum(val.num + 1) }}> here </span>

                to update the Number.

            </div>



            {/* Rendering the Inner component */}
            <Inner />

        </div>
    )
}

export default Middle
