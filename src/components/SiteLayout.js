import { NavLink, Outlet } from "react-router-dom";
import { siteMeta } from "../content/portfolioData";

const navLinks = [
  { to: "/", label: "Overview", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/certificates", label: "Credentials" },
  { to: "/documents", label: "Documents" },
  { to: "/contact", label: "Contact" },
];

function getNavClassName({ isActive }) {
  return isActive ? "site-nav__link is-active" : "site-nav__link";
}

export default function SiteLayout() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <NavLink className="brand-link" to="/">
            <span className="brand-link__kicker">Ansh Yadav</span>
            <span className="brand-link__name">{siteMeta.ownerName}</span>
          </NavLink>

          <nav aria-label="Primary" className="site-nav">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                className={getNavClassName}
                end={link.end}
                to={link.to}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <p>Portfolio covering projects, research, certificates, internship records, and academic documents.</p>
          <p>
            <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
