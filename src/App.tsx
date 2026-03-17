import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LanguageProvider } from "./context/LanguageContext";
import { Navbar } from "./layout/Navbar";
import { Hero } from "./sections/Hero";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { PortfolioShowcase } from "./sections/portfolio/PortfolioShowcase";
import { Contact } from "./sections/Contact";
import { LoadingScreen } from "./components/general/LoadingScreen";
import { Footer } from "./sections/Footer";
import { AppBackground } from "./components/general/AppBackground";

const App = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  /* Prevents default scroll behaviour after reloading the website */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen text-white font-poppins selection:bg-accent selection:text-white relative">
        <AnimatePresence mode="wait">
          {!isLoaded && (
            <LoadingScreen key="loader" onComplete={() => setIsLoaded(true)} />
          )}
        </AnimatePresence>
        {isLoaded && (
          <>
            <AppBackground />
            <Navbar />
            <main className="relative z-10 flex flex-col gap-0">
              <Hero />
              <Education />
              <Experience />
              <PortfolioShowcase />
              <Contact />
            </main>
            <Footer />
          </>
        )}
      </div>
    </LanguageProvider>
  );
};

export default App;
