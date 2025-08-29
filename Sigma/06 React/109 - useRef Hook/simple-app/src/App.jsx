/*
  Theory: `useRef` Hook

  - `useRef` returns a mutable object with a `.current` property, which persists across renders.
  - Changing the value of a ref does NOT trigger a re-render, unlike state variables.
  - It is mainly used for:
    1. **DOM References**: Accessing and manipulating DOM elements directly (e.g., setting styles).
    2. **Mutable Values**: Storing values (e.g., counters, timers) that don’t require UI updates.

  Key Points:
    - Use `useRef` for values that need to persist without causing re-renders.
    - Ref changes do not trigger UI updates automatically.
*/



import { useState, useRef } from 'react'
import './App.css'

function App() {

  // ========================
  // THEORY: useState Hook
  // ========================
  // The useState hook is used to create a state variable in React. 
  // This state variable will trigger a re-render of the component whenever its value changes. 
  // Here, 'count' is a state variable initialized to 0, 
  // and 'setCount' is the function used to update the 'count' state.

  const [count, setCount] = useState(0)



  // ========================
  // THEORY: useRef Hook
  // ========================
  // The useRef hook is used to create a reference object. Unlike state variables, 
  // updating a ref does not cause the component to re-render. 
  // 'num' is a ref initialized to 0, 
  // 'box1Ref' and 'box2Ref' are refs for accessing DOM elements (in this case, div elements).

  const num = useRef(0)  // Initialize a ref to store a mutable value that won't trigger a re-render
  const box1Ref = useRef()  // Ref for accessing DOM element (box1)
  const box2Ref = useRef()  // Ref for accessing DOM element (box2)



  // ========================
  // THEORY: Function hide() - Manipulating DOM using useRef
  // ========================
  // This function demonstrates how we can manipulate a DOM element directly using refs.
  // When the button is clicked, the 'box1Ref' is used to access the div (box1) and hide it by setting display to 'none'.
  // This change does not trigger a re-render of the component, unlike changing a state variable.

  function hide() {
    // Accessing the DOM element directly and hiding it
    box1Ref.current.style.display = 'none'  // Hide the box (box1)
    console.log('Box is hidden')  // Logging the action for debugging
  }



  // ========================
  // THEORY: Function deco() - Direct DOM manipulation with useRef
  // ========================
  // In this function, we change the styles of the 'box1' div element (using 'box1Ref') to add a background color 
  // and border radius. Again, this is done without re-rendering the component, as refs do not cause re-renders.

  function deco() {
    // Accessing the DOM element directly to change styles (decoration)
    box1Ref.current.style.backgroundColor = 'blue'  // Change the background color
    box1Ref.current.style.borderRadius = '20px'  // Round the corners
    console.log('Box is decorated')  // Log the action for debugging
  }



  // ========================
  // THEORY: Function showCount() - Using state (useState) for rendering
  // ========================
  // The showCount function demonstrates the typical use case of updating a state variable (count).
  // When the 'Update Count' button is clicked, the count is incremented and passed to 'setCount' to trigger a re-render.
  // The component will re-render whenever the 'count' state is updated.

  function showCount() {
    setCount(count + 1)  // Increment the state variable 'count' using the setCount function
    console.log(`The value of Count is : ${count + 1}`)  // Logging the updated count
  }



  // ========================
  // THEORY: Function showNum() - Using refs to store a mutable value
  // ========================
  // This function shows the difference between refs and state variables:
  // When 'showNum' is called, the 'num' ref is updated, but this does not trigger a re-render.
  // The value is updated in the 'num' ref object, but the UI will not automatically update to reflect that change.

  function showNum() {
    num.current = num.current + 1  // Increment the value of 'num' ref
    console.log(`The value of Num is : ${num.current}`)  // Logging the updated num value
  }



  return (
    <>
      <div className="main">

        {/* ========================
        THEORY: Rendering DOM elements and accessing them with useRef
        ======================== */}
        {/* 'box1Ref' is attached to this div element. It allows us to access this element directly in the DOM 
        without triggering a re-render of the component when we modify its style. */}

        <div ref={box1Ref} className="box">This is a box.</div>

        <div className='btns'>
          {/* Buttons to trigger functions that interact with refs or state */}
          <button onClick={hide}>Hide box</button> {/* Hide the box */}
          <button onClick={deco}>Decorate box</button> {/* Decorate the box */}
        </div>



        {/* ========================
        THEORY: Using state to display the current value
        ======================== */}
        {/* Here, the 'count' state is displayed, and whenever it's updated, 
        the component re-renders, reflecting the updated count value. Now the updated value of 'num' will also be displayed as the whole component re-renders*/}

        <div ref={box2Ref} className="box">Count : {count}  |  Num : {num.current}</div>

        <div className='btns'>
          {/* Buttons to update the state and ref variables */}
          <button onClick={showCount}>Update Count</button> {/* Updates the count (state) */}
          <button onClick={showNum}>Update Num</button> {/* Updates the num (ref) */}
        </div>

      </div>
    </>
  )
}

export default App
