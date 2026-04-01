export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <div className="container text-center">
        <p className="mb-1">Built with Next.js and simple styling.</p>
        <p className="mb-0">© {new Date().getFullYear()} Mon Portfolio</p>
      </div>
    </footer>
  );
}
