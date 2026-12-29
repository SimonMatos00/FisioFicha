import { useState } from 'react'
import { Link } from 'react-router-dom'
import { APP_NAME } from '../../../config.js'
import { useAuth } from '../context/AuthContext.jsx'
import { BrandMark } from '../../../shared/components/ui/Brand.jsx'
import Icon from '../../../shared/components/ui/Icon.jsx'
import LgpdSeal from '../../../shared/components/ui/LgpdSeal.jsx'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!email.trim() || !senha) {
      setError('Informe seu e-mail e sua senha.')
      return
    }
    login(email.trim())
  }

  return (
    <div className="auth__card">
      <div className="auth__logo">
        <BrandMark size={56} />
        <h1>{APP_NAME}</h1>
        <p className="muted">Entre para acessar seus pacientes</p>
      </div>

      <form className="card auth__form" onSubmit={submit} noValidate>
        <div className="secure-note">
          <Icon name="lock" size={16} />
          Conexão segura
        </div>
        <div className="field">
          <label className="field__label" htmlFor="email">
            E-mail
          </label>
          <div className="input-wrap">
            <Icon name="mail" size={18} className="input-icon" />
            <input
              id="email"
              className="input input--icon"
              type="email"
              autoComplete="email"
              placeholder="voce@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="senha">
            Senha
          </label>
          <div className="input-wrap">
            <Icon name="lock" size={18} className="input-icon" />
            <input
              id="senha"
              className="input input--icon"
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Sua senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              style={{ paddingRight: 52 }}
            />
            <button type="button" className="icon-btn input-action" onClick={() => setShow((s) => !s)} aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}>
              <Icon name={show ? 'eyeOff' : 'eye'} size={18} />
            </button>
          </div>
        </div>
        <div className="auth__row">
          <a href="#recuperar" className="link" onClick={(e) => e.preventDefault()}>
            Esqueci minha senha
          </a>
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn--primary btn--lg btn--block">
          Entrar
        </button>
        <p className="auth__switch">
          Ainda não tem conta? <Link to="/cadastro">Criar conta e escolher plano</Link>
        </p>
      </form>

      <div className="auth__seal">
        <LgpdSeal />
      </div>
    </div>
  )
}
