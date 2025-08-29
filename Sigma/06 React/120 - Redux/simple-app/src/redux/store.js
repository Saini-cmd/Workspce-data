/* Theory - REDUX STORE
The Redux store is the single source of truth for your application state:
1. Holds the complete state tree
2. Created using configureStore() from Redux Toolkit
3. Automatically combines reducers
4. Sets up Redux DevTools and middleware by default
Key principles:
- Single immutable state tree
- State is read-only (can only change via actions)
- Changes are made with pure reducer functions */



/* Theory - REDUCER COMBINATION
In Redux, you typically combine multiple reducers:
- Each reducer manages its own slice of state
- configureStore() automatically combines them
- The resulting state shape matches the reducer keys
Example: 
{ 
  count: (state managed by countReducer),
  num: (state managed by numReducer)
} */



import { configureStore } from '@reduxjs/toolkit'
import countReducer from './count/countSlice' // Imports the count slice reducer
import numReducer from './num/numSlice'      // Imports the number slice reducer



// Creates and configures the Redux store

export const store = configureStore({
    reducer: {
        count: countReducer, // All count-related state will be under 'count' key
        num: numReducer,     // All number-related state will be under 'num' key
    },

    /* Behind the scenes, Redux Toolkit:
    1. Combines the reducers
    2. Adds Redux DevTools support
    3. Includes redux-thunk middleware
    4. Sets up development checks */

})



/* Theory - STORE EXPORT
This exported store will be:
1. Provided to React via <Provider> in main.jsx
2. Used to dispatch actions anywhere in the app
3. Accessed via useSelector hooks in components */
