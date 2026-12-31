import { gsap, glideTo, jumpTo, lockScroll, motionOK, ScrollTrigger } from "./motion";

/* The loading screen. It lives in index.html, so it covers the page before any script runs,
   and it closes again for every jump between sections. */
const KEY = "section";
const part = (name: string) => document.querySelector<HTMLElement>(`#curtain ${name}`)!;

let covered = motionOK;
let busy = false;
let started = false;
const waiting = new Set<() => void>();

export const isTravelling = () => busy || covered;

/* Entrances wait for the curtain, otherwise they would play behind it */
export const onReveal = (enter: () => void) => {
	if (covered) waiting.add(enter);
	else enter();
	return () => {
		waiting.delete(enter);
	};
};

let heroReady: () => void;
const hero = new Promise<void>((resolve) => (heroReady = resolve));
export const markHeroReady = () => heroReady();

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const frames = (n: number): Promise<void> =>
	n ? new Promise<void>((resolve) => requestAnimationFrame(() => resolve())).then(() => frames(n - 1)) : Promise.resolve();

const sections = () => [...document.querySelectorAll<HTMLElement>("[data-section]")];
const topOf = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

export const currentSection = () =>
	sections().filter((el) => topOf(el) <= window.scrollY + innerHeight * 0.45).at(-1)?.dataset.section ?? "inicio";

const goToStart = (id: string) => {
	ScrollTrigger.refresh();
	const el = sections().find((s) => s.dataset.section === id);
	jumpTo(el && id !== "inicio" ? Math.ceil(topOf(el)) : 0);
};

const reveal = () => {
	covered = false;
	waiting.forEach((enter) => enter());
	waiting.clear();
};

/* Whatever fails, the page is never left covered */
const finish = async (task: () => Promise<void>) => {
	busy = true;
	lockScroll(true);
	try {
		await task();
	} catch (error) {
		console.error(error);
		reveal();
		document.getElementById("curtain")!.style.visibility = "hidden";
	}
	lockScroll(false);
	busy = false;
};

const open = async () => {
	await frames(3);
	await new Promise<void>((resolve) => {
		gsap
			.timeline({ onComplete: resolve })
			.to(part(".curtain-mark"), { yPercent: -130, duration: 0.5, ease: "expo.in" })
			.to(part(".curtain-front"), { yPercent: -101, duration: 0.95, ease: "expo.inOut" }, 0.3)
			.to(part(".curtain-back"), { yPercent: -101, duration: 0.95, ease: "expo.inOut" }, 0.42)
			.add(reveal, 0.75);
	});
	document.getElementById("curtain")!.style.visibility = "hidden";
};

const close = async (label: string) => {
	covered = true;
	part(".curtain-label").textContent = label;
	gsap.killTweensOf("#curtain *");
	document.getElementById("curtain")!.style.visibility = "visible";
	await gsap
		.timeline()
		.set(part(".curtain-mark"), { yPercent: 130 })
		.fromTo(part(".curtain-back"), { yPercent: 101 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut" }, 0)
		.fromTo(part(".curtain-front"), { yPercent: 101 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut" }, 0.1)
		.to(part(".curtain-mark"), { yPercent: 0, duration: 0.55, ease: "expo.out" }, 0.5);
};

/* First load or refresh: opens at the start of the section where the visitor was,
   once fonts and the 3D piece are ready so that nothing stutters */
export const start = async () => {
	if (started) return;
	started = true;
	window.addEventListener("pagehide", () => sessionStorage.setItem(KEY, currentSection()));
	if (!motionOK) return;
	history.scrollRestoration = "manual";
	const saved = sessionStorage.getItem(KEY) ?? (location.hash.slice(1) || "inicio");
	await finish(async () => {
		await Promise.all([
			wait(700),
			Promise.race([wait(5000), Promise.all([document.fonts.ready, hero])]),
		]);
		goToStart(saved);
		await open();
	});
};

/* Goes to a section behind the curtain. `change` runs while the page is hidden.
   Returns false if another trip was already under way. */
export const travel = async (id: string, label: string, change?: () => void) => {
	if (!motionOK) {
		change?.();
		document.querySelector(`[data-section="${id}"]`)?.scrollIntoView();
		return true;
	}
	if (busy) return false;
	/* The contact scene is played for the visitor, so the form is there when it ends */
	const finale = id === "contacto" && !change;
	const end = () => document.documentElement.scrollHeight - innerHeight;
	await finish(async () => {
		await close(label);
		if (change) {
			change();
			await frames(2);
		}
		goToStart(id);
		if (finale) jumpTo(end() - innerHeight * 1.5);
		await wait(150);
		await open();
	});
	if (finale) glideTo(end(), 2.6);
	return true;
};
