// Theory: The `useState` hook is used to manage local state in a component.
// It returns an array where the first element is the current state, and the second element is a function to update that state.
// In this example, `num` holds the current state (a number), and `setNum` is used to update it.





import { useState } from 'react'
import './App.css'
import Outer from './components/Outer'
import { numContext } from './context/context'

function App() {

  // Declaring the state 'num' and a function 'setNum' to update 'num'.
  // Initially, num is set to 0.

  const [num, setNum] = useState(0)



  return (
    <>
      <div className='main'>

        {/* 
          Theory: The `numContext.Provider` component allows us to provide the context value (in this case, { num, setNum }) 
          to all child components that are wrapped by this provider. 
          
          The benefit of using Context here is that we can now access `num` and `setNum` in any component that consumes this context
          without having to pass them down as props manually.
        */}

        <numContext.Provider value={{ num, setNum }}>

          {/* This is the main App component that will display the context data */}
          This is the main App



          {/* The Outer component and any of its descendants will now have access to `num` and `setNum` */}
          <Outer />

        </numContext.Provider>

      </div>
    </>
  )
}

export default App
