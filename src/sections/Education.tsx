import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { gsap, useScene } from "../lib/motion";
import { Chars } from "../components/Chars";

/* Full-size cards that pile up on top of each other */
export const Education = () => {
	const { education } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);

	useScene(ref, () => {
		gsap.from(".edu-title .char", {
			yPercent: 110, rotation: 14, duration: 1, ease: "expo.out", stagger: 0.03,
			scrollTrigger: { trigger: ".edu-title", start: "top 85%" },
		});
		const cards = gsap.utils.toArray<HTMLElement>(".edu-card");
		cards.forEach((card, i) => {
			const figure = card.querySelector(".edu-figure");
			gsap.fromTo(figure, { yPercent: 70, scale: 0.6, autoAlpha: 0 }, { yPercent: 0, scale: 1, autoAlpha: 1, ease: "power2.out", scrollTrigger: { trigger: card, start: "top 80%", end: "top 25%", scrub: 0.6 } });
			const next = cards[i + 1];
			if (next) gsap.to(card.firstElementChild, { scale: 0.93, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true } });
		});
	});

	return (
		<section ref={ref} id="formacion" data-section="formacion" className="edu">
			<h2 className="edu-title display" data-chars><Chars text={education.title} /></h2>
			<ol>
				{education.items.map((item, i) => (
					<li key={item.title} className="edu-card" style={{ "--i": i } as React.CSSProperties}>
						<div className={`edu-inner tone-e${i}`}>
							<div className="edu-text">
								<p className="edu-period">{item.period}</p>
								<h3>{item.title}</h3>
								<p className="edu-place">{item.place}</p>
								<p className="edu-desc">{item.desc}</p>
							</div>
							<p className="edu-figure">
								<strong data-chars><Chars text={item.figure} /></strong>
								<span>{item.figureLabel}</span>
							</p>
						</div>
					</li>
				))}
			</ol>
		</section>
	);
};
