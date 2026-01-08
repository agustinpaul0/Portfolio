import { useLanguage } from "../context/LanguageContext";
import { Reveal } from "../components/Reveal";
import { GraduationCap, Calendar } from "lucide-react";

export const Education = () => {
  const { translation } = useLanguage();

  return (
    <section id="education" className="py-20 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <Reveal width="100%">
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-bold uppercase tracking-[0.2em]">
              {translation.education.subtitle}
            </span>
            <h2 className="font-poppins text-3xl md:text-5xl font-bold text-white mt-4">
              {translation.education.title}
            </h2>
          </div>
        </Reveal>

        <div className="space-y-8">
          {translation.data.education.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1} width="100%">
              <div className="group relative bg-secondary/30 backdrop-blur-md border border-white/5 rounded-2xl p-8 hover:bg-secondary/50 transition-all duration-300 hover:border-accent/30">
                {/* Linea lateral decorativa */}
                <div className="absolute left-0 top-8 bottom-8 w-1 bg-linear-to-b from-accent to-accentHover rounded-r-full opacity-50 group-hover:opacity-100 transition-opacity"></div>

                <div className="flex flex-col md:flex-row md:items-start gap-6 pl-4">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">
                    <GraduationCap size={24} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                      <h3 className="text-xl font-bold text-white font-poppins">
                        {item.degree}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-accent mt-1 md:mt-0 font-medium">
                        <Calendar size={14} />
                        {item.year}
                      </div>
                    </div>
                    <h4 className="text-lg text-gray-300 mb-3">
                      {item.institution}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
