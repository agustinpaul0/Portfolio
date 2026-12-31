import { lazy, Suspense, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";
import { onReveal } from "../lib/curtain";
import { gsap, seeded, useScene } from "../lib/motion";
import { Aurora } from "../components/Aurora";
import { Chars } from "../components/Chars";
import { Magnetic } from "../components/Magnetic";
import { Roll } from "../components/Roll";

const Monogram = lazy(() => import("../components/Monogram"));

export const Hero = () => {
	const { hero } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);
	const progress = useRef(0);

	useScene(ref, (root) => {
		const chars = gsap.utils.toArray<HTMLElement>(".hero-name .char");
		const entrance = gsap.from(chars, {
			yPercent: 130,
			rotation: (i) => seeded(i) * 25,
			duration: 1.2,
			ease: "expo.out",
			stagger: 0.035,
			paused: true,
		});
		const cancel = onReveal(() => entrance.play());

		gsap
			.timeline({
				defaults: { ease: "none" },
				scrollTrigger: {
					trigger: root,
					start: "top top",
					end: "bottom bottom",
					scrub: 0.6,
					onUpdate: (self) => (progress.current = self.progress),
				},
			})
			.to(".hero-foot", { autoAlpha: 0, y: 30, duration: 0.08 }, 0)
			.to(".hero-letter", {
				y: () => innerHeight * 1.1,
				rotation: (i) => seeded(i, 2) * 70,
				ease: "power2.in",
				duration: 0.3,
				stagger: { each: 0.012, from: "random" },
			}, 0.02)
			.fromTo(".hero-left", { x: () => -innerWidth }, { x: 0, ease: "power3.out", duration: 0.24 }, 0.36)
			.fromTo(".hero-right", { x: () => innerWidth }, { x: 0, ease: "power3.out", duration: 0.24 }, 0.42)
			.to(".hero-left", { x: () => innerWidth * 0.06, duration: 0.2 }, 0.62)
			.to(".hero-right", { x: () => -innerWidth * 0.06, duration: 0.2 }, 0.62)
			.to(".hero-frame", { scale: 0.92, borderRadius: 44, duration: 0.18 }, 0.82);
		return cancel;
	});

	/* Two wrappers per letter: the entrance moves the inner one, the scroll moves the outer one */
	const line = (text: string) => (
		<span className="hero-line">
			{[...text].map((char, i) => (
				<span key={i} className="hero-letter">
					<span className="char">{char}</span>
				</span>
			))}
		</span>
	);

	return (
		<section ref={ref} id="inicio" data-section="inicio" className="hero scene" style={{ "--len": 3.2 } as React.CSSProperties}>
			<div className="stage">
				<div className="hero-frame">
					<Aurora progress={progress} />
					<Suspense fallback={null}>
						<Monogram progress={progress} />
					</Suspense>
					<h1 className="hero-name">
						<span className="sr-only">Agustín Paul, {hero.left} {hero.right}</span>
						<span aria-hidden="true" data-chars>
							{line("AGUSTÍN")}
							<span className="hero-second">
								{line("PAUL")}
								<span className="ap-spot" />
							</span>
						</span>
					</h1>
					<p className="hero-roles" aria-hidden="true">
						<Chars className="hero-left" text={hero.left} />
						<Chars className="hero-right" text={hero.right} />
					</p>
					<div className="hero-foot">
						<p>{hero.intro}</p>
						<span className="hero-scroll" aria-hidden="true">{hero.scroll}</span>
						<Magnetic>
							<a className="btn fill" href={hero.cvFile} download><Roll>{hero.cv}</Roll></a>
						</Magnetic>
					</div>
				</div>
			</div>
		</section>
	);
};
