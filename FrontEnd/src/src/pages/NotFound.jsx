import { Link } from 'react-router-dom'
import Icon from '../components/ui/Icon.jsx'

export default function NotFound() {
  return (
    <div className="card empty">
      <span className="empty__icon">
        <Icon name="search" />
      </span>
      <h1>Página não encontrada</h1>
      <p>O endereço acessado não existe.</p>
      <Link to="/" className="btn btn--secondary btn--sm" style={{ marginTop: 12 }}>
        Voltar ao início
      </Link>
    </div>
  )
}
