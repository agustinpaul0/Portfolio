import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { techGroups } from "../data/stack";
import { gsap, useScene } from "../lib/motion";
import { Chars } from "../components/Chars";

/* Each group is a full screen with its own color. The deck folds, and the next color grows out of it.
   Only transforms move here, and only the visible layers exist for the browser, so it stays smooth. */
export const Stack = () => {
	const { stack } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);

	useScene(ref, (root) => {
		const timeline = gsap.timeline({
			defaults: { ease: "sine.inOut" },
			scrollTrigger: { trigger: root, start: "top 60%", end: "bottom bottom", scrub: 1.4 },
		});
		const layers = gsap.utils.toArray<HTMLElement>(".layer");
		const wide = innerWidth > 800;

		layers.forEach((layer, g) => {
			const cards = [...layer.querySelectorAll<HTMLElement>(".card")];
			const letters = layer.querySelectorAll(".layer-name .char");
			const middle = (cards.length - 1) / 2;
			const { offsetWidth: w, offsetHeight: h } = cards[0];
			const spread = (innerWidth * 0.93 - w * 1.15) / (cards.length - 1);
			const fan = {
				x: (i: number) => (wide ? (i - middle) * spread : ((i % 2) - 0.5) * (w + 10)),
				y: (i: number) => (wide ? (i - middle) ** 2 * innerWidth * 0.0028 : (Math.floor(i / 2) - 1.5) * (h + 10)),
				rotation: (i: number) => (wide ? (i - middle) * 2.8 : 0),
			};
			const deck = { x: 0, y: 0, rotation: (i: number) => (i - middle) * 1.6 };
			gsap.set(cards, { xPercent: -50, yPercent: -50 });

			const at = timeline.duration();
			if (g === 0) {
				timeline.fromTo(cards, { ...deck, y: innerHeight * 0.8 }, { ...deck, duration: 1.2, stagger: 0.03, ease: "power2.out" }, 0);
			} else {
				const start = at - 0.25;
				timeline
					.fromTo(layer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.001 }, start)
					.fromTo(layer.querySelector(".layer-color"), { scale: 0 }, { scale: 1, duration: 1.5, ease: "power1.in" }, start)
					.fromTo(cards, { ...deck, scale: 0.35 }, { ...deck, scale: 1, duration: 1.3, ease: "power2.out" }, start)
					.to(layers[g - 1], { autoAlpha: 0, duration: 0.001 }, start + 1.5);
			}
			timeline
				.fromTo(letters, { yPercent: 130, rotation: 12 }, { yPercent: 0, rotation: 0, duration: 0.9, stagger: 0.03, ease: "power3.out" }, g ? at + 0.85 : 0.4)
				/* Every card opens at once, like a hand of cards */
				.to(cards, { ...fan, duration: 1.9 }, g ? at + 1 : 1)
				.to({}, { duration: 0.9 });
			if (g < layers.length - 1) timeline.to(cards, { ...deck, duration: 1.7 });
		});
	});

	return (
		<section ref={ref} id="stack" data-section="stack" className="stack scene" style={{ "--len": 16 } as React.CSSProperties}>
			<h2 className="sr-only">{stack.title}</h2>
			<div className="stage">
				{techGroups.map((group, g) => (
					<div key={g} className={`layer layer-${g}`}>
						<i className="layer-color" aria-hidden="true" />
						<h3 className="layer-name display" data-chars><Chars text={stack.groups[g]} /></h3>
						<ul className="fan">
							{group.map(({ name, Icon }, i) => (
								<li key={name} className="card">
									<div className={`card-face tone-${(i + g) % 4}`} data-tilt>
										<Icon aria-hidden="true" />
										<strong>{name}</strong>
									</div>
								</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</section>
	);
};
