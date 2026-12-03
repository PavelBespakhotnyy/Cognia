import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'  // <-- add Provider
import { store } from './store'         // <-- import our store
import './index.css'
import App from './App'                 

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>  {/* <-- Wrap App in Provider */}
      <App />
    </Provider>
  </StrictMode>,
)