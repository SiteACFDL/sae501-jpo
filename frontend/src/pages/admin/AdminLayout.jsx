import { NavLink, Outlet } from 'react-router-dom'

export default function AdminLayout() {
  return (
    <div className="admin">
      <aside className="admin-menu">
        <p>Administration</p>
        <NavLink to="/admin" end>Tableau de bord</NavLink>
        <NavLink to="/admin/inscriptions">Inscriptions</NavLink>
        <NavLink to="/admin/participants">Participants</NavLink>
        <NavLink to="/admin/evenements">Événements</NavLink>
        <NavLink to="/admin/ressources">Ressources</NavLink>
        <NavLink to="/admin/formations">Formations</NavLink>
        <NavLink to="/admin/commentaires">Commentaires</NavLink>
        <NavLink to="/admin/quiz">Questionnaires</NavLink>
        <NavLink to="/admin/sondages">Sondages en direct</NavLink>
      </aside>
      <section className="admin-contenu">
        <Outlet />
      </section>
    </div>
  )
}
