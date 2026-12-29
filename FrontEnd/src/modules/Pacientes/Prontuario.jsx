import { Link, useParams, useSearchParams } from 'react-router-dom'
import PrintReport from './components/PrintReport.jsx'
import Icon from '../../shared/components/ui/Icon.jsx'
import TypeBadge from '../../shared/components/ui/TypeBadge.jsx'
import { usePatients } from './context/PatientsContext.jsx'
import { formatDate, initials } from '../../shared/utils/format.js'
import AnamneseTab from './components/AnamneseTab.jsx'
import ComentariosTab from './components/ComentariosTab.jsx'
import EvolucaoTab from './components/EvolucaoTab.jsx'
import ExcluirTab from './components/ExcluirTab.jsx'
import MidiaTab from './components/MidiaTab.jsx'
import SessoesTab from './components/SessoesTab.jsx'

const TABS = [
  { id: 'anamnese', label: 'Anamnese', icon: 'clipboard', Component: AnamneseTab },
  { id: 'evolucao', label: 'Ficha de evolução', icon: 'trendingUp', Component: EvolucaoTab, list: 'evolucoes' },
  { id: 'sessoes', label: 'Sessões', icon: 'calendar', Component: SessoesTab, list: 'sessoes' },
  { id: 'midia', label: 'Vídeos e imagens', icon: 'video', Component: MidiaTab, list: 'midias' },
  { id: 'comentarios', label: 'Comentários', icon: 'message', Component: ComentariosTab, list: 'comentarios' },
  { id: 'excluir', label: 'Excluir paciente', icon: 'trash', Component: ExcluirTab },
]

export default function PatientRecord() {
  const { id } = useParams()
  const { getPatient } = usePatients()
  const [params, setParams] = useSearchParams()
  const patient = getPatient(id)

  if (!patient) {
    return (
      <div className="card empty">
        <span className="empty__icon">
          <Icon name="user" />
        </span>
        <p>Paciente não encontrado.</p>
        <Link to="/pacientes" className="btn btn--secondary btn--sm" style={{ marginTop: 12 }}>
          Voltar para pacientes
        </Link>
      </div>
    )
  }

  const tab = TABS.find((t) => t.id === params.get('aba')) ?? TABS[0]
  const facts = [
    ['Telefone', patient.telefone],
    ['CPF', patient.cpf],
  ].filter(([, v]) => v)

  return (
    <>
      <div className="screen-only">
        <Link to="/pacientes" className="back-link">
          <Icon name="chevronLeft" size={16} /> Pacientes
        </Link>

        <section className="card phead">
          <div className="phead__top">
            <span className="avatar avatar--lg">{initials(patient.nome)}</span>
            <div className="phead__id">
              <h1 className="phead__name">{patient.nome}</h1>
              <div className="list-item__meta">
                <TypeBadge typeId={patient.anamneseTipo} long />
                <span>Cadastrado em {formatDate(patient.createdAt)}</span>
              </div>
            </div>
          </div>
          <div className="phead__actions">
            {patient.telefone && (
              <a className="btn btn--ghost" href={`tel:${patient.telefone.replace(/\D/g, '')}`}>
                <Icon name="phone" size={18} /> Ligar
              </a>
            )}
            <button type="button" className="btn btn--primary" onClick={() => window.print()}>
              <Icon name="download" size={18} /> Exportar tudo em PDF
            </button>
          </div>
          {facts.length > 0 && (
            <dl className="phead__facts">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {patient.observacoes && <p className="phead__obs">{patient.observacoes}</p>}
        </section>

        <div className="tabs" role="tablist" aria-label="Seções da ficha">
          {TABS.map((t) => {
            const count = t.list ? (patient[t.list] ?? []).length : null
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={t.id === tab.id}
                className={`tab ${t.id === tab.id ? 'is-on' : ''}`}
                onClick={() => setParams({ aba: t.id }, { replace: true })}
              >
                <Icon name={t.icon} size={18} />
                {t.label}
                {count ? <span className="tab__count">{count}</span> : null}
              </button>
            )
          })}
        </div>

        <div role="tabpanel">
          <tab.Component key={`${patient.id}-${tab.id}`} patient={patient} />
        </div>
      </div>

      <PrintReport patient={patient} />
    </>
  )
}
