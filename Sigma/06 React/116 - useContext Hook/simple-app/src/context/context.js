// Theory: The `createContext` hook in React is used to create a Context object.
// A Context object allows us to share data across multiple components without needing to pass props manually.
// This is helpful when you want to make certain data available globally or in deeply nested components.
// `createContext` returns a Context object which has a Provider and a Consumer component.
// `createContext()` creates a default context value which will be used if no value is provided by the Provider.





import { createContext } from "react";

// Creating a Context object called numContext using createContext.
// This context can now be used to pass data (such as a number or state) through the component tree.
// The default value is undefined, but this can be customized when using the context provider later.

export const numContext = createContext()
