import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { seedPatients } from '../data/mock.js'
import { loadStorage, saveStorage, uid } from '../../../shared/utils/format.js'

const KEY = 'fisio.patients.v1'
const PatientsContext = createContext(null)

// URLs blob: só valem na aba atual; não faz sentido salvá-las.
const forStorage = (patients) =>
  patients.map((p) => ({
    ...p,
    midias: (p.midias ?? []).map((m) => (m.url?.startsWith('blob:') ? { ...m, url: null } : m)),
  }))

const touch = (p, patch) => ({ ...p, ...patch, updatedAt: new Date().toISOString() })

// Dados salvos antes da lista de agendamentos guardavam uma única proximaSessao.
const migrate = ({ proximaSessao, ...p }) => ({
  ...p,
  agendamentos: p.agendamentos ?? (proximaSessao ? [{ id: uid(), dataHora: proximaSessao }] : []),
})

export function PatientsProvider({ children }) {
  const [patients, setPatients] = useState(() => (loadStorage(KEY, null) ?? seedPatients()).map(migrate))

  useEffect(() => {
    const t = setTimeout(() => saveStorage(KEY, forStorage(patients)), 300)
    return () => clearTimeout(t)
  }, [patients])

  const value = useMemo(() => {
    const mapOne = (id, fn) => setPatients((ps) => ps.map((p) => (p.id === id ? fn(p) : p)))
    return {
      patients,
      getPatient: (id) => patients.find((p) => p.id === id),
      addPatient: (data) => {
        const now = new Date().toISOString()
        const patient = {
          anamneses: {},
          evolucoes: [],
          sessoes: [],
          midias: [],
          comentarios: [],
          agendamentos: [],
          ...data,
          id: uid(),
          createdAt: now,
          updatedAt: now,
        }
        setPatients((ps) => [patient, ...ps])
        return patient.id
      },
      updatePatient: (id, patch) => mapOne(id, (p) => touch(p, typeof patch === 'function' ? patch(p) : patch)),
      addItem: (id, list, item) => mapOne(id, (p) => touch(p, { [list]: [{ id: uid(), ...item }, ...(p[list] ?? [])] })),
      removeItem: (id, list, itemId) => mapOne(id, (p) => touch(p, { [list]: (p[list] ?? []).filter((i) => i.id !== itemId) })),
      removePatient: (id) => setPatients((ps) => ps.filter((p) => p.id !== id)),
    }
  }, [patients])

  return <PatientsContext.Provider value={value}>{children}</PatientsContext.Provider>
}

export const usePatients = () => useContext(PatientsContext)
