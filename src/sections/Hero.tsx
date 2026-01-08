import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export const Hero = () => {
  const { translation } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <span className="font-poppins text-accent font-semibold tracking-[0.2em] text-sm md:text-base uppercase mb-6 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
            {translation.hero.greeting}
          </span>

          <h1 className="font-poppins font-black text-6xl md:text-8xl lg:text-9xl tracking-tighter text-white mb-4 leading-[0.9]">
            PAUL<span className="text-gradient ml-8">AGUSTIN</span>
          </h1>

          <div className="h-1.5 w-32 bg-linear-to-r from-accent to-accentHover my-8 rounded-full shadow-[0_0_20px_#a855f7]"></div>

          <h2 className="font-poppins text-2xl md:text-4xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
            {translation.hero.role}{" "}
            <span className="font-semibold text-white">{translation.hero.highlight}</span>
          </h2>

          <p className="mt-8 text-gray-400 max-w-lg text-lg">
            Desarrollo experiencias digitales modernas, combinando diseño visual
            impactante con arquitectura de software robusta.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-6">
            <a href="#portfolio" className="btn-neon">
              Ver Proyectos
            </a>

            <a
              href="#contact"
              className="btn-neon-outline flex items-center justify-center gap-2"
            >
              Contactame
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
