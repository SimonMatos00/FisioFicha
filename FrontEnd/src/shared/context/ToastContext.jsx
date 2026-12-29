import { createContext, useCallback, useContext, useState } from 'react'
import Icon from '../components/ui/Icon.jsx'
import { uid } from '../utils/format.js'

const ToastContext = createContext(() => {})

export function ToastProvider({ children }) {
  const [items, setItems] = useState([])

  const show = useCallback((message) => {
    const id = uid()
    setItems((list) => [...list, { id, message }])
    setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), 2600)
  }, [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="toast-region" aria-live="polite">
        {items.map((t) => (
          <div className="toast" key={t.id}>
            <Icon name="check" size={18} />
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
