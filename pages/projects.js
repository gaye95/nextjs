import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    title: "Portfolio Website",
    description: "Un site portfolio moderne présentant des projets, des compétences et des informations de contact.",
    tech: ["Next.js", "React", "CSS"],
    image: "/images/project1.png",
    link: "#",
  },
  {
    title: "Landing page produit",
    description: "Une page de présentation visuelle pour un produit avec un design soigné et une mise en page responsive.",
    tech: ["HTML", "CSS", "UX"],
    image: "/images/project1.png",
    link: "#",
  },
  {
    title: "Blog personnel",
    description: "Un blog simple et élégant pour partager des idées et des études de cas de développement.",
    tech: ["Markdown", "SEO", "Performance"],
    image: "/images/project1.png",
    link: "#",
  },
];

export default function Projects() {
  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="container py-5">
        <section className="mb-5">
          <h1>Projets</h1>
          <p className="lead text-muted">
            Voici quelques réalisations récentes qui démontrent ma capacité à créer des interfaces modernes et réactives.
          </p>
        </section>

        <section className="row g-4">
          {projects.map((project) => (
            <div key={project.title} className="col-12 col-md-6 col-xl-4">
              <ProjectCard {...project} />
            </div>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}
