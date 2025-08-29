/**
 * Theory: useCallback Hook in React
 * 
 * The `useCallback` hook is used to memoize functions in React. By default, functions are 
 * recreated on every render, which can lead to unnecessary re-renders, especially when 
 * those functions are passed as props to child components or used in hooks like `useEffect`.
 * 
 * `useCallback` returns a memoized version of a function that only changes if its dependencies 
 * change. This helps in preventing unnecessary re-renders and optimizing performance, particularly 
 * in large applications where functions are passed down to child components frequently.
 * 
 * **Use `useCallback` when:**
 * - You need to pass a stable function reference to child components.
 * - The function is used inside hooks like `useEffect` with dependencies.
 * - You want to prevent unnecessary re-creations of functions and improve performance.
 */





// Importing necessary hooks and components

import { useState, useCallback } from 'react'
import './App.css'
import Comp1 from './components/Comp1'
import Comp2 from './components/Comp2'
import Comp3 from './components/Comp3'

function App() {

  // Declaring state variables 'count' and 'num' with useState
  // These will keep track of the respective values and allow us to update them when needed.

  const [count, setCount] = useState(0)
  const [num, setNum] = useState(0)



  // Theory: The useCallback hook is used to memoize a function definition.
  // By memoizing, it ensures that the function is not re-created on every re-render.
  // It only changes when one of the dependencies in the dependency array changes.



  // 'func1' is a normal function without useCallback.
  // It gets re-created on each render because it's not memoized.

  const func1 = () => {
    return 'This is function 1 without usecallback. ' + `Count : ${count} | Num : ${num}`
  }



  // Theory: useCallback is used here to memoize the function definition.
  // The function is only re-created when the dependencies (here, an empty array) change.
  // Since there are no dependencies in the array, func2 will never be re-created on re-renders,
  // improving performance in certain situations, especially when passing the function to child components.

  const func2 = useCallback(() => {
    return 'This is function 2 with usecallback. ' + `Count : ${count} | Num : ${num}`
  }, []) // Empty dependency array means func2 will stay the same across renders



  // Theory: In func3, we use useCallback with a dependency array.
  // This means func3 will only be re-created when 'count' changes.
  // By adding count as a dependency, we ensure func3 only updates when necessary,
  // avoiding unnecessary re-creations during re-renders.

  const func3 = useCallback(() => {
    return 'This is function 3 with usecallback and dependency array. ' + `Count : ${count} | Num : ${num}`
  }, [count]) // Dependency array includes 'count', so func3 is recreated only when 'count' changes



  // The returned JSX renders the UI with buttons and displays for 'count' and 'num'

  return (
    <>
      <div className="main">

        <div className="tray">

          {/* Passing func1, func2, and func3 as props to child components */}
          {/* Note: func1 is a normal function (not memoized), while func2 and func3 are memoized using useCallback */}

          <div>
            <Comp1 f1={func1} />
            <Comp2 f2={func2} />
            <Comp3 f3={func3} />
          </div>



          {/* Buttons to increment the 'count' and 'num' values */}

          <div className="down">
            <div className="btn" onClick={() => setCount(count + 1)}>Count : {count}</div>
            <div className="btn" onClick={() => setNum(num + 1)}>Num : {num}</div>
          </div>

        </div>

      </div>
    </>
  )
}

export default App
