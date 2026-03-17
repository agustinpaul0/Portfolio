import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export const Hero = () => {
  const { translation, language } = useLanguage();
  const cvFile = language === "en" ? "/PAUL_AGUSTIN_CV_EN.pdf" : "/PAUL_AGUSTIN_CV_ES.pdf";

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex items-center justify-center overflow-hidden pt-36 md:pt-0"
    >
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <span className="font-poppins mt-2 text-accent font-semibold tracking-[0.2em] text-xs md:text-base uppercase mb-4 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
            {translation.hero.greeting}
          </span>

          <h1 className="font-poppins font-black text-4xl md:text-8xl lg:text-9xl tracking-tighter text-white mb-2 leading-tight md:leading-[0.9]">
            PAUL<span className="text-gradient md:ml-8 block md:inline">AGUSTIN</span>
          </h1>

          <div className="h-1 w-16 md:w-32 bg-linear-to-r from-accent to-accentHover my-4 md:my-8 rounded-full shadow-[0_0_20px_#a855f7]"></div>

          <h2 className="font-poppins text-lg md:text-5xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
            <span className="font-semibold text-white">
							{translation.hero.role}
						</span>
          </h2>

          <p className="mt-4 md:mt-8 text-gray-400 text-base md:text-xl max-w-2xl px-4 md:px-0">
            {translation.hero.description}
          </p>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-6 text-base md:text-lg w-full px-6 sm:px-0">
            <a href="#portfolio" className="btn-neon w-full sm:w-auto">
              {translation.hero.portfolio_btn_txt}
            </a>
            <a href="#contact" className="btn-neon-alt w-full sm:w-auto">
              {translation.hero.contact_btn_txt}
            </a>
            <a href={cvFile} download className="btn-neon-outline flex items-center justify-center gap-2 w-full sm:w-auto">
              {translation.hero.cv_btn_txt}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
