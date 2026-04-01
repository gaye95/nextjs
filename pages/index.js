import Image from "next/image";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.pageWrapper}>
      <Navbar />

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className="text-muted">Bienvenue sur mon portfolio</p>
            <h1 className={styles.title}>Je suis développeur web</h1>
            <p className={styles.description}>
              Je crée des sites performants et modernes avec Next.js, React et une attention particulière au design.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <a href="/projects" className="btn btn-primary">
                Voir mes projets
              </a>
              <a href="/contact" className="btn btn-outline-secondary">
                Me contacter
              </a>
            </div>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="/images/profile.jpg"
              alt="Portrait"
              width={320}
              height={320}
              className={styles.profileImage}
            />
          </div>
        </section>

        <section className={styles.skillsSection}>
          <h2>Compétences</h2>
          <div className="row gy-3">
            {[
              "Next.js",
              "React",
              "JavaScript",
              "CSS Modules",
              "Responsive Design",
              "SEO",
            ].map((skill) => (
              <div key={skill} className="col-6 col-md-4">
                <div className="card border-0 shadow-sm p-3 text-center">
                  <p className="mb-0">{skill}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
