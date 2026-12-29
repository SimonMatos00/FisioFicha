import Icon from '../../shared/components/ui/Icon.jsx'
import LgpdSeal from '../../shared/components/ui/LgpdSeal.jsx'
import { useToast } from '../../shared/context/ToastContext.jsx'

export default function Privacy() {
  const toast = useToast()

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Privacidade e segurança</h1>
          <p>Proteção dos seus dados e dos seus pacientes</p>
        </div>
      </div>

      <section className="card privacy-card">
        <LgpdSeal />
        <ul className="security-list">
          <li>
            <Icon name="lock" size={16} /> Dados criptografados em trânsito e em repouso
          </li>
          <li>
            <Icon name="shield" size={16} /> Somente você acessa os dados dos seus pacientes
          </li>
          <li>
            <Icon name="download" size={16} /> Exporte ou exclua os dados a qualquer momento
          </li>
        </ul>
        <div className="form-actions">
          <button type="button" className="btn btn--ghost" onClick={() => toast('Enviamos um link para alterar a senha')}>
            <Icon name="lock" size={18} /> Alterar senha
          </button>
        </div>
      </section>
    </>
  )
}
