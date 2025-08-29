/* Theory - CONNECTING REDUX TO COMPONENTS
React-Redux provides hooks to interact with the Redux store:
1. useSelector - Reads state from the store
2. useDispatch - Gets the dispatch function to send actions
3. No need for connect() HOC with these hooks */



import './App.css'
import { useSelector, useDispatch } from 'react-redux'

// Importing all action creators from our slices

import { increment, decrement, incrementByAmount, multiply } from './redux/count/countSlice'
import { add, sub, mult, div } from './redux/num/numSlice'



function App() {

  // Getting current state values

  const count = useSelector((state) => state.count.value) // Accesses count slice's value
  const num = useSelector((state) => state.num.value)     // Accesses num slice's value
  const dispatch = useDispatch() // Gets the dispatch function



  return (
    <>
      <div className='main'>

        <div className="box">

          {/* Count Section */}

          <div className="part">

            <div className="val">Count : {count}</div>

            <div className="btns">

              {/* Dispatching count actions */}

              <div onClick={() => dispatch(increment())} className="btn">
                +1 {/* Dispatches {type: 'count/increment'} */}
              </div>
              <div onClick={() => dispatch(decrement())} className="btn">
                -1 {/* Dispatches {type: 'count/decrement'} */}
              </div>
              <div onClick={() => dispatch(incrementByAmount(5))} className="btn">
                +5 {/* Dispatches {type: 'count/incrementByAmount', payload: 5} */}
              </div>
              <div onClick={() => dispatch(multiply(2))} className="btn">
                *2 {/* Dispatches {type: 'count/multiply', payload: 2} */}
              </div>

            </div>

          </div>



          {/* Num Section */}

          <div className="part">

            <div className="val">Num : {num}</div>

            <div className="btns">

              {/* Dispatching num actions */}

              <div onClick={() => dispatch(add())} className="btn">
                +1 {/* Dispatches {type: 'num/add'} */}
              </div>
              <div onClick={() => dispatch(sub())} className="btn">
                -1 {/* Dispatches {type: 'num/sub'} */}
              </div>
              <div onClick={() => dispatch(mult())} className="btn">
                *2 {/* Dispatches {type: 'num/mult'} */}
              </div>
              <div onClick={() => dispatch(div())} className="btn">
                /2 {/* Dispatches {type: 'num/div'} */}
              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default App
