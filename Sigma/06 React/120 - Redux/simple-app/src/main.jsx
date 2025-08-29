/* Theory - REDUX PROVIDER & SETUP
The <Provider> component is how Redux connects to your React app.
- It wraps your entire application (usually at the root level).
- It makes the Redux store available to any nested component.
- Without this, components can't access the Redux store. */



import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { store } from './redux/store.js' // Importing the configured Redux store
import { Provider } from 'react-redux' // The bridge between Redux and React



/* Theory - REACT RENDERING WITH REDUX
This is where your app mounts to the DOM with Redux support:
1. createRoot() enables Concurrent Mode in React
2. <StrictMode> highlights potential problems
3. <Provider> injects the Redux store */

createRoot(document.getElementById('root')).render(
  <StrictMode>

    {/* The store prop connects your Redux store to React */}
    <Provider store={store}>
      <App />
    </Provider>

  </StrictMode>
)
