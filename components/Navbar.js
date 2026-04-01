import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
      <div className="container">
        <Link href="/" className="navbar-brand">
          My Portfolio
        </Link>
        <div className="navbar-nav ms-auto">
          <Link href="/" className="nav-link text-white">
            Home
          </Link>
          <Link href="/about" className="nav-link text-white">
            About
          </Link>
          <Link href="/projects" className="nav-link text-white">
            Projects
          </Link>
          <Link href="/contact" className="nav-link text-white">
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
