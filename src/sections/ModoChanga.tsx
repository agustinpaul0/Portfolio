import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { gsap, useScene } from "../lib/motion";
import { Magnetic } from "../components/Magnetic";
import { Roll } from "../components/Roll";

/* Two columns of phones that travel in opposite directions */
const COLUMNS = [[0, 3, 4], [2, 1]];

export const ModoChanga = () => {
	const { language, translation } = useLanguage();
	const { modochanga } = translation;
	const ref = useRef<HTMLElement>(null);
	const format = (n: number) => n.toLocaleString(language === "es" ? "es-AR" : "en-US");

	useScene(ref, (root) => {
		const timeline = gsap.timeline({
			defaults: { ease: "none" },
			scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.6 },
		});
		timeline
			.fromTo(".mc-frame", { clipPath: "inset(50% 42% 50% 42% round 28px)" }, { clipPath: "inset(26% 30% 26% 30% round 28px)", duration: 0.18 }, 0.04)
			.to(".mc-word-a", { x: () => -innerWidth * 0.62, duration: 0.3 }, 0.08)
			.to(".mc-word-b", { x: () => innerWidth * 0.62, duration: 0.3 }, 0.08)
			/* Explicit start: the browser shortens the computed inset() and the sides would not match */
			.fromTo(".mc-frame",
				{ clipPath: "inset(26% 30% 26% 30% round 28px)" },
				{ clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power1.inOut", duration: 0.2, immediateRender: false }, 0.22)
			.fromTo(".mc-column", { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.14 }, 0.2)
			.fromTo(".mc-column:first-child", { y: () => innerHeight * 0.7 }, { y: (_, el) => innerHeight * 0.92 - el.offsetHeight, duration: 0.8 }, 0.2)
			.fromTo(".mc-column:last-child", { y: (_, el) => innerHeight * 0.1 - el.offsetHeight * 0.6 }, { y: () => innerHeight * 0.08, duration: 0.8 }, 0.2)
			.fromTo(".mc-copy > *", { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: "power2.out", duration: 0.14, stagger: 0.035 }, 0.42);

		gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
			const end = Number(el.dataset.count);
			if (end < 2) return;
			const counter = { n: 0 };
			timeline.to(counter, {
				n: end,
				duration: 0.2,
				onUpdate: () => (el.textContent = format(Math.round(counter.n / 10) * 10)),
			}, 0.55);
		});
	});

	return (
		<section ref={ref} id="modochanga" data-section="modochanga" className="mc scene" style={{ "--len": 4.4 } as React.CSSProperties}>
			<div className="stage">
				<h2 className="mc-words display">
					<span className="sr-only">ModoChanga</span>
					<span className="mc-word-a" aria-hidden="true">Modo</span>
					<span className="mc-word-b" aria-hidden="true">Changa</span>
				</h2>
				<div className="mc-frame">
					<div className="mc-copy">
						<p className="mc-tagline">{modochanga.tagline}</p>
						<p className="mc-desc">{modochanga.desc}</p>
						<dl>
							{modochanga.stats.map((stat) => (
								<div key={stat.label}>
									<dd>{stat.prefix}<span data-count={stat.value}>{format(stat.value)}</span></dd>
									<dt>{stat.label}</dt>
								</div>
							))}
						</dl>
						<div>
							<Magnetic>
								<a className="btn btn-acid fill" href="https://modochanga.com" target="_blank" rel="noopener noreferrer"><Roll>{modochanga.visit}</Roll></a>
							</Magnetic>
						</div>
						<p className="mc-credit">{modochanga.credit}</p>
					</div>
					<div className="mc-phones">
						{COLUMNS.map((column, c) => (
							<div key={c} className="mc-column">
								{column.map((shot) => (
									<div key={shot} className="mc-phone" data-tilt>
										<img src={`/work/changa-${shot + 1}.webp`} alt={modochanga.shots[shot]} width="700" height="1425" loading="lazy" />
									</div>
								))}
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};
