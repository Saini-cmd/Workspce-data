/*
  Theory: `useMemo` Hook

  The `useMemo` hook optimizes performance by memoizing expensive calculations, ensuring they are only recomputed when necessary. This is particularly useful for large datasets or complex computations.

  **Benefits:**
  1. Prevents unnecessary recalculations on re-renders, improving performance.
  2. Recomputes only when specified dependencies change, reducing redundant operations.
  3. Helps handle large data efficiently by avoiding recalculating unchanged values.

  In this code, `useMemo` is used to find the "magical" number in a large array. It only recalculates when the `numbers` array changes, avoiding unnecessary computations during re-renders.
*/





import { useState, useMemo } from 'react'
import './App.css'

// Theory:
// Here, we're creating an array of 1,000,000 numbers, each containing an index and a flag (`isMagical`).
// The object at index 900,000 is marked as magical (`isMagical: true`).
// This setup is useful to simulate a large list of data that will be used in the application.

const nums = new Array(1_000_000).fill(0).map((_, i) => {
  return {
    index: i,
    isMagical: i === 900_000 // Only the number at index 900,000 is considered "magical"
  }
})



function App() {

  const [count, setCount] = useState(0)  // State for the count, initialized to 0
  const [numbers, setNumbers] = useState(nums)  // State for the numbers, initialized to the large `nums` array



  // Theory:
  // The `useMemo` hook is used here to memorize the result of the `numbers.find` operation.
  // This means that React will only recalculate the `magical` value when the `numbers` array changes.
  // This improves performance by preventing unnecessary recalculations of `magical` when the component re-renders
  // due to other state changes (such as the `count` state changing).

  const magical = useMemo(() => numbers.find(item => item.isMagical == true), [numbers])  // Memoizing the magical number search



  return (
    <>
      <div className="main">

        <div className="box">

          {/* Theory: This displays the magical number's index, which is memoized, so it's recalculated only when `numbers` change. */}

          <div>The magical number is : {magical.index}</div>



          {/* Theory:
            The `onClick` event handler increments the `count` state. When `count` reaches 10, it triggers an update to the `numbers` state.
            Updating the `numbers` array causes the `useMemo` hook to re-run, recalculating the `magical` value.
          */}

          <div className="btn" onClick={() => {

            setCount(count + 1)  // Increment count on click

            // Theory:
            // Once the count reaches 10, we replace the `numbers` array with a new one that has 1.2 million items.
            // The magical index is also updated (now it's at index 850,000).

            if (count == 10) {
              setNumbers(new Array(1_200_000).fill(0).map((_, i) => {
                return {
                  index: i,
                  isMagical: i === 850_000  // Update the magical number's index to 850,000 when `numbers` state changes
                }
              }))
            }

          }}
          >Count : {count}</div> {/* Display the current count */}

        </div>

      </div>
    </>
  )
}

export default App
