// Theory: React Hooks (General Explanation)
// React Hooks were introduced in React 16.8 to allow developers to use state and other React features in functional components, 
// making it possible to write cleaner and more concise code without the need for class components.
// Prior to hooks, state management and lifecycle methods were only available in class components.
// With hooks, we can use features like state, context, and lifecycle methods in functional components.
// Some common hooks include `useState`, `useEffect`, `useContext`, and `useReducer`.
// In this example, we're using the `useState` hook, which is the most commonly used hook for managing state in functional components.



import { useState } from 'react'
import './App.css'

function App() {

  // Theory: useState Hook
  // The `useState` hook is a function that lets you add state to your functional components.
  // The useState hook returns two things:
  // 1. The current state value (in this case `num`).
  // 2. A function (`setnum`) that allows you to update the state.
  // The state is initialized to 0 in this case, so when the component first renders, `num` is 0.
  // The `useState` hook only works inside functional components and allows you to update and access the state easily.

  const [num, setnum] = useState(0)

  return (
    <>
      {/* Theory: JSX Rendering with State */}
      {/* In React, JSX is the syntax used to define the structure of the component's UI.
          It is a combination of HTML-like code and JavaScript.
          The value of `num` is dynamically displayed in the JSX. React re-renders the component automatically
          whenever the state (`num`) is updated. */}
      <div className="box">

        {/* Theory: Displaying and Updating State in JSX */}
        {/* The state `num` is inserted dynamically inside the JSX using curly braces `{num}`.
            When `num` changes, React updates the displayed value in the DOM automatically. */}
        <p>Count : {num}</p>

        {/* Theory: Handling Events and State Updates */}
        {/* The `onClick` handlers are set up for each button. When the user clicks a button, the associated event handler 
            calls the `setnum` function to update the state (`num`). */}
        <div className='btns'>

          {/* Theory: Decreasing State */}
          {/* Clicking this button will decrease the value of `num` by 1.
              `setnum(num - 1)` is called to set the new state value, which triggers a re-render with the updated value. */}
          <div className='btn' onClick={() => { setnum(num - 1) }}>-1</div>

          {/* Theory: Resetting State */}
          {/* Clicking this button will reset the value of `num` to 0 by calling `setnum(0)`. */}
          <div className='btn' onClick={() => { setnum(0) }}>Reset</div>

          {/* Theory: Increasing State */}
          {/* Clicking this button will increase the value of `num` by 1. 
              `setnum(num + 1)` updates the state by adding 1 to the current value of `num`. */}
          <div className='btn' onClick={() => { setnum(num + 1) }}>+1</div>

        </div>
      </div>
    </>
  )
}

export default App
