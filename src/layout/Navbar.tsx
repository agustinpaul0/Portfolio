import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { LanguageToggle } from "../components/general/LanguageToggle";

export const Navbar = () => {
  const { translation } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navs = [
    { name: translation.nav.home, href: "#hero" },
    { name: translation.nav.education, href: "#education" },
    { name: translation.nav.experience, href: "#experience" },
    { name: translation.nav.showcase, href: "#portfolio" },
    { name: translation.nav.contact, href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary/80 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a
          href="#hero"
          className="text-2xl font-bold tracking-tighter text-white font-poppins"
        >
          PAUL<span className="text-accent ml-2">AGUSTIN</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navs.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-gray-400 hover:text-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <LanguageToggle />
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-secondary border-b border-gray-800 p-6 flex flex-col gap-4 shadow-xl">
          {navs.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg text-gray-300 hover:text-accent font-poppins"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-gray-700">
            <LanguageToggle />
          </div>
        </div>
      )}
    </nav>
  );
};
