import { Outlet } from 'react-router-dom'
import { APP_NAME } from '../../../config.js'
import { BrandMark } from '../../../shared/components/ui/Brand.jsx'
import DevCredit from '../../../shared/components/ui/DevCredit.jsx'
import Icon from '../../../shared/components/ui/Icon.jsx'

const POINTS = [
  { icon: 'clipboard', text: '4 modelos de anamnese digitais, prontos para usar' },
  { icon: 'video', text: 'Vídeos e fotos de acompanhamento direto do celular' },
  { icon: 'download', text: 'Ficha completa do paciente exportada em PDF' },
  { icon: 'shield', text: 'Dados criptografados e em conformidade com a LGPD' },
]

export default function AuthLayout() {
  return (
    <div className="auth">
      <aside className="auth__aside auth__photo">
        <div className="auth__brand">
          <BrandMark size={44} />
          <span>{APP_NAME}</span>
        </div>
        <div>
          <h2 className="auth__headline">O prontuário de fisioterapia que cabe no seu bolso.</h2>
          <ul className="auth__points">
            {POINTS.map((p) => (
              <li key={p.text}>
                <span>
                  <Icon name={p.icon} size={18} />
                </span>
                {p.text}
              </li>
            ))}
          </ul>
        </div>
        <p className="auth__foot">Feito para fisioterapeutas autônomos e clínicas.</p>
      </aside>
      <main className="auth__main">
        <Outlet />
        <DevCredit />
      </main>
    </div>
  )
}
