// THEORY ABOUT REACT
/*
  React is a JavaScript library for building user interfaces. 
  It allows developers to create reusable UI components, manage state, and handle dynamic updates to the user interface with minimal effort.
  React works by maintaining a virtual DOM, which is a lightweight copy of the actual DOM. 
  When a component's state changes, React updates the virtual DOM first, compares it to the real DOM, and then only makes the necessary changes to the actual DOM for optimal performance.
  It is widely used for developing fast and interactive web applications.

  React's component-based structure allows for code reusability and easier management of application states.
*/





// WHY USE REACT
/*
  React offers many benefits:
  - **Component-based architecture**: React breaks down the UI into smaller, reusable components. This makes it easy to manage and maintain large applications.
  - **Efficient updates**: React updates only the parts of the DOM that have changed, making it faster and more efficient than traditional approaches.
  - **Declarative syntax**: React's declarative nature makes it easier to describe the UI. Developers write components that describe what the UI should look like, and React takes care of updating the UI when the data changes.
  - **Ecosystem and community**: React has a large and active community, providing many tools, libraries, and resources that make development easier.
*/





// BASIC REACT APP STRUCTURE
/*
  This is a basic structure of a React app built using the Vite build tool. Let's break it down:

  1. **Imports**: 
     - `useState`: A React hook used to add state to functional components.
     - `reactLogo` and `viteLogo`: Imported images to display logos.
     - `App.css`: The CSS file for styling the components.

  2. **The `App` component**:
     - React components are the building blocks of a React app. The `App` component here is a function that returns JSX.
     - **State management with `useState`**: The `useState` hook is used to create a state variable `count` and a function `setCount` to update that state.
*/





import { useState } from 'react' // Importing the 'useState' hook from React
import reactLogo from './assets/react.svg' // Importing the React logo image
import viteLogo from '/vite.svg' // Importing the Vite logo image
import './App.css' // Importing CSS file for styling

function App() {
  // Using the useState hook to create a state variable 'count' with initial value of 0
  const [count, setCount] = useState(0)

  return (
    <>
      {/* JSX Syntax: This returns HTML-like code within a React component */}
      <div>
        {/* Link to Vite website with the Vite logo */}
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        {/* Link to React website with the React logo */}
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      {/* Header displaying the text "Vite + React" */}
      <h1>Vite + React</h1>

      {/* A div with a button that displays the current count */}
      <div className="card">
        {/* Button that updates the state when clicked */}
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count} {/* Display the current count value */}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR {/* HMR stands for Hot Module Replacement */}
        </p>
      </div>

      {/* Additional paragraph that encourages users to learn more */}
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App // Exporting the App component to be used in other parts of the app
