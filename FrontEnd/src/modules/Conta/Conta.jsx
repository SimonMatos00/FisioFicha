import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PaymentForm from '../Assinaturas/Pagamento.jsx'
import PlanCards from '../Assinaturas/Planos.jsx'
import ProfilePhotoDialog from './components/ProfilePhotoDialog.jsx'
import Icon from '../../shared/components/ui/Icon.jsx'
import UserAvatar from '../../shared/components/ui/UserAvatar.jsx'
import { useAuth } from '../Auth/context/AuthContext.jsx'
import { usePatients } from '../Pacientes/context/PatientsContext.jsx'
import { useToast } from '../../shared/context/ToastContext.jsx'
import { formatPrice, getPlan, storageUsedGB } from '../Assinaturas/data/plans.js'
import { maskPhone } from '../../shared/utils/format.js'

function Usage({ label, value, max, unit }) {
  const pct = max ? Math.min(100, (value / max) * 100) : 5
  return (
    <div className="usage">
      <div className="usage__row">
        <span>{label}</span>
        <span className="muted">
          {unit === 'GB' ? value.toFixed(1).replace('.', ',') : value} {max ? `de ${max}` : '(ilimitado)'} {unit}
        </span>
      </div>
      <div className={`progress ${pct > 85 ? 'progress--warn' : ''}`}>
        <div className="progress__bar" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function Account() {
  const { user, updateUser, logout } = useAuth()
  const { patients } = usePatients()
  const toast = useToast()
  const navigate = useNavigate()
  const [profile, setProfile] = useState({ nome: user.nome, email: user.email, crefito: user.crefito, telefone: user.telefone })
  const [changingPlan, setChangingPlan] = useState(false)
  const [newPlan, setNewPlan] = useState(user.plano)
  const [changingPay, setChangingPay] = useState(false)
  const [method, setMethod] = useState(user.pagamento?.tipo ?? 'cartao')
  const [card, setCard] = useState({ numero: '', nome: '', validade: '', cvv: '' })
  const [photoOpen, setPhotoOpen] = useState(false)

  const plan = getPlan(user.plano)
  const set = (key, mask) => (e) => setProfile((p) => ({ ...p, [key]: mask ? mask(e.target.value) : e.target.value }))

  const saveProfile = (e) => {
    e.preventDefault()
    updateUser(profile)
    toast('Perfil atualizado')
  }

  const savePlan = () => {
    updateUser({ plano: newPlan })
    setChangingPlan(false)
    toast(`Plano alterado para ${getPlan(newPlan).name}`)
  }

  const savePayment = () => {
    updateUser({ pagamento: { tipo: method, final: method === 'cartao' ? card.numero.replace(/\D/g, '').slice(-4) || '0000' : null } })
    setChangingPay(false)
    toast('Forma de pagamento atualizada')
  }

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Minha conta</h1>
          <p>Perfil e assinatura</p>
        </div>
        <button
          type="button"
          className="btn btn--danger"
          onClick={() => {
            logout()
            navigate('/login', { replace: true })
          }}
        >
          <Icon name="logout" size={18} /> Sair
        </button>
      </div>

      <div className="account-grid">
        <form className="card" onSubmit={saveProfile}>
          <div className="profile-head">
            <button type="button" className="avatar avatar--lg avatar-edit" onClick={() => setPhotoOpen(true)} aria-label="Ver foto de perfil" title="Ver foto de perfil">
              <UserAvatar user={user} />
              <span className="avatar-edit__badge">
                <Icon name="camera" size={13} />
              </span>
            </button>
            <div>
              <h2>{user.nome}</h2>
              <p className="muted">CREFITO {user.crefito}</p>
            </div>
          </div>
          <div className="form-grid">
            <div className="field">
              <label className="field__label" htmlFor="acc-nome">
                Nome profissional
              </label>
              <input id="acc-nome" className="input" value={profile.nome} onChange={set('nome')} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="acc-email">
                E-mail
              </label>
              <input id="acc-email" type="email" className="input" value={profile.email} onChange={set('email')} />
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="acc-crefito">
                CREFITO
              </label>
              <input id="acc-crefito" className="input" value={profile.crefito} onChange={set('crefito')} />
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="acc-tel">
                Celular
              </label>
              <input id="acc-tel" type="tel" className="input" value={profile.telefone} onChange={set('telefone', maskPhone)} />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn--primary">
              <Icon name="save" size={18} /> Salvar perfil
            </button>
          </div>
        </form>

        <div className="stack">
          <section className="card">
            <div className="card__head">
              <div>
                <span className="eyebrow">Assinatura</span>
                <h2>
                  Plano {plan.name} · {formatPrice(plan.price)}
                  <small className="muted">/mês</small>
                </h2>
              </div>
              <span className="badge badge--success">Ativa</span>
            </div>
            <div className="stack stack--sm">
              <Usage label="Pacientes" value={patients.length} max={plan.patients} unit="" />
              <Usage label="Vídeos e imagens" value={storageUsedGB(patients)} max={plan.storageGB} unit="GB" />
            </div>
            {!changingPlan ? (
              <div className="form-actions">
                <button type="button" className="btn btn--secondary" onClick={() => setChangingPlan(true)}>
                  Alterar plano
                </button>
              </div>
            ) : (
              <div className="stack" style={{ marginTop: 16 }}>
                <PlanCards value={newPlan} onChange={setNewPlan} />
                <div className="form-actions">
                  <button type="button" className="btn btn--ghost" onClick={() => setChangingPlan(false)}>
                    Cancelar
                  </button>
                  <button type="button" className="btn btn--primary" disabled={newPlan === user.plano} onClick={savePlan}>
                    Confirmar troca
                  </button>
                </div>
              </div>
            )}
          </section>

          <section className="card">
            <div className="card__head">
              <h2>Forma de pagamento</h2>
            </div>
            {!changingPay ? (
              <div className="pay-current">
                <span className="stat__icon">
                  <Icon name={user.pagamento?.tipo === 'pix' ? 'qr' : 'card'} size={18} />
                </span>
                <span className="list-item__body">
                  <strong>{user.pagamento?.tipo === 'pix' ? 'Pix mensal' : `Cartão final ${user.pagamento?.final ?? '••••'}`}</strong>
                  <span className="list-item__meta">Próxima cobrança no dia 10</span>
                </span>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setChangingPay(true)}>
                  Alterar
                </button>
              </div>
            ) : (
              <div className="stack">
                <PaymentForm method={method} onMethod={setMethod} card={card} onCard={setCard} />
                <div className="form-actions">
                  <button type="button" className="btn btn--ghost" onClick={() => setChangingPay(false)}>
                    Cancelar
                  </button>
                  <button type="button" className="btn btn--primary" onClick={savePayment}>
                    Salvar
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {photoOpen && <ProfilePhotoDialog onClose={() => setPhotoOpen(false)} />}
    </>
  )
}
