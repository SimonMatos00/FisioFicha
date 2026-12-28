import Icon from './Icon.jsx'

export default function LgpdSeal({ compact }) {
  return (
    <div className={`lgpd ${compact ? 'lgpd--compact' : ''}`}>
      <Icon name="shield" size={18} />
      <span>
        <strong>Dados protegidos</strong>
        {!compact && <small>Criptografia e conformidade com a LGPD</small>}
      </span>
    </div>
  )
}
