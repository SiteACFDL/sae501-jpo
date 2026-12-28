import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export default function Connexion() {
  const { user, login, register } = useAuth()
  const [mode, setMode] = useState('connexion')
  const [form, setForm] = useState({ username: '', password: '', nom: '', prenom: '', email: '' })
  const [erreur, setErreur] = useState('')
  const [envoi, setEnvoi] = useState(false)

  if (user) return <Navigate to={user.role === 'ADMIN' ? '/admin' : '/mon-espace'} replace />

  const changer = e => setForm({ ...form, [e.target.name]: e.target.value })

  async function valider(e) {
    e.preventDefault()
    setErreur('')
    setEnvoi(true)
    try {
      if (mode === 'connexion') await login(form.username, form.password)
      else await register(form)
    } catch (err) {
      setErreur(err.message)
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <div className="conteneur section">
      <div className="encadre formulaire" style={{ margin: '0 auto' }}>
        <div className="onglets">
          <button className={mode === 'connexion' ? 'actif' : ''} onClick={() => { setMode('connexion'); setErreur('') }}>Connexion</button>
          <button className={mode === 'inscription' ? 'actif' : ''} onClick={() => { setMode('inscription'); setErreur('') }}>Créer un compte</button>
        </div>

        {erreur && <div className="erreur">{erreur}</div>}

        <form onSubmit={valider}>
          {mode === 'inscription' && (
            <>
              <div className="ligne-champs">
                <div className="champ">
                  <label>Prénom</label>
                  <input name="prenom" value={form.prenom} onChange={changer} required maxLength={80} />
                </div>
                <div className="champ">
                  <label>Nom</label>
                  <input name="nom" value={form.nom} onChange={changer} required maxLength={80} />
                </div>
              </div>
              <div className="champ">
                <label>Email</label>
                <input type="email" name="email" value={form.email} onChange={changer} required maxLength={150} />
              </div>
            </>
          )}
          <div className="champ">
            <label>Identifiant</label>
            <input name="username" value={form.username} onChange={changer} required minLength={3} maxLength={50} autoComplete="username" />
          </div>
          <div className="champ">
            <label>Mot de passe</label>
            <input type="password" name="password" value={form.password} onChange={changer} required
                   minLength={mode === 'inscription' ? 8 : undefined}
                   autoComplete={mode === 'inscription' ? 'new-password' : 'current-password'} />
            {mode === 'inscription' && <small className="meta">8 caractères minimum</small>}
          </div>
          <button className="btn" disabled={envoi} style={{ width: '100%' }}>
            {envoi ? 'Patientez...' : mode === 'connexion' ? 'Se connecter' : 'Créer mon compte'}
          </button>
          {mode === 'inscription' && (
            <p className="meta">
              Vos informations servent à gérer votre compte et vos inscriptions à la JPO. <Link to="/donnees-personnelles">Données personnelles</Link>
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
