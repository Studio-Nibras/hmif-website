import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/hmif-logo.webp";

const links = [
  { label: "Beranda", href: "/", end: true },
  { label: "Tentang HMIF", href: "/tentang" },
  { label: "Program Kerja", href: "/program-kerja" },
  { label: "Berita", href: "/berita" },
];

const getLinkClass = ({ isActive }) =>
  `text-sm font-semibold transition-colors duration-200 ${
    isActive ? "text-white" : "text-sky-100/80 hover:text-white"
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-hmif-teal-dark/80 shadow-lg shadow-slate-950/10 backdrop-blur-md"
          : "border-white/10 bg-hmif-teal-dark/80"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:py-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            className="relative grid size-9 shrink-0 place-items-center text-white md:hidden"
          >
            <span className="relative flex h-5 w-6 flex-col items-center justify-center">
              <span
                className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "rotate-45" : "-translate-y-2"
                }`}
              />
              <span
                className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-200 ${
                  menuOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
                }`}
              />
              <span
                className={`absolute h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "-rotate-45" : "translate-y-2"
                }`}
              />
            </span>
          </button>

          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className="flex items-center gap-2.5"
            aria-label="HMIF UNIBA beranda"
          >
            <img
              src={logo}
              alt=""
              className="size-11 object-contain sm:size-12"
            />

            <span>
              <span className="block font-heading text-sm font-extrabold tracking-wide text-white">
                HMIF UNIBA
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.12em] text-sky-100/70">
                SURAKARTA
              </span>
            </span>
          </NavLink>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.end}
              className={getLinkClass}
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to="/kontak"
            className="rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-hmif-teal-dark transition-colors hover:bg-hmif-cyan"
          >
            Hubungi Kami <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          menuOpen
            ? "visible max-h-96 opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="mx-5 mb-4 rounded-2xl border border-white/10 bg-hmif-teal-dark/95 p-3 shadow-xl shadow-slate-950/10 backdrop-blur-xl">
          {links.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-sky-100 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to="/kontak"
            onClick={closeMenu}
            className="mt-2 block rounded-xl bg-white px-4 py-3 text-center text-sm font-extrabold text-hmif-teal-dark transition-colors hover:bg-hmif-cyan"
          >
            Hubungi Kami ↗
          </NavLink>
        </div>
      </div>
    </header>
  );
}
