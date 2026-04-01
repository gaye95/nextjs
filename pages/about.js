import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="container py-5">
        <section className="mb-5">
          <h1>À propos de moi</h1>
          <p className="lead text-muted">
            Développeur web passionné par la création d'expériences numériques claires, performantes et esthétiques.
          </p>
        </section>

        <section className="row gx-5 align-items-center">
          <div className="col-lg-6">
            <p>
              J'aime construire des interfaces modernes avec Next.js et React, tout en respectant les meilleures pratiques d'accessibilité et de performance.
            </p>
            <p>
              Mon travail se concentre sur des applications responsives, un code maintenable et une expérience utilisateur fluide sur mobile comme sur desktop.
            </p>
          </div>
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm p-4">
              <h2>Ma mission</h2>
              <p>
                Transformer des idées en sites web efficaces, faciles à utiliser et agréables à parcourir.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
