import { Route, Routes } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'
import Account from '../pages/Account.jsx'
import Dashboard from '../pages/Dashboard.jsx'
import NewPatient from '../pages/NewPatient.jsx'
import NotFound from '../pages/NotFound.jsx'
import PatientRecord from '../pages/PatientRecord.jsx'
import Patients from '../pages/Patients.jsx'
import Privacy from '../pages/Privacy.jsx'
import SchedulePatient from '../pages/SchedulePatient.jsx'
import Themes from '../pages/Themes.jsx'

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
