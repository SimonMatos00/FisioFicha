import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './modules/Auth/context/AuthContext.jsx'
import { PatientsProvider } from './modules/Pacientes/context/PatientsContext.jsx'
import { ToastProvider } from './shared/context/ToastContext.jsx'
import './shared/styles/base.css'
import './shared/styles/layout.css'
import './modules/Auth/Auth.css'
import './shared/styles/form.css'
import './modules/Anamnese/Anamnese.css'
import './shared/styles/pages.css'
import './modules/Dashboard/Dashboard.css'
import './modules/Pacientes/Pacientes.css'
import './modules/Anamnese/Seletor.css'
import './modules/Pacientes/Prontuario.css'
import './modules/Assinaturas/Assinaturas.css'
import './modules/Conta/Conta.css'
import './modules/Pacientes/Impressao.css'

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
