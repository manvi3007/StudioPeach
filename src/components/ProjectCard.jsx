export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-visual">
        <span>{project.number}</span>
        <span className="project-mark">✳</span>
      </div>

      <div className="project-info">
        <div>
          <span className="eyebrow">{project.type}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>

        {project.link ? (
          <a
            className="text-button"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            {project.label} ↗
          </a>
        ) : (
          <span className="project-label">{project.label}</span>
        )}
      </div>
    </article>
  );
}
