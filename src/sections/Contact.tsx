import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { isTravelling, travel } from "../lib/curtain";
import { burst } from "../lib/burst";
import { clamp01, gsap, useScene } from "../lib/motion";
import { Aurora } from "../components/Aurora";
import { Chars } from "../components/Chars";
import { Magnetic } from "../components/Magnetic";
import { Roll } from "../components/Roll";

const EMAIL = "a.agustinpaul@gmail.com";
const TINT = gsap.utils.interpolate(["#edf3ea", "#edf3ea", "#d5f7a6", "#b8ff54"]);

const Clock = ({ label }: { label: string }) => {
	const [now, setNow] = useState(() => new Date());
	useEffect(() => {
		const id = setInterval(() => setNow(new Date()), 1000);
		return () => clearInterval(id);
	}, []);
	const time = now.toLocaleTimeString("es-AR", { timeZone: "America/Argentina/Buenos_Aires", hour12: false });
	return <span className="clock">{time} {label}</span>;
};

export const Contact = () => {
	const { hero, contact } = useLanguage().translation;
	const ref = useRef<HTMLElement>(null);
	const [copied, setCopied] = useState(false);
	const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

	/* A phrase writes itself along a wave with the camera on its last letter.
	   Its final dot drops, explodes, and the footer opens from that point. */
	useScene(ref, (root) => {
		const world = root.querySelector<HTMLElement>(".phrase")!;
		const letters = gsap.utils.toArray<HTMLElement>(".phrase i");
		let spots: { x: number; y: number; angle: number }[] = [];

		const layout = () => {
			const size = letters[0].offsetHeight;
			const height = Math.min(innerHeight * 0.26, size * 1.4);
			const length = size * 5.2;
			let x = 0;
			spots = letters.map((letter) => {
				const w = letter.offsetWidth;
				const slope = (height / length) * Math.PI * 2 * Math.cos((x / length) * Math.PI * 2);
				const angle = Math.atan(slope);
				const dx = Math.cos(angle) * w;
				const spot = { x: x + dx / 2, y: Math.sin(((x + dx / 2) / length) * Math.PI * 2) * height, angle };
				x += dx;
				return spot;
			});
		};
		const write = (p: number) => {
			const head = p * (letters.length + 1.5);
			const k = Math.min(letters.length - 1, Math.max(0, head - 1));
			const a = spots[Math.floor(k)];
			const b = spots[Math.ceil(k)];
			const f = k - Math.floor(k);
			world.style.transform = `translate3d(${innerWidth * 0.62 - (a.x + (b.x - a.x) * f)}px,${-(a.y + (b.y - a.y) * f) * 0.55}px,0)`;
			letters.forEach((letter, i) => {
				const shown = clamp01((head - i) / 1.5);
				const pop = shown * (1 + Math.sin(shown * Math.PI) * 0.45);
				const { x, y, angle } = spots[i];
				letter.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${angle}rad) scale(${pop})`;
				/* The newest letters carry the color; it cools down behind them */
				letter.style.color = TINT(clamp01(1 - (head - i) / 11));
			});
		};
		layout();
		write(0);

		const state = { p: 0 };
		let before = 0;
		const BLAST = 0.64;
		gsap
			.timeline({
				defaults: { ease: "none" },
				scrollTrigger: { trigger: root, start: "top 55%", end: "bottom bottom", scrub: 1.2, onRefresh: () => { layout(); write(state.p); } },
				onUpdate() {
					const now = this.time();
					if (before < BLAST && now >= BLAST && !isTravelling()) burst(innerWidth / 2, innerHeight * 0.82, 9);
					before = now;
				},
			})
			.to(state, { p: 1, duration: 0.5, onUpdate: () => write(state.p) }, 0)
			.fromTo(".dot", { scale: 0, x: () => innerWidth * 0.14, y: () => -innerHeight * 0.3 }, { scale: 1, duration: 0.03 }, 0.5)
			.to(".dot", { x: 0, duration: 0.11 }, 0.53)
			.to(".dot", { y: 0, ease: "bounce.out", duration: 0.11 }, 0.53)
			.to(".phrase", { autoAlpha: 0, duration: 0.08 }, 0.6)
			.fromTo(".blast", { scale: 0 }, { scale: 1, ease: "power2.in", duration: 0.13, stagger: 0.03 }, BLAST)
			.fromTo(".end-card", { clipPath: "circle(0% at 50% 82%)" }, { clipPath: "circle(125% at 50% 82%)", ease: "power2.in", duration: 0.16 }, BLAST + 0.1)
			.set([".blast", ".dot"], { autoAlpha: 0 }, BLAST + 0.27)
			.fromTo(".end-card", { inset: "0px", borderRadius: 0 }, { inset: "10px", borderRadius: 22, duration: 0.06 }, BLAST + 0.27)
			.fromTo(".end-title .char", { yPercent: 120, rotation: 25 }, { yPercent: 0, rotation: 0, ease: "back.out(1.7)", duration: 0.07, stagger: 0.006 }, BLAST + 0.17)
			.fromTo(".end-item", { y: 70, autoAlpha: 0 }, { y: 0, autoAlpha: 1, ease: "power2.out", duration: 0.07, stagger: 0.018 }, BLAST + 0.2)
			/* The last stretch changes nothing: a small scroll up must not take the form apart */
			.to({}, { duration: 0.15 });
	});

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
			setTimeout(() => setCopied(false), 1800);
		} catch {
			window.location.href = `mailto:${EMAIL}`;
		}
	};

	const submit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		setStatus("sending");
		try {
			const response = await fetch("https://formspree.io/f/xgovgbdr", {
				method: "POST",
				body: new FormData(form),
				headers: { Accept: "application/json" },
			});
			setStatus(response.ok ? "success" : "error");
			if (response.ok) {
				form.reset();
				burst(innerWidth / 2, innerHeight / 2, 8);
			}
		} catch {
			setStatus("error");
		}
	};

	return (
		<section ref={ref} data-section="contacto" className="contact scene" style={{ "--len": 9 } as React.CSSProperties}>
			<span id="contacto" className="contact-anchor" />
			<div className="stage">
				<p className="phrase-box">
					<span className="sr-only">{contact.phrase}.</span>
					<span className="phrase" aria-hidden="true">
						{[...contact.phrase].map((char, i) => <i key={i}>{char}</i>)}
					</span>
				</p>
				<div className="blasts" aria-hidden="true">
					<b className="dot" />
					{["green", "bone", "acid"].map((color) => <b key={color} className="blast" style={{ background: `var(--${color})` }} />)}
				</div>

				<div className="end-card">
					<Aurora />
					<div className="end-copy">
						<h2 className="end-title display" data-chars><Chars text={contact.title} /></h2>
						<p className="end-item">{contact.desc}</p>
						<div className="end-item">
							<button type="button" className="mail" onClick={copy} data-cursor={copied ? contact.copied : contact.copy}>
								<Roll>{copied ? contact.copied : EMAIL}</Roll>
							</button>
						</div>
						<p className="sr-only" role="status">{copied ? contact.copied : ""}</p>
					</div>
					<form className="end-item" onSubmit={submit}>
						<label><input required name="name" type="text" autoComplete="name" placeholder=" " /><span>{contact.name}</span></label>
						<label><input required name="email" type="email" autoComplete="email" placeholder=" " /><span>{contact.email}</span></label>
						<label><textarea required name="message" rows={3} placeholder=" " /><span>{contact.msg}</span></label>
						<div className="form-end">
							<Magnetic>
								<button className="btn btn-acid fill" type="submit" disabled={status === "sending"}>
									<Roll>{status === "sending" ? contact.sending : contact.send}</Roll>
								</button>
							</Magnetic>
							<p role="status">{status === "success" ? contact.success : status === "error" ? contact.error : ""}</p>
						</div>
					</form>
					<footer className="end-item">
						<nav>
							<a href="https://github.com/agustinpaul0" target="_blank" rel="noopener noreferrer"><Roll>GitHub</Roll></a>
							<a href="https://www.linkedin.com/in/agustinpaul/" target="_blank" rel="noopener noreferrer"><Roll>LinkedIn</Roll></a>
							<a href={hero.cvFile} download><Roll>CV</Roll></a>
						</nav>
						<Clock label={contact.clock} />
						<button type="button" className="again" onClick={(e) => burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 8)}><Roll>{contact.again}</Roll></button>
						<a href="#inicio" onClick={(e) => {
							e.preventDefault();
							travel("inicio", "Agustín Paul");
						}}><Roll>{contact.top}</Roll></a>
					</footer>
				</div>
			</div>
		</section>
	);
};
