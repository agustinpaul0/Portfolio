import { useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import type { JourneyRow } from "../data/content";
import { gsap, ScrollTrigger, seeded, useScene } from "../lib/motion";
import { Chars } from "../components/Chars";
import { Peek } from "../components/Peek";
import { Tags } from "../components/Tags";

const Row = ({ row, startOpen, onHover }: { row: JourneyRow; startOpen: boolean; onHover: (over: boolean) => void }) => {
	const [open, setOpen] = useState(startOpen);
	return (
		<li className={`row ${open ? "is-open" : ""}`} onTransitionEnd={(e) => {
			if (e.propertyName === "grid-template-rows") ScrollTrigger.refresh();
		}}>
			<h3>
				<button type="button" className="row-head" aria-expanded={open} onClick={() => setOpen(!open)}
					onPointerEnter={(e) => {
						/* The color comes in from the side where the pointer enters */
						const r = e.currentTarget.getBoundingClientRect();
						e.currentTarget.style.setProperty("--from", e.clientY < r.top + r.height / 2 ? "0%" : "100%");
						onHover(true);
					}}
					onPointerLeave={() => onHover(false)}>
					<span className="row-period mono">{row.period}</span>
					<span className="row-title">{row.title}</span>
					<span className="row-place">{row.place}</span>
					<span className="row-sign" aria-hidden="true" />
				</button>
			</h3>
			<div className="row-body" inert={!open}>
				<div>
					<p>{row.desc}</p>
					{row.tech && <Tags list={row.tech} />}
				</div>
			</div>
		</li>
	);
};

export const Journey = () => {
	const { journey } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);
	const [hovered, setHovered] = useState(-1);

	useScene(ref, () => {
		gsap.fromTo(".journey-title .char", {
			x: (i) => seeded(i) * innerWidth * 0.32,
			y: (i) => seeded(i, 4) * innerHeight * 0.55,
			rotation: (i) => seeded(i, 5) * 90,
		}, {
			x: 0,
			y: 0,
			rotation: 0,
			ease: "power2.out",
			stagger: 0.02,
			scrollTrigger: { trigger: ".journey-title", start: "top bottom", end: "center 45%", scrub: 0.6 },
		});
		gsap.utils.toArray<HTMLElement>(".row").forEach((row) => {
			gsap
				.timeline({ scrollTrigger: { trigger: row, start: "top 90%" } })
				.from(row, { "--line": 0, duration: 1.1, ease: "power3.inOut" })
				.from(row.querySelectorAll(".row-head > :not(.row-sign)"), { y: 46, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 }, 0.15);
		});
	});

	return (
		<section ref={ref} id="recorrido" data-section="recorrido" className="journey">
			<h2 className="journey-title display" data-chars><Chars text={journey.title} /></h2>
			<div className="wrap">
				<Peek rows={journey.experience} active={hovered} />
				<ul>{journey.experience.map((row, i) => <Row key={row.place} row={row} startOpen={i === 0} onHover={(over) => setHovered((prev) => (over ? i : prev === i ? -1 : prev))} />)}</ul>
			</div>
		</section>
	);
};
