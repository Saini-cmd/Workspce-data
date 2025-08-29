/*
  Theory: React Router DOM is a library for handling routing in a React app. It allows you to define routes (URLs) 
  and associate them with specific components, enabling navigation within a single-page application (SPA).

  Key Concepts:

  1. **createBrowserRouter**:
     - Creates a router that listens to URL changes and renders the corresponding component. It's used to set up routes for different paths in the app.
  
  2. **RouterProvider**:
     - Provides the router configuration to the entire app, enabling routing functionality. It ensures that the correct component is displayed based on the active URL.

  3. **Dynamic Routes**:
     - React Router allows the creation of dynamic routes with parameters (like `:username`), enabling personalized pages or content based on the URL (e.g., `/user/johndoe`).

  4. **URL Matching**:
     - React Router matches the current URL to a predefined path, rendering the associated component. It can handle exact and dynamic path matching.

  5. **Advantages**:
     - React Router DOM simplifies navigation in SPAs, making it easy to create seamless transitions between different views or components in the app.
*/





// Importing necessary components and modules for routing and rendering

import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import User from './components/User'

// Importing react-router-dom methods for routing

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {

  // Theory: The 'createBrowserRouter' function is used to create a router object that maps different paths to their corresponding components. It is a key feature of React Router 6.
  // The 'path' is the URL structure, and the 'element' is the React component that should be rendered when that URL is visited.

  const router = createBrowserRouter([
    {
      path: '/', // This is the homepage route
      element: <> <Navbar /> <Home /> </> // Navbar and Home components are displayed when the user visits the home page
    },
    {
      path: '/about', // This route is for the About page
      element: <> <Navbar /> <About /> </> // Navbar and About components are rendered for the about page
    },
    {
      path: '/contact', // This route is for the Contact page
      element: <> <Navbar /> <Contact /> </> // Navbar and Contact components are rendered for the contact page
    },
    {
      path: '/user/:username', // This is a dynamic route for user pages using a parameter ':username'
      element: <> <Navbar /> <User /> </> // Navbar and User components are rendered for a user-specific page
    }
  ])



  return (
    <>

      {/* Theory: The RouterProvider component is used to "provide" the router configuration to the app. This makes routing functionality available throughout the entire application. */}

      <div className='h-screen bg-cyan-100'>
        <RouterProvider router={router} /> {/* This component renders the appropriate route based on the current URL */}
      </div>

    </>
  )
}

export default App
