// Importing React and the memo function from 'react'

import React from 'react'
import { memo } from 'react'



/**
 * Theory:
 * 'memo' is a higher-order component in React that memoizes the component.
 * When wrapped with 'memo', React will skip rendering the component if the props 
 * haven't changed between renders. This helps in optimizing the performance by preventing 
 * unnecessary re-renders of functional components.
 */

const Comp2 = ({ f2 }) => {

    console.log('Comp2 rendered')  // This log helps track when Comp2 is re-rendered

    return (
        <div className='box'>
            {f2()}  {/* Calling the passed function (f2) and rendering its result */}
        </div>
    )

}



// Theory:
// 'memo(Comp2)' wraps the component to ensure that it only re-renders if the 'f2' prop 
// (the function passed from the parent) has changed. If the function passed as a prop 
// ('f2') stays the same between renders, React will skip re-rendering this component, 
// improving performance.

export default memo(Comp2)  // 'memo' prevents unnecessary re-renders of Comp2
