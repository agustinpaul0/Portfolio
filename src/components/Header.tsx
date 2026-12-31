import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { useLanguage } from "../context/LanguageContext";
import type { Language } from "../data/content";
import { currentSection, isTravelling, travel } from "../lib/curtain";
import { lockScroll, ScrollTrigger } from "../lib/motion";
import { Logo } from "./Logo";
import { Roll } from "./Roll";

const LANGUAGES: Language[] = ["es", "en"];

export const Header = ({ build }: { build: number }) => {
	const { language, setLanguage, translation } = useLanguage();
	const { nav } = translation;
	const [hidden, setHidden] = useState(false);
	const [active, setActive] = useState("");
	const [open, setOpen] = useState(false);

	const links = [
		["recorrido", nav.journey],
		["formacion", nav.education],
		["modochanga", nav.modochanga],
		["proyectos", nav.projects],
		["stack", nav.stack],
		["contacto", nav.contact],
	] as const;

	useEffect(() => {
		/* The bar only reacts to a decided movement: a finger trembles, and phones bounce at the edges.
		   It takes longer to come back, so a small step up inside a scene does not bring it in */
		let turn = window.scrollY;
		let down = false;
		const page = ScrollTrigger.create({
			start: 0,
			end: "max",
			onUpdate: (self) => {
				const y = Math.min(Math.max(self.scroll(), 0), self.end);
				if (down ? y > turn : y < turn) turn = y;
				else if (Math.abs(y - turn) > (down ? 140 : 48)) {
					down = !down;
					turn = y;
				}
				setHidden(!isTravelling() && down && y > innerHeight * 0.5);
			},
		});
		const sections = links.map(([id]) =>
			ScrollTrigger.create({
				trigger: `[data-section="${id}"]`,
				start: "top 50%",
				end: "bottom 50%",
				onToggle: (self) => setActive((prev) => (self.isActive ? id : prev === id ? "" : prev)),
			})
		);
		return () => [page, ...sections].forEach((t) => t.kill());
		// Section ids are fixed; the page remounts its sections when the language changes
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [language, build]);

	/* The phone menu holds the page still while it is open */
	useEffect(() => {
		if (!open) return;
		const wide = window.matchMedia("(min-width: 801px)");
		const close = () => setOpen(false);
		const onKey = (e: KeyboardEvent) => {
			if (e.key !== "Escape") return;
			close();
			document.querySelector<HTMLElement>(".burger")?.focus();
		};
		lockScroll(true);
		window.addEventListener("keydown", onKey);
		wide.addEventListener("change", close);
		return () => {
			lockScroll(false);
			window.removeEventListener("keydown", onKey);
			wide.removeEventListener("change", close);
		};
	}, [open]);

	/* Closed before travelling, because the trip locks the scroll by itself */
	const go = (id: string, label: string) => (e: React.MouseEvent) => {
		e.preventDefault();
		flushSync(() => setOpen(false));
		travel(id, label);
	};
	const speak = (lang: Language) => {
		if (lang === language) return;
		flushSync(() => setOpen(false));
		travel(currentSection(), lang === "es" ? "Español" : "English", () => flushSync(() => setLanguage(lang)));
	};

	const langs = (
		<span className="langs">
			{LANGUAGES.map((lang) => (
				<button key={lang} type="button" aria-pressed={language === lang} onClick={() => speak(lang)}>
					{lang}
				</button>
			))}
		</span>
	);

	return (
		<>
		<header className={`header ${hidden && !open ? "is-hidden" : ""}`}>
			<a href="#inicio" className="header-logo" aria-label="Agustín Paul" onClick={go("inicio", "Agustín Paul")}><Logo /></a>
			<nav className="pill pill-wide">
				{links.map(([id, label]) => (
					<a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} aria-current={active === id || undefined} onClick={go(id, label)}>
						<Roll>{label}</Roll>
					</a>
				))}
				{langs}
			</nav>
			<div className="pill pill-small">
				{langs}
				<button type="button" className="burger" aria-expanded={open} aria-controls="menu" aria-label={open ? nav.close : nav.menu} onClick={() => setOpen(!open)}>
					<i /><i />
				</button>
			</div>
		</header>
		<nav id="menu" className={`menu ${open ? "is-open" : ""}`} inert={!open} data-lenis-prevent>
			{links.map(([id, label], i) => (
				<a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} aria-current={active === id || undefined} style={{ "--i": i } as React.CSSProperties} onClick={go(id, label)}>
					<span>{label}</span>
				</a>
			))}
		</nav>
		</>
	);
};
