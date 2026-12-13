import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            FakeBusiness
          </Link>
          <nav>
            <div className="flex gap-8">
              <Link href="#services" className="text-gray-700 hover:text-primary transition-colors">
                Services
              </Link>
              <Link href="#about" className="text-gray-700 hover:text-primary transition-colors">
                About
              </Link>
              <Link href="#contact" className="text-gray-700 hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}