import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { LanguageToggle } from "../components/general/LanguageToggle";

export const Navbar = () => {
  const { translation } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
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
      className={`fixed top-0 w-full z-100 transition-all duration-500 pb-0 ${
        scrolled
          ? "bg-primary/80 backdrop-blur-xl py-3 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.a
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          href="#hero"
          className="text-xl md:text-2xl font-bold tracking-tighter text-white font-poppins flex items-center shrink-0"
        >
          PAUL<span className="text-accent ml-1.5 md:ml-2">AGUSTIN</span>
        </motion.a>

        {/* Desktop & Tablet */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8">
          {navs.map((link, idx) => (
            <motion.a
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              href={link.href}
              className="text-sm lg:text-lg font-medium text-gray-400 hover:text-accent transition-colors relative group whitespace-nowrap"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="ml-2"
          >
            <LanguageToggle />
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors z-110 relative"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 z-90 md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="md:hidden absolute top-[70px] left-0 w-full bg-secondary border-b border-accent/30 z-100 shadow-2xl"
            >
              <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  {navs.map((link, idx) => (
                    <motion.a
                      key={link.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-xl text-gray-300 hover:text-accent font-semibold py-4 transition-colors border-b border-white/5 last:border-none flex justify-between items-center group"
                    >
                      {link.name}
                      <span className="text-accent opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </motion.a>
                  ))}
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-white/5">
                  <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Language</span>
                  <div className="p-1.5 bg-primary rounded-xl border border-white/10">
                    <LanguageToggle />
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
