import { Link } from 'react-router-dom'
import { APP_NAME } from '../../../config.js'

export function BrandMark({ size = 36 }) {
  return (
    <span className="brand__mark" style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" width={size * 0.62} height={size * 0.62} aria-hidden="true">
        <circle cx="12" cy="5" r="2.4" fill="currentColor" />
        <path
          d="M6.5 10.5c3 1.7 8 1.7 11 0M12 12.2v4.3M12 16.5l-3.6 4.5M12 16.5l3.6 4.5"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  )
}

export default function Brand({ to = '/', onClick }) {
  return (
    <Link to={to} className="brand" onClick={onClick}>
      <BrandMark />
      <span>{APP_NAME}</span>
    </Link>
  )
}
