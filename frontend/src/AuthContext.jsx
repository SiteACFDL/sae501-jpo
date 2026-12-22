import { createContext, useContext, useEffect, useState } from 'react'
import { api } from './api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [chargement, setChargement] = useState(true)

  function rafraichir() {
    return api('/auth/me')
      .then(setUser)
      .catch(() => setUser(null))
  }

  useEffect(() => {
    rafraichir().finally(() => setChargement(false))
  }, [])

  async function login(username, password) {
    const u = await api('/auth/login', { method: 'POST', body: { username, password } })
    setUser(u)
    return u
  }

  async function register(donnees) {
    const u = await api('/auth/register', { method: 'POST', body: donnees })
    setUser(u)
    return u
  }

  async function logout() {
    await api('/auth/logout', { method: 'POST' })
    setUser(null)
  }

  const estAdmin = user?.role === 'ADMIN'

  return (
    <AuthContext.Provider value={{ user, chargement, estAdmin, login, register, logout, rafraichir }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
