import { useLanguage } from "../../context/LanguageContext";

export const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 bg-secondary/50 p-1 rounded-full border border-gray-700">
      <button
        onClick={() => setLanguage("es")}
        className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${
          language === "es"
            ? "bg-accent text-primary shadow-lg"
            : "text-gray-400 hover:text-white"
        }`}
      >
        ES
      </button>
      <button
        onClick={() => setLanguage("en")}
        className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${
          language === "en"
            ? "bg-accent text-primary shadow-lg"
            : "text-gray-400 hover:text-white"
        }`}
      >
        EN
      </button>
    </div>
  );
};
