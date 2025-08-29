// Importing React and the memo function from 'react'

import React from 'react'
import { memo } from 'react'



/**
 * Theory:
 * 'memo' is a higher-order component in React that memoizes the component.
 * When wrapped with 'memo', React will skip re-rendering the component if the props 
 * haven't changed between renders. This helps optimize performance by preventing 
 * unnecessary re-renders of functional components.
 */

const Comp3 = ({ f3 }) => {

    console.log('Comp3 rendered')  // This log helps track when Comp3 is re-rendered

    return (
        <div className='box'>
            {f3()}  {/* Calling the passed function (f3) and rendering its result */}
        </div>
    )

}



// Theory:
// 'memo(Comp3)' wraps the component to ensure that it only re-renders if the 'f3' prop 
// (the function passed from the parent) has changed. If the function passed as a prop 
// ('f3') stays the same between renders, React will skip re-rendering this component, 
// improving performance.

export default memo(Comp3)  // 'memo' prevents unnecessary re-renders of Comp3
