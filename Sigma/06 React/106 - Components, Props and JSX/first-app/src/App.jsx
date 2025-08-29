/*
  Theory: React Components
  - Components are the building blocks of a React application. 
  - Each component represents a part of the UI (User Interface), like a header, footer, or a card. 
  - Components help us split the UI into reusable and isolated pieces.
  - A component can be a function or a class. In modern React, we mainly use function components.
  
  Example: In the code below, 'App', 'Navbar', 'Card', and 'Footer' are all React components.
*/





/*
  Theory: JSX (JavaScript XML)
  - JSX is a syntax extension for JavaScript, which looks very similar to HTML.
  - React uses JSX to describe how the UI should look. 
  - JSX makes it easier to create React elements and components because it allows you to write HTML-like code directly in JavaScript.
  - Behind the scenes, React will convert JSX into regular JavaScript calls (e.g., React.createElement).
  - You can embed JavaScript expressions inside JSX by using curly braces `{}`.
  
  Example: In the code below, the JSX syntax is used to render the Navbar, Card, and Footer components, along with other HTML-like elements.
*/





/*
  Theory: Props (Properties)
  - Props are short for "properties" and are used to pass data from one component to another.
  - Props allow you to make components dynamic. By passing different values to props, you can change how a component looks or behaves.
  - A parent component sends props to a child component.
  - Props are read-only. A child component cannot change the props it receives; they are immutable in the child component.
  
  Example: In the code below, we are passing `title` and `desp` as props to the Card component.
  These props allow each Card to display a unique title and description.
*/





// This is the root component of the app. It renders other components like Navbar, Card, and Footer. 
// JSX is used to structure HTML-like elements within the return statement.

import './App.css'
import Navbar from './components/Navbar' // Import the Navbar component
import Card from './components/Card'     // Import the Card component
import Footer from './components/Footer' // Import the Footer component

function App() {
  return (
    <>
      {/* Render Navbar component here */}
      <Navbar />

      {/* Render a div container for the Card components */}
      <div className='cards'>
        {/* Each Card component gets its own title and description as props */}
        <Card title='Card 1' desp='This is the description of card 1. This is a nice card.' />
        <Card title='Card 2' desp='This is the description of card 2. We can copy same card again.' />
        <Card title='Card 3' desp='This is the description of card 3. The third card in the list.' />
        <Card title='Card 4' desp='This is the description of card 4. The last one.' />
      </div>

      {/* Render Footer component here */}
      <Footer />
    </>
  )
}

export default App // Export the App component so it can be used elsewhere
