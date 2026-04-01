import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="container py-5">
        <section className="mb-5">
          <h1>Contact</h1>
          <p className="lead text-muted">
            Discutons de votre prochain projet ou de la façon dont je peux vous aider.
          </p>
        </section>

        <div className="card border-0 shadow-sm p-4">
          <form className="row g-4">
            <div className="col-12 col-md-6">
              <label htmlFor="name" className="form-label">
                Nom
              </label>
              <input id="name" type="text" className="form-control" placeholder="Votre nom" />
            </div>

            <div className="col-12 col-md-6">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input id="email" type="email" className="form-control" placeholder="vous@example.com" />
            </div>

            <div className="col-12">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea id="message" rows="5" className="form-control" placeholder="Parlez-moi de votre projet" />
            </div>

            <div className="col-12">
              <button type="submit" className="btn btn-primary">
                Envoyer
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
