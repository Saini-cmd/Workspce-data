/* Theory - REDUX TOOLKIT SLICES
A slice is a collection of Redux logic for a single feature:
1. Contains the reducer logic
2. Automatically generates action creators
3. Defines the initial state
Key benefits:
- Reduces boilerplate code
- Provides mutable-looking syntax (using Immer)
- Organizes related state and actions together */



/* Theory - SLICE COMPONENTS
Every slice contains:
1. name - prefix for generated action types
2. initialState - starting state value
3. reducers - functions that handle state updates
4. (Optional) extraReducers - for handling other action types */



import { createSlice } from '@reduxjs/toolkit'

// Initial state for this slice

const initialState = {
    value: 0, // The starting value for our counter
}



/* Theory - CREATE SLICE
createSlice() automatically generates:
1. Action creators (increment, decrement, etc.)
2. Action types ('count/increment', 'count/decrement')
3. Reducer function */

export const countSlice = createSlice({
    name: 'count', // Used as prefix for generated action types
    initialState,  // Starting state for this slice
    reducers: {

        /* Theory - REDUCER FUNCTIONS
        Each reducer handles a specific action:
        - Receives current state
        - May receive payload via action.payload
        - Uses Immer (can write "mutating" logic) */

        increment: (state) => {
            state.value += 1 // Direct mutation (thanks to Immer)
        },
        decrement: (state) => {
            state.value -= 1
        },
        incrementByAmount: (state, action) => {
            state.value += action.payload // Uses payload from dispatched action
        },
        multiply: (state, action) => {
            state.value *= action.payload
        }
    },
})



/* Theory - AUTO-GENERATED ACTIONS
createSlice creates action creators for each reducer:
- increment() -> { type: 'count/increment' }
- incrementByAmount(5) -> { type: 'count/incrementByAmount', payload: 5 } */

export const { increment, decrement, incrementByAmount, multiply } = countSlice.actions



/* Theory - REDUCER EXPORT
The slice's reducer function is exported to:
1. Be combined in the store configuration
2. Handle all actions for this state slice */

export default countSlice.reducer
