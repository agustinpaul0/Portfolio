import { Reveal } from "../../components/general/Reveal";
import { ExternalLink } from "lucide-react";
import type { ProjectItem } from "../../data/content";

export const ProjectsGrid = ({ projects }: { projects: ProjectItem[] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      {projects.map((project, index) => (
        <Reveal key={project.id} delay={index * 0.2} className="h-full">
          <div className="group bg-secondary/20 backdrop-blur-md rounded-3xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(168,85,247,0.15)] h-full flex flex-col">
            <div className="h-64 overflow-hidden relative shrink-0">
              <img
                src={project.background_image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <a 
									href={project.link_url}
									target="_blank"
  								rel="noopener noreferrer"
	 								className="btn-neon py-2 px-6">
                  	{project.link_btn_title} <ExternalLink size={18} />
                </a>
              </div>
            </div>

            <div className="p-8 flex flex-col grow">
              <h3 className="text-2xl font-bold text-white mb-3 font-poppins">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed text-md grow">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-sm font-semibold bg-white/5 text-accent px-3 py-1 rounded-full border border-white/10"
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
  );
};