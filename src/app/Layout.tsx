import { NavLink, Outlet } from 'react-router-dom';

const NAVIGATION = [
  { to: '/cards', label: 'Fiches' },
  { to: '/review-session', label: 'Session de revue' },
  { to: '/metrics', label: 'Métriques' },
];

export function Layout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <span className="layout__brand">Revue de code espacée</span>
        <nav className="layout__nav">
          {NAVIGATION.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  );
}
