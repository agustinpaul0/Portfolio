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
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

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

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors z-110 relative"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-90 md:hidden touch-none"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
              className="md:hidden fixed top-0 right-0 h-screen w-full sm:w-[75%] max-w-sm bg-primary border-l border-accent z-100 shadow-2xl flex flex-col overscroll-contain"
            >
              <div className="flex flex-col h-full p-8 pt-24">
                <div className="flex flex-col gap-4">
                  {navs.map((link, idx) => (
                    <motion.a
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 + 0.1 }}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-lg text-gray-400 hover:text-accent font-medium transition-colors py-1.5"
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-auto pb-10 pt-8 border-t border-white/10 flex items-center justify-between"
                >
                  <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Language</span>
                  <LanguageToggle />
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
