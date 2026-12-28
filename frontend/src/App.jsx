import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Accueil from './pages/Accueil'
import Programme from './pages/Programme'
import EvenementDetail from './pages/EvenementDetail'
import Formations from './pages/Formations'
import Autour from './pages/Autour'
import EnDirect from './pages/EnDirect'
import Connexion from './pages/Connexion'
import InstallationAR from './pages/InstallationAR'
import DonneesPersonnelles from './pages/DonneesPersonnelles'
import MonEspace from './pages/MonEspace'
import QuizPage from './pages/QuizPage'
import AdminLayout from './pages/admin/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import AdminInscriptions from './pages/admin/AdminInscriptions'
import AdminParticipants from './pages/admin/AdminParticipants'
import AdminEvenements from './pages/admin/AdminEvenements'
import AdminRessources from './pages/admin/AdminRessources'
import AdminFormations from './pages/admin/AdminFormations'
import AdminCommentaires from './pages/admin/AdminCommentaires'
import AdminQuiz from './pages/admin/AdminQuiz'
import AdminSondages from './pages/admin/AdminSondages'

function RouteConnectee({ children, admin = false }) {
  const { user, chargement, estAdmin } = useAuth()

  if (chargement) return <p className="conteneur section">Chargement...</p>
  if (!user) return <Navigate to="/connexion" replace />
  if (admin && !estAdmin) return <Navigate to="/" replace />
  return children
}

export default function App() {
  const location = useLocation()

  // on remonte en haut de la page à chaque changement de page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <Header />
      <main key={location.pathname} className="page">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/programme" element={<Programme />} />
          <Route path="/programme/:id" element={<EvenementDetail />} />
          <Route path="/formations" element={<Formations />} />
          <Route path="/autour" element={<Autour />} />
          <Route path="/direct" element={<EnDirect />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/installation-ar" element={<InstallationAR />} />
          <Route path="/donnees-personnelles" element={<DonneesPersonnelles />} />
          <Route path="/mon-espace" element={<RouteConnectee><MonEspace /></RouteConnectee>} />
          <Route path="/quiz/:id" element={<RouteConnectee><QuizPage /></RouteConnectee>} />

          <Route path="/admin" element={<RouteConnectee admin><AdminLayout /></RouteConnectee>}>
            <Route index element={<Dashboard />} />
            <Route path="inscriptions" element={<AdminInscriptions />} />
            <Route path="participants" element={<AdminParticipants />} />
            <Route path="evenements" element={<AdminEvenements />} />
            <Route path="ressources" element={<AdminRessources />} />
            <Route path="formations" element={<AdminFormations />} />
            <Route path="commentaires" element={<AdminCommentaires />} />
            <Route path="quiz" element={<AdminQuiz />} />
            <Route path="sondages" element={<AdminSondages />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
