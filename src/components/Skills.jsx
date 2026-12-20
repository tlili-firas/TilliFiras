import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section className="arsenal" id="arsenal">
      <div className="section-heading">
        <span className="material-symbols-outlined section-heading__icon">architecture</span>
        <h2 className="section-heading__title">Skills</h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill, i) =>
          skill ? (
            <img
              key={skill.name}
              className={`skill-icon ${skill.cls}`}
              src={skill.src}
              alt={skill.name}
              style={skill.style}
            />
          ) : (
            <div key={`empty-${i}`}></div>
          )
        )}
      </div>
    </section>
  );
}
