// THEORY ABOUT main.jsx FILE
/*
  The main.jsx file is responsible for rendering the React app into the HTML page.
  It does this by accessing the 'root' div (in the index.html file) and rendering the 'App' component inside of it.
  The 'StrictMode' wrapper is used to highlight potential problems with your app during development (doesn't affect the production build).
  This file also imports global styles and the App component, which is the main component for the application.
*/



import { StrictMode } from 'react' // Importing StrictMode to help detect potential issues during development
import { createRoot } from 'react-dom/client' // Importing the method to create a root for the React app
import './index.css' // Importing global CSS styles for the app
import App from './App.jsx' // Importing the App component, which will be rendered

// Rendering the App component inside the root element on the page (the div with id="root" in index.html)
createRoot(document.getElementById('root')).render(
  <StrictMode>  {/* StrictMode is a tool that helps identify potential problems with the app's code during development */}
    <App />  {/* The main App component is rendered here */}
  </StrictMode>,
)
