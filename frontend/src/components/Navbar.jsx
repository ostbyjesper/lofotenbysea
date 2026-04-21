import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Anchor } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const Navbar = () => {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const links = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/about", label: t.nav.about },
    { to: "/activities", label: t.nav.activities },
    { to: "/booking", label: t.nav.booking },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <header
      data-testid="site-navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between py-4 md:py-5">
        <Link
          to="/"
          data-testid="brand-logo"
          className="flex items-center gap-2 group"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B192C] text-white transition-transform group-hover:-rotate-12">
            <Anchor size={16} strokeWidth={1.8} />
          </span>
          <span className="h-display text-xl md:text-[22px] font-medium tracking-tight text-[#0B192C]">
            Lofoten <span className="font-light italic text-[#183059]">By Sea</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              data-testid={`nav-${l.to === "/" ? "home" : l.to.slice(1)}`}
              className={({ isActive }) =>
                `text-[13px] tracking-wide transition-colors ${
                  isActive
                    ? "text-[#0B192C] font-semibold"
                    : "text-[#475569] hover:text-[#0B192C]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="hidden md:flex items-center text-[12px] tracking-[0.2em] uppercase"
            data-testid="language-toggle"
          >
            <button
              onClick={() => setLang("no")}
              className={`px-1.5 transition-colors ${
                lang === "no"
                  ? "font-semibold text-[#0B192C]"
                  : "font-light text-[#94A3B8] hover:text-[#0B192C]"
              }`}
              data-testid="lang-no"
            >
              NO
            </button>
            <span className="text-[#CBD5E1]">/</span>
            <button
              onClick={() => setLang("en")}
              className={`px-1.5 transition-colors ${
                lang === "en"
                  ? "font-semibold text-[#0B192C]"
                  : "font-light text-[#94A3B8] hover:text-[#0B192C]"
              }`}
              data-testid="lang-en"
            >
              EN
            </button>
          </div>

          <Link to="/booking" className="hidden md:inline-flex btn-primary" data-testid="nav-book-now">
            {t.nav.book_now}
          </Link>

          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#0B192C]"
            data-testid="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-black/5 bg-white" data-testid="mobile-menu">
          <div className="container-x py-6 flex flex-col gap-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `text-base ${isActive ? "text-[#0B192C] font-semibold" : "text-[#475569]"}`
                }
                data-testid={`mobile-nav-${l.to === "/" ? "home" : l.to.slice(1)}`}
              >
                {l.label}
              </NavLink>
            ))}
            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => setLang("no")}
                className={`text-xs tracking-[0.2em] uppercase ${
                  lang === "no" ? "font-semibold text-[#0B192C]" : "text-[#94A3B8]"
                }`}
                data-testid="mobile-lang-no"
              >
                NO
              </button>
              <button
                onClick={() => setLang("en")}
                className={`text-xs tracking-[0.2em] uppercase ${
                  lang === "en" ? "font-semibold text-[#0B192C]" : "text-[#94A3B8]"
                }`}
                data-testid="mobile-lang-en"
              >
                EN
              </button>
            </div>
            <Link to="/booking" className="btn-primary w-fit" data-testid="mobile-book-now">
              {t.nav.book_now}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
