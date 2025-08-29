// --------------------------
// THEORY: useEffect Hook Basics
// --------------------------
// The `useEffect` hook allows you to perform side effects in function components. 
// It is used to handle tasks like data fetching, subscriptions, or manually updating 
// the DOM after a render. The `useEffect` hook runs after the render cycle, and 
// it can be configured to run based on specific state or prop changes, or run only once.



import { useState, useEffect } from 'react'
import './App.css'
import Card from "./components/Card.jsx";

function App() {

  // --------------------------
  // THEORY: useState Hook
  // --------------------------
  // The `useState` hook is used to manage state in function components.
  // In this case, `count` is initialized to 0, and `setCount` is the function to update it.

  const [count, setCount] = useState(0)
  const [txt, setTxt] = useState('')



  // --------------------------
  // THEORY: useEffect with Dependency Array
  // --------------------------
  // The `useEffect` hook runs after every render by default. However, 
  // you can pass an array of dependencies as the second argument to only 
  // run the effect when certain variables change. Here, it runs only 
  // when the `count` state changes.

  useEffect(() => {
    // Alert when `count` changes
    alert('APP : Count was changed !!')

    // Update `txt` by appending a letter based on the `count`
    setTxt(txt + String.fromCharCode(65 + count))
  }, [count]) // This effect depends on `count`. It runs whenever `count` changes.

  return (
    <div className='main'>
      {/* 
        Pass `txt` state as a prop to the Card component.
        The Card component will react to changes in the `mssg` prop.
      */}
      <Card mssg={txt} />
      {/* 
        Button that increments `count` on each click.
        Each time the button is clicked, `setCount` will increment the `count` state.
      */}
      <button onClick={() => setCount((count) => count + 1)}>Click Me</button>
    </div>
  )
}

export default App
