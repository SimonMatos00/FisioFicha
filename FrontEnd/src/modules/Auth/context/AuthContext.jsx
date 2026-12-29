import { createContext, useContext, useCallback, useMemo, useState } from 'react'
import Welcome from '../components/Welcome.jsx'
import { loadStorage, saveStorage } from '../../../shared/utils/format.js'

const PROFILE_KEY = 'fisio.profile.v1'
const SESSION_KEY = 'fisio.session.v1'
const AuthContext = createContext(null)

const DEFAULT_PROFILE = {
  nome: 'Dra. Ana Souza',
  email: 'ana@exemplo.com',
  crefito: '123456-F',
  telefone: '(31) 99999-0000',
  plano: 'profissional',
  pagamento: { tipo: 'cartao', final: '4242' },
}

const loadProfile = () => loadStorage(PROFILE_KEY, DEFAULT_PROFILE)

export function AuthProvider({ children }) {
  const [pending, setPending] = useState(null)
  const [ready, setReady] = useState(false)
  const [user, setUser] = useState(() => (loadStorage(SESSION_KEY, false) ? loadProfile() : null))

  const commit = useCallback((profile) => {
    saveStorage(PROFILE_KEY, profile)
    saveStorage(SESSION_KEY, true)
    setUser(profile)
  }, [])

  const covered = useCallback(() => commit(pending), [commit, pending])
  const finish = useCallback(() => setPending(null), [])
  const value = useMemo(() => {
    function start(profile) {
      setReady(false)
      setPending(profile)
    }
    return {
      user,
      setReady,
      login: (email) => start({ ...loadProfile(), email }),
      signup: (data) => start({ ...DEFAULT_PROFILE, ...data }),
      updateUser: (patch) => commit({ ...user, ...patch }),
      logout: () => {
        saveStorage(SESSION_KEY, null)
        setUser(null)
      },
    }
  }, [user, commit])

  return (
    <AuthContext.Provider value={value}>
      {children}
      {pending && <Welcome onCovered={covered} ready={ready} onFinish={finish} />}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
