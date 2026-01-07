import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LanguageProvider } from "./context/LanguageContext";
import { Navbar } from "./layout/Navbar";
import { Hero } from "./sections/Hero";
import { PortfolioShowcase } from "./sections/PortfolioShowcase";
import { Contact } from "./sections/Contact";
import { LoadingScreen } from "./components/LoadingScreen";

const Footer = () => (
  <footer className="bg-primary py-8 text-center text-gray-600 text-sm border-t border-white/5 relative z-10">
    <div className="container mx-auto px-6">
      <p>© {new Date().getFullYear()} Designed & Built with ❤️ by You.</p>
    </div>
  </footer>
);

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-primary text-white font-poppins selection:bg-accent selection:text-white">
        <AnimatePresence mode="wait">
          {!isLoaded && (
            <LoadingScreen key="loader" onComplete={() => setIsLoaded(true)} />
          )}
        </AnimatePresence>

        {isLoaded && (
          <>
            <Navbar />
            <main>
              <Hero />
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
