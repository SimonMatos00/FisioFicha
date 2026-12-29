import { useMemo, useRef, useState } from 'react'
import { sectionProgress } from '../models/index.js'
import Icon from '../../../shared/components/ui/Icon.jsx'
import FormField from '../../../shared/components/form/FormField.jsx'

export default function AnamneseForm({ type, values, onFieldChange, onSave }) {
  const [step, setStep] = useState(0)
  const topRef = useRef(null)
  const { sections } = type
  const section = sections[step]

  const stats = useMemo(() => sections.map((s) => sectionProgress(s, values)), [sections, values])
  const total = stats.reduce((a, s) => a + s.total, 0)
  const filled = stats.reduce((a, s) => a + s.filled, 0)
  const pct = total ? Math.round((filled / total) * 100) : 0

  const go = (i) => {
    setStep(i)
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    const chip = document.getElementById(`step-${i}`)
    chip?.parentElement.scrollTo({ left: chip.offsetLeft - chip.parentElement.clientWidth / 2 + chip.clientWidth / 2, behavior: 'smooth' })
  }

  const isLast = step === sections.length - 1

  return (
    <div className="aform" ref={topRef}>
      <div className="card aform__progress">
        <div className="aform__progress-top">
          <div>
            <span className="eyebrow">Preenchimento</span>
            <strong>
              Etapa {step + 1} de {sections.length}
            </strong>
          </div>
          <span className="aform__pct">{pct}%</span>
        </div>
        <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso da anamnese">
          <div className="progress__bar" style={{ width: `${pct}%` }} />
        </div>
        <nav className="stepper" aria-label="Etapas da anamnese">
          {sections.map((s, i) => {
            const st = stats[i]
            const state = st.total && st.filled === st.total ? 'is-done' : st.filled ? 'is-started' : ''
            return (
              <button
                id={`step-${i}`}
                key={s.id}
                type="button"
                className={`stepper__item ${state} ${i === step ? 'is-current' : ''}`}
                onClick={() => go(i)}
                aria-current={i === step ? 'step' : undefined}
              >
                <span className="stepper__dot">{state === 'is-done' ? <Icon name="check" size={13} stroke={3} /> : i + 1}</span>
                <span className="stepper__label">{s.title}</span>
              </button>
            )
          })}
        </nav>
      </div>

      <section className="card aform__section" aria-labelledby="aform-title">
        <header className="aform__section-head">
          <span className="eyebrow">
            {section.part ? `${section.part} · ` : ''}
            {stats[step].filled} de {stats[step].total} campos
          </span>
          <h3 id="aform-title">{section.title}</h3>
          {section.description && <p className="muted">{section.description}</p>}
        </header>
        <div className="form-grid">
          {section.fields.map((f, i) => (
            <FormField key={f.id ? `${f.type}-${f.id}` : `${section.id}-${i}`} field={f} values={values} onChange={onFieldChange} />
          ))}
        </div>
      </section>

      <div className="actionbar">
        <button type="button" className="btn btn--ghost" disabled={step === 0} onClick={() => go(step - 1)}>
          <Icon name="chevronLeft" size={18} />
          <span className="hide-xs">Anterior</span>
        </button>
        <button type="button" className="btn btn--secondary" onClick={onSave}>
          <Icon name="save" size={18} /> Salvar
        </button>
        {isLast ? (
          <button type="button" className="btn btn--primary" onClick={onSave}>
            <Icon name="check" size={18} /> Concluir
          </button>
        ) : (
          <button type="button" className="btn btn--primary" onClick={() => go(step + 1)}>
            Próxima <Icon name="chevronRight" size={18} />
          </button>
        )}
      </div>
    </div>
  )
}
