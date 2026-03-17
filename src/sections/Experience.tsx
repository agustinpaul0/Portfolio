import { useLanguage } from "../context/LanguageContext";
import { Reveal } from "../components/general/Reveal";
import { Briefcase, Calendar } from "lucide-react";
import { SectionHeading } from "../components/general/SectionHeading";

export const Experience = () => {
  const { translation } = useLanguage();

  return (
    <section id="experience" className="py-20 relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <Reveal width="100%">
          <SectionHeading
            title={translation.experience.title}
            subtitle={translation.experience.subtitle}
          />
        </Reveal>

        <div className="space-y-8">
          {translation.data.experience.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1} width="100%">
              <div className="group relative bg-secondary/30 backdrop-blur-md border border-white/5 rounded-2xl p-8 hover:bg-secondary/50 transition-all duration-300 hover:border-accent/30">
                <div className="absolute left-0 top-8 bottom-8 w-1 bg-linear-to-b from-accent to-accentHover rounded-r-full opacity-50 group-hover:opacity-100 transition-opacity"></div>

                <div className="flex flex-col md:flex-row md:items-start gap-6 pl-4">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">
                    <Briefcase size={24} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                      <h3 className="text-xl font-bold text-white font-poppins">
                        {item.role}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-accent mt-1 md:mt-0 font-medium">
                        <Calendar size={14} />
                        {item.period}
                      </div>
                    </div>
                    <h4 className="text-lg text-gray-300 mb-3">
                      {item.company}
                    </h4>
                    <p className="text-gray-400 text-md leading-relaxed max-w-2xl mb-4">
                      {item.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-xs font-medium bg-white/5 text-gray-300 rounded-full border border-white/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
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
