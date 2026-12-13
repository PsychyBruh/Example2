import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            FakeBusiness
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-muted hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="#about" className="text-muted hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#contact" className="text-muted hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>
          <div className="hidden md:block">
            <a href="#contact" className="bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition-colors">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}