export default function ProjectCard({ title, description, tech, link }) {
  return (
    <article className="card project-card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h3 className="card-title">{title}</h3>
        <p className="card-text flex-grow-1">{description}</p>
        {tech && tech.length > 0 ? (
          <ul className="list-inline text-muted mb-3">
            {tech.map((item) => (
              <li key={item} className="list-inline-item badge bg-secondary me-1 mb-1">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        {link ? (
          <a href={link} className="btn btn-primary mt-auto" target="_blank" rel="noreferrer">
            View project
          </a>
        ) : null}
      </div>
    </article>
  );
}
