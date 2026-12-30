import { useState } from "react";

export default function ServiceCard({ service }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className={`service-card ${expanded ? "expanded" : ""}`}>
      <div className="service-top">
        <span className="service-number">{service.number}</span>
        <span className="service-label">SERVICE {service.number}</span>
      </div>

      <h3>{service.title}</h3>
      <p>{service.description}</p>

      <button
        type="button"
        className="explore-button"
        onClick={() => setExpanded((current) => !current)}
        aria-expanded={expanded}
      >
        {expanded ? "Show less" : "Explore more"}
        <span>{expanded ? "↙" : "↗"}</span>
      </button>

      {expanded && (
        <div className="service-details">
          <h4>What we offer</h4>

          <ul>
            {service.categories.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h4>Tools & technologies</h4>
          <div className="tech-list">
            {service.technologies.map((tech) => (
              <span key={tech}>{tech.trim()}</span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
