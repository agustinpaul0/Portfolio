import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  onComplete: () => void;
}

export const LoadingScreen = ({ onComplete }: Props) => {
  const [text, setText] = useState("");
  const fullText = "Welcome to my portfolio.";

  useEffect(() => {
    // Efecto de máquina de escribir
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete(); // Avisamos que terminó
        }, 1000); // Espera 1 segundo extra antes de irse
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: -50,
        transition: { duration: 0.8, ease: "easeInOut" },
      }}
    >
      {/* Luces Neon de fondo para el loading */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accentHover rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob [animation-delay:2s]"></div>

      <div className="z-10 text-center">
        <span className="font-poppins text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-linear-to-r from-accent to-accentHover">
          {text}
          <span className="w-0.75 h-10 md:h-15 bg-white inline-block ml-1 animate-pulse align-middle"></span>
        </span>
      </div>
    </motion.div>
  );
};
