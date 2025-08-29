// THEORY: Event Handling in React
// In React, event handling is similar to regular JavaScript, but with a few key differences:
// 1. React events are named using camelCase (e.g., 'onClick' instead of 'onclick').
// 2. In React, event handlers are passed as functions, not strings (you pass a reference to the function).
// 3. React's event system is synthetic, meaning it wraps the native browser events to ensure cross-browser compatibility.
// 4. React events are automatically bound to the component's instance, so you don't need to manually bind 'this'.
// Event handlers in React can trigger functions that modify the component's state, making the UI reactive to user actions.





import { useState } from 'react'
import './App.css'

function App() {

  // THEORY: Common Event Handlers
  // React has several common event handlers for typical user interactions. Some of the most used ones are:
  // - onClick: Triggered when an element is clicked.
  // - onMouseOver and onMouseLeave: Triggered when the mouse enters or leaves an element.
  // - onKeyDown: Triggered when a key is pressed on the keyboard.
  // These handlers are useful for building interactive UIs and reacting to user actions.
  // In the provided example, we handle clicks, mouse hover, and keyboard events.





  // useState is a Hook that lets you add state to a function component in React.
  // Here, we use useState to initialize the state for mssg1, which controls the message displayed in Box 1.

  const [mssg1, setmssg1] = useState('This is Box 1')

  // showMssg is an event handler function that updates the state of mssg1 when Box 1 is clicked.
  // This demonstrates handling a click event in React.

  const showMssg = () => {
    setmssg1('Box 1 clicked !!') // Change message when Box 1 is clicked

    // setTimeout is used here to reset the message back to the original after 2 seconds.
    // This introduces an asynchronous operation that occurs after the initial event.
    setTimeout(() => {
      setmssg1('This is Box 1') // Reset the message after 2 seconds
    }, 2000)
  }





  // useState is also used for managing a boolean state called 'active' for Box 2.
  // We use this to determine the style of Box 2 when it is hovered over.

  const [active, setactive] = useState(false)





  // Similar to mssg1, mssg2 holds the message for Box 3.

  const [mssg2, setmssg2] = useState('This is Box 3')

  // showKey handles keyboard events.
  // Specifically, it listens for the "keydown" event to detect when the space key is pressed.

  const showKey = (e) => {
    if (e.key === ' ') { // Check if the pressed key is the space key
      setmssg2('Space key pressed !!') // Change message when space key is pressed

      // Similar to Box 1, we use setTimeout to reset the message back after 2 seconds.
      setTimeout(() => {
        setmssg2('This is Box 3') // Reset the message after 2 seconds
      }, 2000)
    }
  }





  // THEORY: Handling Input Events
  // In React, form elements (inputs, selects, etc.) are typically controlled components. This means the value of the element is bound to the state of the component.
  // Handling input events is done via the 'onChange' event, which listens for changes in the input and updates the state.
  // This allows you to track user input and modify the state as needed, making it easy to build forms and handle user input.
  // In this case, we use onChange to capture user input for email and phone fields and store it in the 'form' state.





  // Managing form data in React is often done through useState and input change handlers.
  // Here, we initialize an empty form state and update it as the user types in the input fields.

  const [form, setform] = useState({})

  // putData handles the change events from the input fields.
  // It updates the form state whenever a user types into the fields.

  const putData = (e) => {
    // Update the form state with the current input field's value
    setform({ ...form, [e.target.name]: e.target.value })
    console.log(form) // Log the current form data for debugging
  }





  return (
    <>
      <div className="main">

        <div className='lst'>

          {/* onClick event handler for Box 1. 
          When the user clicks Box 1, the showMssg function is triggered to change its message. */}
          <div onClick={showMssg} className="box"> {mssg1} </div>

          {/* onMouseOver and onMouseLeave are event handlers for mouse hover.
          When the mouse hovers over Box 2, the active state is set to true, and the box changes its class to 'blue'.
          When the mouse leaves, the active state is set back to false, removing the 'blue' class. */}
          <div onMouseOver={() => { setactive(true) }}
            onMouseLeave={() => { setactive(false) }}
            className={`box ${active ? 'blue' : ''}`}>This is Box 2</div>

          {/* onKeyDown event handler for Box 3.
          This listens for keydown events and triggers showKey when the user presses a key.
          Specifically, it checks for the space key. */}
          <div onKeyDown={showKey} tabIndex={0} className="box"> {mssg2} </div>

        </div>

        <div className='inp'>
          {/* This is a simple input field for an email.
          The value is bound to the state form.email, and any change in the input field triggers the putData function. */}
          <span>Email</span>
          <input type="text" name='email' value={form.email ? form.email : ''} onChange={putData} />
        </div>

        <div className='inp'>
          {/* Similar to the email input, this is a phone number input field.
          The onChange event is handled by the putData function, which updates the form state. */}
          <span>Phone</span>
          <input type="text" name='phone' value={form.phone ? form.phone : ''} onChange={putData} />
        </div>

      </div>
    </>
  )
}

export default App
