// Importing React and the memo function from 'react'

import React from 'react'
import { memo } from 'react'



/**
 * Theory:
 * 'memo' is a higher-order component in React that memoizes the component.
 * When wrapped with 'memo', React will skip rendering the component if the props 
 * haven't changed between renders. This can improve performance by preventing 
 * unnecessary re-renders of functional components.
 */

const Comp1 = ({ f1 }) => {

    console.log('Comp1 rendered')  // This log helps track when Comp1 is re-rendered

    return (
        <div className='box'>
            {f1()}  {/* Calling the passed function (f1) and rendering its result */}
        </div>
    )

}



// Theory:
// 'memo(Comp1)' wraps the component to ensure that it only re-renders if the 'f1' prop 
// (the function passed from the parent) has changed. If the function passed as a prop 
// ('f1') stays the same between renders, React will skip re-rendering this component, 
// improving performance.

export default memo(Comp1)  // 'memo' prevents unnecessary re-renders of Comp1
