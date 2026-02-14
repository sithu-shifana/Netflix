import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'  
import { AuthProvider } from './context/AuthProvider.jsx'
import { WatchlistProvider } from './context/WatchlistProvider.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <StrictMode>
    <AuthProvider>
      <WatchlistProvider>
       <App />
       </WatchlistProvider>
    </AuthProvider>
  </StrictMode>
  </BrowserRouter>
)
