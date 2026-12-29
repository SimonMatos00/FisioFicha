import { Route, Routes } from 'react-router-dom'
import AppLayout from '../shared/components/layout/AppLayout.jsx'
import Account from '../modules/Conta/Conta.jsx'
import Dashboard from '../modules/Dashboard/Dashboard.jsx'
import NewPatient from '../modules/Pacientes/NovoPaciente.jsx'
import NotFound from '../shared/components/NotFound.jsx'
import PatientRecord from '../modules/Pacientes/Prontuario.jsx'
import Patients from '../modules/Pacientes/Pacientes.jsx'
import Privacy from '../modules/Conta/Privacidade.jsx'
import SchedulePatient from '../modules/Agendamento/Agendamento.jsx'
import Themes from '../modules/Conta/Temas.jsx'

export default function PrivateRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/pacientes" element={<Patients />} />
        <Route path="/pacientes/novo" element={<NewPatient />} />
        <Route path="/pacientes/:id" element={<PatientRecord />} />
        <Route path="/agendar" element={<SchedulePatient />} />
        <Route path="/conta" element={<Account />} />
        <Route path="/privacidade" element={<Privacy />} />
        <Route path="/temas" element={<Themes />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
