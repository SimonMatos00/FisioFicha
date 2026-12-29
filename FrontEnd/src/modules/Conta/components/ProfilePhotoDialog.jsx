import { useEffect, useRef } from 'react'
import { useAuth } from '../../Auth/context/AuthContext.jsx'
import { useToast } from '../../../shared/context/ToastContext.jsx'
import { fileToAvatar } from '../../../shared/utils/image.js'
import Icon from '../../../shared/components/ui/Icon.jsx'
import UserAvatar from '../../../shared/components/ui/UserAvatar.jsx'

export default function ProfilePhotoDialog({ onClose }) {
  const { user, updateUser } = useAuth()
  const toast = useToast()
  const input = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const pick = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = '' // permite escolher o mesmo arquivo de novo
    if (!file) return
    try {
      updateUser({ foto: await fileToAvatar(file) })
      toast('Foto de perfil atualizada')
    } catch {
      toast('Não foi possível usar esta imagem')
    }
  }

  const remove = () => {
    if (!window.confirm('Remover a foto de perfil?')) return
    updateUser({ foto: null })
    toast('Foto de perfil removida')
  }

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Foto de perfil" onClick={onClose}>
      <div className="photo-view" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="icon-btn icon-btn--light photo-view__close" onClick={onClose} aria-label="Fechar">
          <Icon name="x" />
        </button>
        <span className="avatar photo-view__avatar">
          <UserAvatar user={user} />
        </span>
        <div className="photo-view__actions">
          <button type="button" className="btn btn--primary" onClick={() => input.current?.click()} autoFocus>
            <Icon name="image" size={18} /> Escolher imagem
          </button>
          {user.foto && (
            <button type="button" className="btn btn--danger" onClick={remove}>
              <Icon name="trash" size={18} /> Remover imagem
            </button>
          )}
        </div>
        <input ref={input} type="file" accept="image/*" onChange={pick} hidden />
      </div>
    </div>
  )
}
