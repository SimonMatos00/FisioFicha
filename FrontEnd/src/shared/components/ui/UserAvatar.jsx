import { initials } from '../../utils/format.js'

// Conteúdo da bolinha de perfil: a foto do usuário ou, sem foto, as iniciais.
export default function UserAvatar({ user }) {
  if (user.foto) return <img className="avatar__img" src={user.foto} alt="" />
  return initials(user.nome.replace(/^(dra?\.?)\s+/i, ''))
}
