import { useEffect, useRef } from "react";
import ImageSlider from "./ImageSlider";

// A link button when `href` exists, otherwise a muted "Coming soon" block.
function ActionButton({ href, icon, label, variant }) {
  if (!href) {
    return (
      <span className="btn-modal btn-modal--off" aria-disabled="true">
        <span className="btn-modal__row">
          <span className="material-symbols-outlined">{icon}</span>
          {label}
        </span>
        <span className="btn-modal__soon">Coming soon</span>
      </span>
    );
  }
  return (
    <a className={`btn-modal btn-modal--${variant}`} href={href} target="_blank" rel="noopener noreferrer">
      <span className="btn-modal__row">
        <span className="material-symbols-outlined">{icon}</span>
        {label}
      </span>
    </a>
  );
}

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // no page scroll behind the modal
    dialogRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // only clicks on the blurred area
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
        ref={dialogRef}
      >
        <div className="modal__gallery">
          <ImageSlider images={project.images} alt={project.title} />
          <div className="modal__actions">
            <ActionButton href={project.liveUrl} icon="open_in_new" label="Visit project" variant="solid" />
            <ActionButton href={project.githubUrl} icon="code" label="GitHub repo" variant="outline" />
          </div>
        </div>

        <div className="modal__info">
          <button type="button" className="modal__close" aria-label="Close" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
          <h3 className="modal__title" id="modal-title">{project.title}</h3>
          <p className="modal__desc">{project.details ?? project.description}</p>
          <div className="modal__stack">
            <p className="eyebrow">Tech stack</p>
            <div className="modal__tags">
              {project.tech.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
