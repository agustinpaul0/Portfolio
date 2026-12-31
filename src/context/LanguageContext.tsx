import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { data, type Content, type Language } from "../data/content";

interface LanguageContextType {
	language: Language;
	setLanguage: (lang: Language) => void;
	translation: Content;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
	const [language, setLanguage] = useState<Language>(() => (localStorage.getItem("language") === "en" ? "en" : "es"));
	const translation = data[language];

	useEffect(() => {
		document.documentElement.lang = language;
		document.title = translation.meta.title;
		localStorage.setItem("language", language);
	}, [language, translation]);

	return (
		<LanguageContext.Provider value={{ language, setLanguage, translation }}>
			{children}
		</LanguageContext.Provider>
	);
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
	const context = useContext(LanguageContext);
	if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
	return context;
};
