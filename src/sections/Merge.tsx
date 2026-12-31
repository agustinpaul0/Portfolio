import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { burst } from "../lib/burst";
import { gsap, useScene } from "../lib/motion";
import { Chars } from "../components/Chars";

const IMPACT = 0.36;

/* Back end and front end crash into each other and the impact paints the whole screen */
export const Merge = () => {
	const { merge } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);

	useScene(ref, (root) => {
		let before = 0;
		gsap
			.timeline({
				defaults: { ease: "none" },
				scrollTrigger: { trigger: root, start: "top 50%", end: "bottom bottom", scrub: 0.5 },
				onUpdate() {
					const now = this.progress();
					if (before < IMPACT && now >= IMPACT) burst(innerWidth / 2, innerHeight / 2, 7);
					before = now;
				},
			})
			.fromTo(".merge-left", { xPercent: -101 }, { xPercent: 0, ease: "power2.in", duration: IMPACT }, 0)
			.fromTo(".merge-right", { xPercent: 101 }, { xPercent: 0, ease: "power2.in", duration: IMPACT }, 0)
			.to(".merge-left", { xPercent: -9, rotation: -4, ease: "power2.out", duration: 0.1 }, IMPACT)
			.to(".merge-right", { xPercent: 9, rotation: 4, ease: "power2.out", duration: 0.1 }, IMPACT)
			.fromTo(".merge-wave", { scale: 0 }, { scale: 1, ease: "power1.in", duration: 0.3, stagger: 0.075 }, IMPACT)
			.fromTo(".merge-result .char", { scale: 0, rotation: (i) => (i % 2 ? 60 : -60) }, {
				scale: 1, rotation: 0, ease: "back.out(2)", duration: 0.12, stagger: 0.012,
			}, IMPACT + 0.24)
			.to({}, { duration: 0.12 });
	});

	return (
		<section ref={ref} data-section="full-stack" className="merge scene" style={{ "--len": 2.7 } as React.CSSProperties}>
			<div className="stage">
				<div className="merge-band">
					<div className="merge-panel merge-left"><span>{merge.left}</span></div>
					<div className="merge-panel merge-right"><span>{merge.right}</span></div>
				</div>
				<div className="merge-waves" aria-hidden="true">
					{["bone", "forest", "green", "acid"].map((color) => (
						<i key={color} className="merge-wave" style={{ background: `var(--${color})` }} />
					))}
				</div>
				<p className="merge-result display" data-chars><Chars text={merge.result} /></p>
			</div>
		</section>
	);
};
