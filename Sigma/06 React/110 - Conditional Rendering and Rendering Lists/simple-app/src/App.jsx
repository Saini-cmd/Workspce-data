// Theory:
// Conditional rendering allows you to show or hide elements based on certain conditions.
// In React, this can be done using if-else statements, ternary operators, or logical && operators.
// Below, we demonstrate conditional rendering in different ways, with useState to manage the condition.



import { useState } from 'react'
import './App.css'

function App() {

  // Theory:
  // useState is a React Hook used to manage state in a function component.
  // show1 and show2 represent two separate states to control the visibility of certain elements.
  // Initially, both are set to true, meaning the elements controlled by these states will be shown initially.

  const [show1, setShow1] = useState(true)  // state to toggle visibility of Show1
  const [show2, setShow2] = useState(true)  // state to toggle visibility of Show2



  // Theory:
  // This is an array of objects representing a list.
  // Each object has an 'id', 'title', and 'desc' that will be displayed as a list of items.
  // We will use this list to demonstrate how to render lists in React.

  const list = [
    { id: 1, title: 'Sports', desc: 'Buy sports goods' },
    { id: 2, title: 'Food', desc: 'Buy food items' },
    { id: 3, title: 'Cloths', desc: 'Buy suits and dress' }
  ]



  // Theory:
  // ListItem is a functional component that receives props as an argument (in this case, 'details').
  // It is used to render each individual list item.
  // The key prop ensures that each list item is uniquely identifiable by React for efficient rendering.

  const ListItem = ({ details }) => {
    return <li className='todo'>
      <div>Title : {details.title}</div>
      <p>Description : {details.desc}</p>
    </li>
  }



  return (
    <>
      <div className="main">

        <div className="up">

          {/* Theory:
            Here, we are using conditional rendering with a ternary operator.
            If show1 is true, it will display "Show1 is true", otherwise, it shows "Show1 is false".
            This is an example of conditional rendering based on the state value (show1).
        */}

          {show1 ? <div className="mssg">Show1 is true</div> : <div className="mssg">Show1 is false</div>}



          {/* Theory:
              This is another conditional rendering using the && (logical AND) operator.
              When show2 is true, the div is rendered. If show2 is false, nothing is rendered.
              This is a simpler and shorter way to conditionally render components or elements in React.
        */}

          {show2 && <div className="mssg">Show2 is true</div>}

        </div>



        {/* Theory:
            These are buttons that toggle the visibility of the elements above using setShow1 and setShow2.
            Clicking the buttons will trigger a state change, and the component will re-render based on the new state.
        */}

        <div className="mid">
          <div onClick={() => { setShow1(!show1) }} className="btn">Toggle Show1</div>
          <div onClick={() => { setShow2(!show2) }} className="btn">Toggle Show2</div>
        </div>



        {/* Theory:
            In this section, we are rendering a list using the .map() method.
            map() is an array method that creates a new array by applying a function to each item in the array.
            In this case, we are rendering a ListItem component for each object in the 'list' array.
            The key prop is important when rendering lists in React, as it helps React track each component's state efficiently.
        */}

        <div className="down">

          <div>Rendering List :</div>

          <ul>
            {/* Theory:
                .map() loops through the 'list' array and returns a new ListItem for each item.
                The 'item' object passed to ListItem contains properties like 'id', 'title', and 'desc'.
                The ListItem component receives the 'item' as props and displays its details.
            */}

            {list.map(item => {
              return <ListItem key={item.id} details={item} />
            })}
          </ul>

        </div>

      </div>
    </>
  )
}



// Theory:
// The App component is the main component that holds the state and handles rendering.
// It demonstrates conditional rendering with both ternary operators and logical &&, as well as rendering lists in React.

export default App
