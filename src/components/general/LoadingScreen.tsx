import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { ColourfulBlurBackground } from "./ColourfulBlurBackground";

interface Props {
  onComplete: () => void;
}

export const LoadingScreen = ({ onComplete }: Props) => {
  const [text, setText] = useState("");
  const { translation } = useLanguage();
  const fullText = translation.loading_screen.welcome_message;

  useEffect(() => {
    /* Typewriter effect */
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 2000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [fullText, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: -50,
        transition: { duration: 0.4, ease: "easeInOut" },
      }}
    >
      <ColourfulBlurBackground />
      <div className="z-10 text-center">
        <span className="font-poppins text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-accent to-accentHover whitespace-pre-wrap">
          {text}
          <span className="w-0.75 h-10 md:h-15 bg-white inline-block ml-1 animate-pulse align-middle"></span>
        </span>
      </div>
    </motion.div>
  );
};
