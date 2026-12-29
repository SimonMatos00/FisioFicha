import zeonLogo from '../../../assets/zeon-logo.png'
import { COMPANY_NAME, COMPANY_URL } from '../../../config.js'

export default function DevCredit() {
  return (
    <p className="dev-credit">
      Desenvolvido pela
      <a href={COMPANY_URL} target="_blank" rel="noopener noreferrer">
        <img src={zeonLogo} alt={COMPANY_NAME} width="80" height="12" />
      </a>
    </p>
  )
}
