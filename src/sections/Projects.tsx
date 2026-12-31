import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import type { Project } from "../data/content";
import { gsap, useScene } from "../lib/motion";
import { openViewer } from "../lib/viewer";
import { Chars } from "../components/Chars";
import { Magnetic } from "../components/Magnetic";
import { Roll } from "../components/Roll";
import { Tags } from "../components/Tags";

/* Every photo of the project at once: one large and the rest in a row below it */
const Photos = ({ project }: { project: Project }) => {
	const { projects } = useLanguage().translation;
	const { images, title, ratio } = project;
	return (
		<div className={`photos photos-${images.length}`} style={{ "--ratio": ratio ?? 16 / 9 } as React.CSSProperties}>
			{images.map((src, index) => (
				<button
					key={src}
					type="button"
					className="photo"
					data-cursor={projects.zoom}
					aria-label={`${projects.zoom}: ${title}, ${projects.photo} ${index + 1}`}
					onClick={() => openViewer({ kind: "photos", images, index, title })}
				>
					<img src={src} alt="" loading="lazy" draggable={false} />
				</button>
			))}
		</div>
	);
};

export const Projects = () => {
	const { projects } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);

	useScene(ref, () => {
		/* Phones need the real height of each project to know where it has to stop */
		const sizes = new ResizeObserver((entries) => {
			for (const { target } of entries) (target as HTMLElement).style.setProperty("--h", `${(target as HTMLElement).offsetHeight}px`);
		});
		gsap.utils.toArray<HTMLElement>(".pj-pin").forEach((pin) => sizes.observe(pin));
		gsap.from(".pj-title .char", {
			yPercent: 120, rotation: 12, duration: 1, ease: "expo.out", stagger: 0.03,
			scrollTrigger: { trigger: ".pj-title", start: "top 85%" },
		});
		gsap.utils.toArray<HTMLElement>(".pj-item").forEach((item) => {
			gsap
				.timeline({ scrollTrigger: { trigger: item, start: "top 55%" } })
				.fromTo(item.querySelectorAll(".photo"),
					{ clipPath: "inset(100% 0% 0% 0% round 18px)", y: 70 },
					{ clipPath: "inset(0% 0% 0% 0% round 18px)", y: 0, duration: 1.5, ease: "expo.inOut", stagger: 0.16, clearProps: "clipPath,transform" }, 0)
				.from(item.querySelectorAll(".pj-copy > *"), { autoAlpha: 0, y: 50, duration: 1.2, ease: "expo.out", stagger: 0.1 }, 0.5);
			gsap.fromTo(item.querySelector(".pj-line i"), { scaleX: 0 }, {
				scaleX: 1, ease: "none", scrollTrigger: { trigger: item, start: "top top", end: "bottom bottom", scrub: 0.6 },
			});
		});
		return () => sizes.disconnect();
	});

	return (
		<section ref={ref} id="proyectos" data-section="proyectos" className="projects">
			<h2 className="pj-title display" data-chars><Chars text={projects.title} /></h2>
			<ol>
				{projects.items.map((project) => (
					<li key={project.id} className="pj-item">
						<div className="pj-pin">
						<Photos project={project} />
						<div className="pj-copy">
							<h3 data-chars><Chars text={project.title} /></h3>
							<p>{project.desc}</p>
							<Tags list={project.tech} />
							<span className="pj-line" aria-hidden="true"><i /></span>
							{(project.site || project.repo || project.demo) && (
								<div className="pj-actions">
									{project.site && (
										<Magnetic>
											<a className="btn btn-acid fill" href={project.site} target="_blank" rel="noopener noreferrer"><Roll>{projects.site}</Roll></a>
										</Magnetic>
									)}
									{project.repo && (
										<Magnetic>
											<a className="btn btn-acid fill" href={project.repo} target="_blank" rel="noopener noreferrer"><Roll>{projects.repo}</Roll></a>
										</Magnetic>
									)}
									{project.demo && (
										<Magnetic>
											<button type="button" className="btn btn-line fill" onClick={() => openViewer({ kind: "video", src: project.demo!, title: project.title })}><Roll>{projects.demo}</Roll></button>
										</Magnetic>
									)}
								</div>
							)}
						</div>
						</div>
					</li>
				))}
			</ol>
		</section>
	);
};
