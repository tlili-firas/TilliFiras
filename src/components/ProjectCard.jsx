export default function ProjectCard({ project, onOpen }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen(project);
    }
  };

  return (
    <article
      className="project-card"
      role="button"
      tabIndex={0}
      aria-label={`Open details for ${project.title}`}
      onClick={() => onOpen(project)}
      onKeyDown={handleKeyDown}
    >
      <div className="project-card__media">
        <div className="project-card__media-overlay"></div>
        <div className="project-card__media-grid"></div>
        <img className="project-card__image" alt={project.title} src={project.images[0]} />
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
        <div className="project-card__tags">
          {project.tech.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
