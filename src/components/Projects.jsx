import { useCallback, useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  // `selected` is the project whose modal is open (null = no modal).
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section className="works" id="works">
      <div className="works__header">
        <div className="works__intro">
          <h2 className="works__title">Selected Works</h2>
          <p className="works__subtitle">
            A collection of projects built out of curiosity, a drive to improve, and a need to solve real problems.
          </p>
        </div>
        <div className="works__meta">
          <span className="material-symbols-outlined works__meta-icon">arrow_downward</span>
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={setSelected} />
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={closeModal} />}
    </section>
  );
}
