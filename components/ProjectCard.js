import Image from "next/image";

export default function ProjectCard({ title, description, tech, image, link }) {
  return (
    <article className="card h-100 shadow-sm border-0">
      {image ? (
        <div className="ratio ratio-16x9 overflow-hidden">
          <Image src={image} alt={title} width={640} height={360} className="card-img-top" />
        </div>
      ) : null}
      <div className="card-body d-flex flex-column">
        <h3 className="card-title">{title}</h3>
        <p className="card-text text-muted flex-grow-1">{description}</p>
        {tech && tech.length > 0 ? (
          <div className="mb-3">
            {tech.map((item) => (
              <span key={item} className="badge bg-secondary me-1 mb-1">
                {item}
              </span>
            ))}
          </div>
        ) : null}
        {link ? (
          <a href={link} className="btn btn-primary mt-auto" target="_blank" rel="noreferrer">
            Voir le projet
          </a>
        ) : null}
      </div>
    </article>
  );
}
