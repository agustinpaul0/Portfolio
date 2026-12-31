import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { clamp01, gsap, ScrollTrigger, seeded, useScene } from "../lib/motion";
import { Chars } from "../components/Chars";

/* One giant line that crosses the screen; its letters come in loose and settle as they reach the middle */
export const Manifesto = () => {
	const { manifesto } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);

	useScene(ref, (root) => {
		const track = root.querySelector<HTMLElement>(".manifesto-track");
		if (!track) return;
		const chars = gsap.utils.toArray<HTMLElement>(".char");
		let offsets: number[] = [];
		let distance = 0;

		const measure = () => {
			offsets = chars.map((c) => c.offsetLeft);
			distance = track.scrollWidth;
		};
		const place = (p: number) => {
			const width = innerWidth;
			const x = width * 0.9 - p * (distance + width * 0.75);
			track.style.transform = `translate3d(${x}px,0,0)`;
			const size = chars[0].offsetHeight;
			chars.forEach((char, i) => {
				const loose = clamp01((offsets[i] + x - width * 0.45) / (width * 0.5)) ** 1.6;
				char.style.transform = loose
					? `translateY(${seeded(i) * size * 1.1 * loose}px) rotate(${seeded(i, 3) * 55 * loose}deg)`
					: "none";
			});
		};
		measure();
		place(0);
		const state = { p: 0 };
		gsap.to(state, {
			p: 1,
			ease: "none",
			onUpdate: () => place(state.p),
			scrollTrigger: { trigger: root, start: "top 40%", end: "bottom bottom", scrub: 0.5 },
		});
		const refresh = () => {
			measure();
			place(state.p);
		};
		ScrollTrigger.addEventListener("refresh", refresh);
		return () => ScrollTrigger.removeEventListener("refresh", refresh);
	});

	return (
		<section ref={ref} id="manifiesto" data-section="manifiesto" className="manifesto scene acid" style={{ "--len": 2.3 } as React.CSSProperties}>
			<div className="stage">
				<p className="manifesto-track" data-chars>
					<Chars text={manifesto} />
				</p>
			</div>
		</section>
	);
};
