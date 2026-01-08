import { useLanguage } from '../../context/LanguageContext';

export const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();
  return (
    <button
      onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
      className="flex items-center gap-2 px-3 py-1 rounded-full border border-gray-700 bg-secondary/50 hover:border-accent transition-colors text-md cursor-pointer font-bold uppercase font-poppins"
    >
      <span>{language}</span>
    </button>
  );
};