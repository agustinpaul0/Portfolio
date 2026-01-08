import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LanguageProvider } from "./context/LanguageContext";
import { Navbar } from "./layout/Navbar";
import { Hero } from "./sections/Hero";
import { Education } from "./sections/Education"; // Importar
import { PortfolioShowcase } from "./sections/PortfolioShowcase";
import { Contact } from "./sections/Contact";
import { LoadingScreen } from "./components/LoadingScreen";

const Footer = () => (
  <footer className="py-8 text-center text-white text-sm border-t border-white/5 relative z-10">
    <div className="container mx-auto px-6">
      <p>© {new Date().getFullYear()} Designed & Built with ❤️ by You.</p>
    </div>
  </footer>
);

// Componente para el fondo global
const GlobalBackground = () => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
    {/* Luces movidas aqui para persistir en toda la pagina */}
    <div className="absolute top-0 -left-4 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-[128px] opacity-30 animate-blob"></div>
    <div className="absolute top-0 -right-4 w-96 h-96 bg-accentHover rounded-full mix-blend-multiply filter blur-[128px] opacity-30 animate-blob [animation-delay:2s]"></div>
    <div className="absolute -bottom-8 left-1/4 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-30 animate-blob [animation-delay:4s]"></div>
    {/* Grid Overlay Global */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
  </div>
);

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-primary text-white font-poppins selection:bg-accent selection:text-white relative">
        <AnimatePresence mode="wait">
          {!isLoaded && (
            <LoadingScreen key="loader" onComplete={() => setIsLoaded(true)} />
          )}
        </AnimatePresence>

        {isLoaded && (
          <>
            {/* Fondo Global Fijo */}
            <GlobalBackground />

            <Navbar />

            {/* Contenido principal con z-index superior para estar sobre el fondo */}
            <main className="relative z-10 flex flex-col gap-0">
              <Hero />
              <Education />
              <PortfolioShowcase />
              <Contact />
            </main>
            <Footer />
          </>
        )}
      </div>
    </LanguageProvider>
  );
}

export default App;
