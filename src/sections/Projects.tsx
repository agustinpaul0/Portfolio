import { motion } from "framer-motion";
import { SectionHeading } from "../components/SectionHeading";
import { projects } from "../data";
import { ExternalLink, Github } from "lucide-react";

export const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-primary">
      <div className="container mx-auto px-6">
        <SectionHeading title="Mis Proyectos" subtitle="Portafolio" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-secondary rounded-xl overflow-hidden group hover:shadow-2xl hover:shadow-accent/10 transition-all border border-gray-800"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <a
                    href={project.link}
                    className="p-2 bg-white rounded-full text-primary hover:bg-accent"
                  >
                    <ExternalLink size={20} />
                  </a>
                  <a
                    href="#"
                    className="p-2 bg-white rounded-full text-primary hover:bg-accent"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono text-accent bg-accent/10 px-2 py-1 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
