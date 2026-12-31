import { lazy, Suspense, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { gsap, motionOK, ScrollTrigger, useScene } from "../lib/motion";
import { openViewer } from "../lib/viewer";

const Ring = lazy(() => import("../components/Ring"));

const PHOTOS = [
	"bonuslife-1", "mario-2", "fia-1", "barberia-2", "agentes-2", "prestigio-2", "m2blocks-1",
	"panel-1", "barberia-1", "mario-3", "compilador-1", "prestigio-1", "bonuslife-2", "ml-1",
].map((name) => `/work/${name}.webp`);

export const Carousel = () => {
	const { projects } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);
	const progress = useRef(0);

	useScene(ref, (root) => {
		ScrollTrigger.create({ trigger: root, start: "top bottom", end: "bottom top", onUpdate: (self) => (progress.current = self.progress) });
		gsap.fromTo(".ring-word", { yPercent: 60, autoAlpha: 0 }, {
			yPercent: 0, autoAlpha: 1, ease: "power2.out", stagger: 0.08,
			scrollTrigger: { trigger: root, start: "top 40%", end: "top top", scrub: 0.6 },
		});
	});

	return (
		<section ref={ref} data-section="galeria" className="carousel scene" style={{ "--len": 2.8 } as React.CSSProperties}>
			<div className="stage">
				{motionOK && (
					<Suspense fallback={null}>
						<Ring photos={PHOTOS} progress={progress} label={projects.zoom}
							onPick={(index) => openViewer({ kind: "photos", images: PHOTOS, index, title: projects.title })} />
					</Suspense>
				)}
				<p className="ring-phrase">
					{projects.phrase.split(" ").map((word, i) => <span key={i}><span className="ring-word">{word}</span> </span>)}
				</p>
				{motionOK && <p className="ring-hint">{projects.drag}</p>}
			</div>
		</section>
	);
};
