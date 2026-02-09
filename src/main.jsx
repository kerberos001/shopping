import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ShoppingStore from './pages/ShoppingStore.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShoppingStore />
  </StrictMode>,
)
