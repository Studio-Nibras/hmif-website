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
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-hmif-teal-dark/80 shadow-lg shadow-slate-950/10 backdrop-blur-md"
            : "border-white/10 bg-hmif-teal-dark/80"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:py-4">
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

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            className="relative grid size-9 shrink-0 place-items-center text-white md:hidden"
          >
            <span className="relative h-5 w-6">
              <span
                className={`absolute right-0 top-1/2 h-0.5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen
                    ? "w-6 translate-y-0 rotate-45"
                    : "w-4 -translate-y-1"
                }`}
              />
              <span
                className={`absolute right-0 top-1/2 h-0.5 rounded-full bg-current transition-all duration-300 ${
                  menuOpen ? "w-6 translate-y-0 -rotate-45" : "w-6 translate-y-1"
                }`}
              />
            </span>
          </button>
        </nav>
      </header>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-0 z-40 h-dvh w-screen overflow-y-auto bg-gradient-to-br from-hmif-teal-dark via-hmif-teal-dark to-[#102f46] px-5 pb-8 pt-24 transition-all duration-500 ease-in-out md:hidden sm:px-8 ${
          menuOpen
            ? "pointer-events-auto translate-x-0 opacity-100"
            : "pointer-events-none translate-x-full opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2">
          {links.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block rounded-xl border-l-2 px-5 py-4 text-lg font-bold transition-all duration-300 ${
                  isActive
                    ? "border-hmif-cyan bg-gradient-to-r from-hmif-cyan/15 to-transparent text-white shadow-lg shadow-black/10"
                    : "border-transparent text-sky-100/75 hover:translate-x-1 hover:border-white/30 hover:bg-white/[0.04] hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <NavLink
            to="/kontak"
            onClick={closeMenu}
            className="mt-4 block rounded-xl border border-white/70 bg-white px-5 py-4 text-center text-sm font-extrabold text-hmif-teal-dark shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-hmif-cyan hover:bg-hmif-cyan hover:shadow-hmif-cyan/20"
          >
            Hubungi Kami ↗
          </NavLink>
        </div>
      </div>
    </>
  );
}
