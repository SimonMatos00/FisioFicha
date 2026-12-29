import { useState } from 'react'
import { Link } from 'react-router-dom'
import PaymentForm from '../../Assinaturas/Pagamento.jsx'
import PlanCards from '../../Assinaturas/Planos.jsx'
import { BrandMark } from '../../../shared/components/ui/Brand.jsx'
import Icon from '../../../shared/components/ui/Icon.jsx'
import LgpdSeal from '../../../shared/components/ui/LgpdSeal.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { formatPrice, getPlan } from '../../Assinaturas/data/plans.js'
import { maskPhone } from '../../../shared/utils/format.js'

const STEPS = ['Seus dados', 'Plano', 'Pagamento']

export default function Signup() {
  const { signup } = useAuth()
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({ nome: '', email: '', crefito: '', telefone: '', senha: '', aceite: false })
  const [plano, setPlano] = useState('profissional')
  const [metodo, setMetodo] = useState('cartao')
  const [card, setCard] = useState({ numero: '', nome: '', validade: '', cvv: '' })

  const set = (key, mask) => (e) => setForm((f) => ({ ...f, [key]: mask ? mask(e.target.value) : e.target.value }))
  const plan = getPlan(plano)

  const validate = () => {
    const errs = {}
    if (step === 0) {
      if (!form.nome.trim()) errs.nome = 'Informe seu nome.'
      if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Informe um e-mail válido.'
      if (!form.crefito.trim()) errs.crefito = 'Informe seu CREFITO.'
      if (form.senha.length < 8) errs.senha = 'A senha precisa ter pelo menos 8 caracteres.'
      if (!form.aceite) errs.aceite = 'É preciso aceitar os termos para continuar.'
    }
    if (step === 2 && metodo === 'cartao') {
      if (card.numero.replace(/\D/g, '').length < 15) errs.numero = true
      if (!card.nome.trim()) errs.nome = true
      if (card.validade.length < 5) errs.validade = true
      if (card.cvv.length < 3) errs.cvv = true
      if (Object.keys(errs).length) errs.card = 'Confira os dados do cartão.'
    }
    setErrors(errs)
    return !Object.keys(errs).length
  }

  const next = (e) => {
    e.preventDefault()
    if (!validate()) return
    if (step < STEPS.length - 1) {
      setStep(step + 1)
      return
    }
    const final = metodo === 'cartao' ? card.numero.replace(/\D/g, '').slice(-4) : null
    signup({
      nome: form.nome.trim(),
      email: form.email.trim(),
      crefito: form.crefito.trim(),
      telefone: form.telefone,
      plano,
      pagamento: { tipo: metodo, final },
    })
  }

  const fieldError = (key) => errors[key] && typeof errors[key] === 'string' && <p className="field-error">{errors[key]}</p>

  return (
    <div className={`auth__card ${step === 1 ? 'auth__card--wide' : ''}`}>
      <div className="auth__logo auth__logo--row">
        <BrandMark size={40} />
        <div>
          <h1>Criar conta</h1>
          <p className="muted">
            Etapa {step + 1} de {STEPS.length} · {STEPS[step]}
          </p>
        </div>
      </div>

      <div className="steps-dots" aria-hidden="true">
        {STEPS.map((s, i) => (
          <span key={s} className={i <= step ? 'is-on' : ''} />
        ))}
      </div>

      <form className="card auth__form" onSubmit={next} noValidate>
        {step === 0 && (
          <div className="form-grid">
            <div className="field">
              <label className="field__label" htmlFor="nome">
                Nome completo
              </label>
              <input id="nome" className={`input ${errors.nome ? 'has-error' : ''}`} autoComplete="name" value={form.nome} onChange={set('nome')} />
              {fieldError('nome')}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="email">
                E-mail
              </label>
              <input id="email" type="email" className={`input ${errors.email ? 'has-error' : ''}`} autoComplete="email" value={form.email} onChange={set('email')} />
              {fieldError('email')}
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="crefito">
                CREFITO
              </label>
              <input id="crefito" className={`input ${errors.crefito ? 'has-error' : ''}`} placeholder="000000-F" value={form.crefito} onChange={set('crefito')} />
              {fieldError('crefito')}
            </div>
            <div className="field field--half">
              <label className="field__label" htmlFor="telefone">
                Celular
              </label>
              <input id="telefone" type="tel" className="input" autoComplete="tel" placeholder="(00) 00000-0000" value={form.telefone} onChange={set('telefone', maskPhone)} />
            </div>
            <div className="field">
              <label className="field__label" htmlFor="senha">
                Senha
              </label>
              <input id="senha" type="password" className={`input ${errors.senha ? 'has-error' : ''}`} autoComplete="new-password" value={form.senha} onChange={set('senha')} />
              {fieldError('senha') || <p className="field__hint">Mínimo de 8 caracteres.</p>}
            </div>
            <div className="field">
              <label className={`check-line ${errors.aceite ? 'has-error' : ''}`}>
                <input type="checkbox" checked={form.aceite} onChange={(e) => setForm((f) => ({ ...f, aceite: e.target.checked }))} />
                <span>
                  Li e aceito os <a href="#termos">Termos de uso</a> e a <a href="#privacidade">Política de privacidade (LGPD)</a>.
                </span>
              </label>
              {fieldError('aceite')}
            </div>
          </div>
        )}

        {step === 1 && (
          <>
            <p className="muted">Escolha pelo número de pacientes e espaço para vídeos. Você pode trocar de plano quando quiser.</p>
            <PlanCards value={plano} onChange={setPlano} />
          </>
        )}

        {step === 2 && (
          <>
            <div className="order-summary">
              <span>
                Plano <strong>{plan.name}</strong>
              </span>
              <strong>{formatPrice(plan.price)}/mês</strong>
            </div>
            <PaymentForm method={metodo} onMethod={setMetodo} card={card} onCard={setCard} errors={errors} />
            {errors.card && (
              <p className="form-error" role="alert">
                {errors.card}
              </p>
            )}
          </>
        )}

        <div className="auth__actions">
          {step > 0 && (
            <button type="button" className="btn btn--ghost" onClick={() => setStep(step - 1)}>
              <Icon name="chevronLeft" size={18} /> Voltar
            </button>
          )}
          <button type="submit" className="btn btn--primary btn--lg">
            {step < STEPS.length - 1 ? 'Continuar' : metodo === 'pix' ? 'Já paguei, ativar conta' : 'Assinar e começar'}
            <Icon name="arrowRight" size={18} />
          </button>
        </div>

        <p className="auth__switch">
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </form>

      <div className="auth__seal">
        <LgpdSeal />
      </div>
    </div>
  )
}
