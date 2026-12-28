import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { PatientsProvider } from './context/PatientsContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import './styles/base.css'
import './styles/layout.css'
import './styles/form.css'
import './styles/pages.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <PatientsProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </PatientsProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
