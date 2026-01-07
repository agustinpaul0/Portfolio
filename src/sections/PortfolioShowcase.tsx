import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { Reveal } from "../components/Reveal";
import {
  ExternalLink,
  Layers,
  Award,
  FolderGit2,
  CheckCircle2,
} from "lucide-react";

type TabType = "projects" | "stack" | "certs";

export const PortfolioShowcase = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>("projects");

  const tabs = [
    { id: "projects", label: t.tabs.projects, icon: FolderGit2 },
    { id: "stack", label: t.tabs.stack, icon: Layers },
    { id: "certs", label: t.tabs.certs, icon: Award },
  ];

  return (
    <section id="portfolio" className="py-32 bg-primary relative z-20">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center">
          <Reveal width="100%">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold text-white mb-10">
              {t.nav.showcase}
            </h2>
            <div className="inline-flex bg-secondary/30 backdrop-blur-sm p-1.5 rounded-2xl border border-white/5 overflow-x-auto max-w-full">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap font-poppins ${
                    activeTab === tab.id
                      ? "bg-gradient-main text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <tab.icon size={18} />
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="min-h-100">
          {activeTab === "projects" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {t.data.projects.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.1}>
                  <div className="group bg-secondary/20 backdrop-blur-md rounded-3xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(168,85,247,0.15)]">
                    <div className="h-64 overflow-hidden relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <a
                          href={project.link}
                          className="bg-gradient-main text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                        >
                          Demo Live <ExternalLink size={18} />
                        </a>
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-white mb-3 font-poppins">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 mb-6 leading-relaxed text-sm">
                        {project.desc}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-semibold bg-white/5 text-accent px-3 py-1 rounded-full border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {activeTab === "stack" && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {t.data.stack.map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.05}>
                  <div className="bg-secondary/20 backdrop-blur-md p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-4 hover:bg-secondary/40 transition-colors group">
                    <div className="w-16 h-16 bg-primary/50 rounded-2xl flex items-center justify-center text-accent shadow-inner group-hover:text-white group-hover:bg-gradient-main transition-all duration-300">
                      <Layers size={32} />
                    </div>
                    <div className="text-center">
                      <h4 className="font-bold text-white font-poppins text-lg">
                        {item.name}
                      </h4>
                      <span className="text-xs text-gray-500">
                        {item.level}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          {activeTab === "certs" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.data.certificates.map((cert, idx) => (
                <Reveal key={cert.id} delay={idx * 0.1}>
                  <div className="flex items-center gap-6 bg-secondary/20 backdrop-blur-md p-6 rounded-2xl border border-white/5 hover:border-accent/30 transition-all">
                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-gray-800">
                      <img
                        src={cert.image}
                        alt={cert.name}
                        className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-white text-lg font-poppins">
                        {cert.name}
                      </h4>
                      <p className="text-accent font-medium">
                        {cert.issuer}
                      </p>
                      <p className="text-gray-500 text-sm mt-1">{cert.date}</p>
                    </div>
                    <div className="text-accent/50">
                      <CheckCircle2 size={28} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
