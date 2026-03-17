import { Reveal } from "../../components/general/Reveal";
import { ExternalLink } from "lucide-react";
import type { ProjectItem } from "../../data/content";
import { useState } from "react";

export const ProjectsGrid = ({ projects }: { projects: ProjectItem[] }) => {
	const [activeDemo, setActiveDemo] = useState<string | null>(null);
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch px-2 sm:px-0">
			{projects.map((project, index) => (
				<Reveal key={project.id} delay={index * 0.2} className="h-full" width="100%">
					<div className="group bg-secondary/20 backdrop-blur-md rounded-2xl md:rounded-3xl overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(168,85,247,0.15)] h-full flex flex-col">
						<div className="h-48 sm:h-64 overflow-hidden relative shrink-0">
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
									className="btn-neon py-2 px-6"
								>
									{project.link_btn_title} <ExternalLink size={18} />
								</a>
							</div>
						</div>

						<div className="p-5 md:p-8 flex flex-col grow">
							<div className="flex items-start justify-between gap-4 mb-3">
								<h3 className="text-xl md:text-2xl font-bold text-white font-poppins">
									{project.title}
								</h3>

								<button
									onClick={() => setActiveDemo(project.demo_video)}
									className="shrink-0 text-xs md:text-sm font-semibold btn-neon text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full hover:cursor-pointer"
								>
									▶ Demo
								</button>
							</div>
							<p className="text-gray-400 mb-4 md:mb-6 leading-relaxed text-sm md:text-md grow">
								{project.desc}
							</p>
							<div className="flex flex-wrap gap-1.5 md:gap-2 mt-auto">
								{project.tech.map((tech) => (
									<span
										key={tech}
										className="text-[10px] md:text-sm font-semibold bg-white/5 text-accent px-2 md:px-3 py-0.5 md:py-1 rounded-full border border-white/10"
									>
										{tech}
									</span>
								))}
							</div>
						</div>
					</div>
				</Reveal>
			))}
			{activeDemo && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
					onClick={() => setActiveDemo(null)}
				>
					<div
						className="relative w-[90%] max-w-4xl rounded-3xl overflow-hidden
                 border border-accent/30 bg-primary shadow-[0_0_60px_rgba(168,85,247,0.25)]"
						onClick={(e) => e.stopPropagation()}
					>
						<video
							src={activeDemo}
							controls
							autoPlay
							className="relative z-10 w-full h-full max-h-[70vh] object-contain bg-black"
						/>
					</div>
				</div>
			)}
		</div>
	);
};
