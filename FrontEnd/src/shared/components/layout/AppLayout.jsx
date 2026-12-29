import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../modules/Auth/context/AuthContext.jsx'
import { usePatients } from '../../../modules/Pacientes/context/PatientsContext.jsx'
import { getPlan } from '../../../modules/Assinaturas/data/plans.js'
import Brand from '../ui/Brand.jsx'
import DevCredit from '../ui/DevCredit.jsx'
import Icon from '../ui/Icon.jsx'
import LgpdSeal from '../ui/LgpdSeal.jsx'
import UserAvatar from '../ui/UserAvatar.jsx'

const NAV = [
  { to: '/', label: 'Início', icon: 'home', end: true },
  { to: '/pacientes', label: 'Pacientes', icon: 'users' },
]

// Para incluir novas opções em Configurações, basta acrescentá-las aqui.
const SETTINGS = [
  { to: '/conta', label: 'Minha conta', icon: 'user' },
  { to: '/privacidade', label: 'Privacidade e segurança', icon: 'shield' },
  { to: '/temas', label: 'Temas', icon: 'moon' },
]

function SettingsNav({ onNavigate }) {
  const { pathname } = useLocation()
  const isCurrent = SETTINGS.some((item) => pathname === item.to)
  const [open, setOpen] = useState(isCurrent)

  return (
    <div className="nav__group">
      <button
        type="button"
        className={`nav__link ${isCurrent && !open ? 'active' : ''}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="settings" />
        Configurações
        <Icon name="chevronDown" size={18} className={`nav__chevron ${open ? 'nav__chevron--open' : ''}`} />
      </button>
      <div className={`nav__sub ${open ? 'nav__sub--open' : ''}`}>
        <div className="nav__sub-inner">
          {SETTINGS.map((item) => (
            <NavLink key={item.to} to={item.to} className="nav__link" onClick={onNavigate}>
              <Icon name={item.icon} />
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  )
}

function NavLinks({ onNavigate, onLogout }) {
  return (
    <>
      <nav className="nav" aria-label="Principal">
        {NAV.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className="nav__link" onClick={onNavigate}>
            <Icon name={item.icon} />
            {item.label}
          </NavLink>
        ))}
        <SettingsNav onNavigate={onNavigate} />
      </nav>
      <div className="nav__spacer" />
      <PlanMini />
      <button type="button" className="nav__link nav__link--danger" onClick={onLogout}>
        <Icon name="logout" />
        Sair
      </button>
      <DevCredit />
    </>
  )
}

function PlanMini() {
  const { user } = useAuth()
  const { patients } = usePatients()
  const plan = getPlan(user.plano)
  const pct = plan.patients ? Math.min(100, (patients.length / plan.patients) * 100) : 8
  return (
    <div className="plan-mini">
      <div className="plan-mini__row">
        <strong>Plano {plan.name}</strong>
        <span className="muted">
          {patients.length}
          {plan.patients ? `/${plan.patients}` : ''} pacientes
        </span>
      </div>
      <div className="progress progress--sm">
        <div className="progress__bar" style={{ width: `${pct}%` }} />
      </div>
      <LgpdSeal compact />
    </div>
  )
}

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    setOpen(false)
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <Brand />
        <NavLinks onLogout={handleLogout} />
      </aside>

      <header className="topbar">
        <button type="button" className="icon-btn" onClick={() => setOpen(true)} aria-label="Abrir menu" aria-expanded={open}>
          <Icon name="menu" size={24} />
        </button>
        <Brand />
        <NavLink to="/conta" className="avatar avatar--sm" aria-label="Minha conta">
          <UserAvatar user={user} />
        </NavLink>
      </header>

      {open && (
        <>
          <div className="drawer-backdrop" onClick={() => setOpen(false)} />
          <div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
            <div className="drawer__head">
              <Brand onClick={() => setOpen(false)} />
              <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Fechar menu">
                <Icon name="x" size={22} />
              </button>
            </div>
            <div className="drawer__user">
              <span className="avatar">
                <UserAvatar user={user} />
              </span>
              <span>
                <strong>{user.nome}</strong>
                <small className="muted">CREFITO {user.crefito}</small>
              </span>
            </div>
            <NavLinks onNavigate={() => setOpen(false)} onLogout={handleLogout} />
          </div>
        </>
      )}

      <div className="app__content">
        <main className="main">
          <Outlet />
        </main>
      </div>

      <nav className="bottomnav" aria-label="Navegação rápida">
        <NavLink to="/" end>
          <span className="bottomnav__icon">
            <Icon name="home" size={22} />
          </span>
          Início
        </NavLink>
        <NavLink to="/pacientes" end>
          <span className="bottomnav__icon">
            <Icon name="users" size={22} />
          </span>
          Pacientes
        </NavLink>
        <NavLink to="/conta">
          <span className="bottomnav__icon">
            <Icon name="user" size={22} />
          </span>
          Conta
        </NavLink>
      </nav>
    </div>
  )
}
