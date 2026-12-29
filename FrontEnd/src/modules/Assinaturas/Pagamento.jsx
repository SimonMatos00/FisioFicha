import Icon from '../../shared/components/ui/Icon.jsx'

// QR "de mentira" só para visual; a cobrança real virá do gateway de pagamento.
function FakeQr() {
  const size = 25
  const cells = []
  let seed = 7
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  const finder = (x, y) => {
    const inBox = (ox, oy) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7
    return inBox(0, 0) || inBox(size - 7, 0) || inBox(0, size - 7)
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!finder(x, y) && rand() > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)
    }
  }
  const eye = (x, y) => (
    <g key={`eye-${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" />
    </g>
  )
  return (
    <svg viewBox={`-1 -1 ${size + 2} ${size + 2}`} className="pix__qr" role="img" aria-label="QR Code Pix">
      <rect x="-1" y="-1" width={size + 2} height={size + 2} fill="#fff" />
      <g fill="#12303a">
        {cells}
        {eye(0, 0)}
        {eye(size - 7, 0)}
        {eye(0, size - 7)}
      </g>
    </svg>
  )
}

const maskCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')
const maskExpiry = (v) => v.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2')

export default function PaymentForm({ method, onMethod, card, onCard, errors = {} }) {
  const set = (key, mask) => (e) => onCard({ ...card, [key]: mask ? mask(e.target.value) : e.target.value })

  return (
    <div className="stack">
      <div className="segmented" role="tablist" aria-label="Forma de pagamento">
        <button type="button" role="tab" aria-selected={method === 'cartao'} className={method === 'cartao' ? 'is-on' : ''} onClick={() => onMethod('cartao')}>
          <Icon name="card" size={18} /> Cartão
        </button>
        <button type="button" role="tab" aria-selected={method === 'pix'} className={method === 'pix' ? 'is-on' : ''} onClick={() => onMethod('pix')}>
          <Icon name="qr" size={18} /> Pix
        </button>
      </div>

      {method === 'cartao' ? (
        <div className="form-grid">
          <div className="field">
            <label className="field__label" htmlFor="card-number">
              Número do cartão
            </label>
            <input id="card-number" className={`input ${errors.numero ? 'has-error' : ''}`} inputMode="numeric" autoComplete="cc-number" placeholder="0000 0000 0000 0000" value={card.numero} onChange={set('numero', maskCard)} />
          </div>
          <div className="field">
            <label className="field__label" htmlFor="card-name">
              Nome impresso no cartão
            </label>
            <input id="card-name" className={`input ${errors.nome ? 'has-error' : ''}`} autoComplete="cc-name" value={card.nome} onChange={set('nome')} />
          </div>
          <div className="field field--third">
            <label className="field__label" htmlFor="card-exp">
              Validade
            </label>
            <input id="card-exp" className={`input ${errors.validade ? 'has-error' : ''}`} inputMode="numeric" autoComplete="cc-exp" placeholder="MM/AA" value={card.validade} onChange={set('validade', maskExpiry)} />
          </div>
          <div className="field field--third">
            <label className="field__label" htmlFor="card-cvv">
              CVV
            </label>
            <input id="card-cvv" className={`input ${errors.cvv ? 'has-error' : ''}`} inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={card.cvv} onChange={(e) => onCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })} />
          </div>
        </div>
      ) : (
        <div className="pix">
          <FakeQr />
          <p className="muted">Escaneie o QR Code no app do seu banco. A assinatura é ativada assim que o pagamento for confirmado.</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => navigator.clipboard?.writeText('00020126580014br.gov.bcb.pix-exemplo')}>
            Copiar código Pix
          </button>
        </div>
      )}

      <p className="secure-note secure-note--inline">
        <Icon name="lock" size={16} />
        Pagamento processado em ambiente seguro. Não armazenamos os dados do seu cartão.
      </p>
    </div>
  )
}
