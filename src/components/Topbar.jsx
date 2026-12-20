import { sections } from "../data/sections";

export default function Topbar({ active, onNavigate }) {
  return (
    <header className="topbar">
      <div className="topbar__brand">
        <a className="project-card-link" href="https://tlilifiras.vercel.app/" target="_blank" rel="noopener noreferrer">
          <img className="topbar-logo" src="/media/gothic-logo.png" alt="Logo" />
        </a>
      </div>
      <nav className="topbar__nav" id="navbar">
        {sections.map((s) => (
          <a
            key={s.id}
            className={`nav-link ${active === s.id ? "nav-link--active" : ""}`}
            href={`#${s.id}`}
            onClick={() => onNavigate(s.id)}
          >
            {s.label}
          </a>
        ))}
      </nav>
      <span></span>
    </header>
  );
}
