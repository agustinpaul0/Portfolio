import { useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { techGroups } from "../data/stack";
import { gsap, useScene } from "../lib/motion";
import { Chars } from "../components/Chars";

/* Each group is a full screen with its own color. The deck folds, turns over as the next group,
   and the next color grows from behind it.
   Only transforms move here, and only the visible layers exist for the browser, so it stays smooth. */
export const Stack = () => {
	const { stack } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);

	useScene(ref, (root) => {
		const spans: [number, number][] = [];
		const timeline = gsap.timeline({
			defaults: { ease: "sine.inOut" },
			scrollTrigger: { trigger: root, start: "top 60%", end: "bottom bottom", scrub: 1.4 },
			onUpdate() {
				const now = this.time();
				layers.forEach((layer, g) => layer.classList.toggle("is-open", now >= spans[g][0] && now <= spans[g][1]));
			},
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
			gsap.set(cards, { xPercent: -50, yPercent: -50, transformPerspective: 1100 });

			const at = timeline.duration();
			if (g === 0) {
				timeline.fromTo(cards, { ...deck, y: innerHeight * 0.8 }, { ...deck, duration: 1.2, stagger: 0.03, ease: "power2.out" }, 0);
			} else {
				/* The previous deck is edge-on at this instant, so the swap cannot be seen */
				timeline
					.set(layers[g - 1].querySelector(".fan"), { autoAlpha: 0 }, at)
					.fromTo(layer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.001 }, at)
					.fromTo(layer.querySelector(".layer-color"), { scale: 0 }, { scale: 3, duration: 1.6, ease: "power1.in" }, at)
					.fromTo(cards, { ...deck, rotationY: -90 }, { rotationY: 0, duration: 0.9, ease: "sine.out" }, at)
					.set(layers[g - 1], { autoAlpha: 0 }, at + 1.6);
			}
			const open = g ? at + 0.15 : 1;
			const opened = open + 2.1;
			timeline
				.fromTo(letters, { yPercent: 130, rotation: 12 }, { yPercent: 0, rotation: 0, duration: 0.9, stagger: 0.03, ease: "power3.out" }, g ? at + 0.95 : 0.4)
				/* Every card opens at once, like a hand of cards */
				.to(cards, { ...fan, duration: 2.1 }, open)
				.to({}, { duration: 0.9 }, opened);
			const closing = opened + 0.9;
			/* Cards answer to the pointer only while the hand is open: otherwise they jump as they pass under it */
			spans.push([opened - 0.5, g < layers.length - 1 ? closing + 0.1 : Infinity]);
			if (g < layers.length - 1) {
				timeline
					.to(cards, { ...deck, duration: 2 }, closing)
					.to(cards, { rotationY: 90, duration: 0.9, ease: "sine.in" }, closing + 1.25);
			}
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
