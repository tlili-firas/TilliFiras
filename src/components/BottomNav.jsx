import { sections } from "../data/sections";

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav className="bottom-nav">
      {sections.map((s) => (
        <a
          key={s.id}
          className={`bottom-nav__item ${active === s.id ? "bottom-nav__item--active" : ""}`}
          href={`#${s.id}`}
          onClick={() => onNavigate(s.id)}
        >
          <span className="material-symbols-outlined bottom-nav__icon">{s.icon}</span>
          <span className="bottom-nav__label">{s.label}</span>
        </a>
      ))}
    </nav>
  );
}
