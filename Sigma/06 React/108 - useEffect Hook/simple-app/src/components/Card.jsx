// --------------------------
// THEORY: Card Component - useEffect Implementations
// --------------------------
// The `Card` component uses several implementations of the `useEffect` hook to handle 
// different scenarios and side effects. Let's explore each of them in detail.



import React from 'react'
import { useEffect } from 'react'
import './Card.css'

const Card = ({ mssg }) => {

    // --------------------------
    // THEORY: useEffect without Dependencies (Runs After Every Render)
    // --------------------------
    // If you don't pass a second argument to `useEffect`, it will run after every render. 
    // This is useful for actions that should happen every time the component renders, 
    // regardless of state or props.

    useEffect(() => {
        // Alert that this effect will run every time the component renders
        alert('CARD : This will render everytime !!')
    }) // No dependencies, so it runs after every render.



    // --------------------------
    // THEORY: useEffect with Empty Dependency Array (Runs Once on Mount)
    // --------------------------
    // Passing an empty dependency array `[]` makes the effect run only once 
    // when the component mounts (i.e., the first time it renders). This is useful 
    // for initializing values or triggering actions that should only happen once.

    useEffect(() => {
        // Alert that this effect will run only once when the component mounts
        alert('CARD : This will render once only !!')
    }, []) // Empty array, effect runs only once, when the component is mounted.



    // --------------------------
    // THEORY: useEffect with Specific Dependencies (Runs When `mssg` Changes)
    // --------------------------
    // By passing a specific dependency (like `mssg`), the effect will only run 
    // when that particular state or prop changes. This is useful when you want to 
    // trigger an effect only when specific data changes.

    useEffect(() => {
        // Alert that this effect will run only when `mssg` changes
        alert('CARD : Mssg was changed !!')
    }, [mssg]) // This effect depends on `mssg`. It runs when `mssg` changes.



    // --------------------------
    // THEORY: Cleanup in useEffect (Runs when Component Unmounts)
    // --------------------------
    // When you return a function inside `useEffect`, it acts as a "cleanup" function.
    // The cleanup function runs when the component unmounts or when the effect dependencies change.
    // This is useful for cleaning up subscriptions, timers, or other side effects that need to be cleared.

    useEffect(() => {
        return () => {
            // Cleanup function runs when the component unmounts
            alert('This is cleanup function for CARD !!')
        }
    }, []) // Empty array ensures the cleanup runs only when the component unmounts.

    return (
        <div className='card'>
            <h1>Hello</h1>
            <p>This is a card.</p>
            <p>Message is : {mssg}</p>
        </div>
    )
}

export default Card
