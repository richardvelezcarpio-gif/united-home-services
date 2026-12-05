import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";

export default function Header({ language }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isES = language === "es";
  const navItems = [
    { path: "/", en: "Home", es: "Inicio" },
    { path: "/services", en: "Services", es: "Servicios" },
    { path: "/about", en: "About Us", es: "Nosotros" },
    { path: "/resources", en: "Resources", es: "Recursos" },
    { path: "/contact", en: "Contact", es: "Contacto" },
  ];

  const navClass = ({ isActive }) =>
    isActive
      ? "text-yellow-400 font-bold"
      : "text-white hover:text-yellow-400 font-semibold transition-colors";

  return (
    <header className="relative z-40 bg-black text-white border-b border-yellow-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="shrink-0" aria-label="United Home Services home">
          <img src="/logo-320.webp" width={320} height={320} alt="United Home Services" className="h-16 sm:h-20 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={navClass}>
              {isES ? item.es : item.en}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden sm:inline-flex bg-yellow-500 text-black px-5 py-3 rounded-md font-bold hover:bg-yellow-400 transition-colors"
          >
            {isES ? "ESTIMADO GRATIS" : "FREE ESTIMATE"}
          </Link>
          <a
            href="tel:3473133248"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-yellow-500 text-yellow-400"
            aria-label={isES ? "Llamar ahora" : "Call now"}
          >
            <Phone size={20} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-gray-700"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="lg:hidden border-t border-gray-800 px-4 py-3" aria-label="Mobile navigation">
          <div className="max-w-7xl mx-auto flex flex-col">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `${navClass({ isActive })} py-3 border-b border-gray-800 last:border-0`}
              >
                {isES ? item.es : item.en}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
