import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar bg-dark text-white py-3">
      <div className="container d-flex flex-wrap align-items-center justify-content-between">
        <Link href="/" className="navbar-brand text-white fs-4 mb-2 mb-md-0">
          My Portfolio
        </Link>

        <nav className="nav">
          <Link href="/" className="nav-link text-white px-2">
            Home
          </Link>
          <Link href="/about" className="nav-link text-white px-2">
            About
          </Link>
          <Link href="/projects" className="nav-link text-white px-2">
            Projects
          </Link>
          <Link href="/contact" className="nav-link text-white px-2">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
