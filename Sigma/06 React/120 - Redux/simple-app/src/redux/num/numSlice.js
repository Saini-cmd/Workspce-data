/* Theory - NUM SLICE PATTERN
This slice follows the same structure as countSlice but with different operations:
1. Manages a numeric value (like countSlice)
2. Demonstrates different mathematical operations
3. Shows how similar state shapes can serve different purposes */



import { createSlice } from '@reduxjs/toolkit'

// Initial state for number operations

const initialState = {
    value: 0, // Starting value (same shape as countSlice but separate instance)
}



export const numSlice = createSlice({
    name: 'num', // Different name prefix for actions ('num/add' vs 'count/increment')
    initialState,
    reducers: {

        // Basic arithmetic operations

        add: (state) => {
            state.value += 1 // Simple addition (same as increment in countSlice)
        },
        sub: (state) => {
            state.value -= 1 // Simple subtraction (same as decrement)
        },
        mult: (state) => {
            state.value *= 2 // Always doubles the value (fixed multiplier)
        },
        div: (state) => {
            state.value /= 2 // Always halves the value (fixed divisor)
        }

        /* Comparison with countSlice:
        - No payload usage here (all operations use fixed values)
        - Same Immer-powered mutable syntax */

    },
})



// Auto-generated action creators

export const { add, sub, mult, div } = numSlice.actions

/* Action types will be:
- 'num/add'
- 'num/sub'
- 'num/mult'
- 'num/div' */



// The reducer function for this slice
export default numSlice.reducer
