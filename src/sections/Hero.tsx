import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary pt-20"
    >
      {/* Fondo Neon Dinámico (Nuevos colores) */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-accentHover rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-blob [animation-delay:2s]"></div>
      <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-blob [animation-delay:4s]"></div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <span className="font-poppins text-accent font-semibold tracking-[0.2em] text-sm md:text-base uppercase mb-6 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
            {t.hero.greeting}
          </span>

          {/* Nombre con el nuevo gradiente */}
          <h1 className="font-poppins font-black text-6xl md:text-8xl lg:text-9xl tracking-tighter text-white mb-4 leading-[0.9]">
            JUAN <span className="text-gradient">PEREZ</span>
          </h1>

          {/* Línea divisoria Neon */}
          <div className="h-1.5 w-32 bg-linear-to-r from-accent to-accentHover my-8 rounded-full shadow-[0_0_20px_#a855f7]"></div>

          <h2 className="font-poppins text-2xl md:text-4xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
            {t.hero.role}{" "}
            <span className="font-semibold text-white">{t.hero.highlight}</span>
          </h2>

          <p className="mt-8 text-gray-400 max-w-lg text-lg">
            Desarrollo experiencias digitales modernas, combinando diseño visual
            impactante con arquitectura de software robusta.
          </p>

          <div className="mt-10 flex gap-4">
            <a
              href="#portfolio"
              className="bg-gradient-main text-white px-8 py-4 rounded-full font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all transform hover:scale-105"
            >
              Ver Proyectos
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full font-bold text-white border border-white/10 hover:bg-white/5 hover:border-accent transition-all"
            >
              Contactame
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
