import { useState } from 'react'
import AnamneseTypePicker from '../../Anamnese/components/AnamneseTypePicker.jsx'
import AnamneseForm from '../../Anamnese/components/AnamneseForm.jsx'
import TypeBadge from '../../../shared/components/ui/TypeBadge.jsx'
import { getAnamneseType, prefillFrom } from '../../Anamnese/models/index.js'
import { usePatients } from '../context/PatientsContext.jsx'
import { useToast } from '../../../shared/context/ToastContext.jsx'

export default function AnamneseTab({ patient }) {
  const { updatePatient } = usePatients()
  const toast = useToast()
  const type = getAnamneseType(patient.anamneseTipo)
  const [picking, setPicking] = useState(!type)

  const pick = (typeId) => {
    updatePatient(patient.id, (p) => ({
      anamneseTipo: typeId,
      anamneses: { ...p.anamneses, [typeId]: p.anamneses?.[typeId] ?? prefillFrom(p) },
    }))
    setPicking(false)
  }

  if (picking || !type) {
    return (
      <section className="card">
        <div className="card__head">
          <div>
            <h2>Modelo de anamnese</h2>
            <p className="muted">Os dados já preenchidos em cada modelo são mantidos ao trocar.</p>
          </div>
          {type && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPicking(false)}>
              Cancelar
            </button>
          )}
        </div>
        <AnamneseTypePicker value={patient.anamneseTipo} onChange={pick} />
      </section>
    )
  }

  const values = patient.anamneses?.[type.id] ?? {}

  const setField = (fieldId, value) =>
    updatePatient(patient.id, (p) => ({
      anamneses: { ...p.anamneses, [type.id]: { ...(p.anamneses?.[type.id] ?? {}), [fieldId]: value } },
    }))

  return (
    <div className="stack">
      <div className="anamnese-bar">
        <TypeBadge typeId={type.id} long />
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPicking(true)}>
          Trocar modelo
        </button>
      </div>
      <AnamneseForm key={type.id} type={type} values={values} onFieldChange={setField} onSave={() => toast('Anamnese salva')} />
    </div>
  )
}
