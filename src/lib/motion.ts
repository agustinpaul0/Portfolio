import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/* Every scene is optional: with "reduce motion" on, or on a very short screen (a phone on its side),
   the page is a plain, static document. */
export const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.innerHeight >= 540;
export const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/* Deterministic pseudo-random in [-1, 1], so letters scatter the same way on every render */
export const seeded = (i: number, salt = 1) => {
	const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
	return (x - Math.floor(x)) * 2 - 1;
};

export const useScene = (
	ref: RefObject<HTMLElement | null>,
	build: (root: HTMLElement) => void | (() => void)
) => {
	useLayoutEffect(() => {
		const root = ref.current;
		if (!motionOK || !root) return;
		const ctx = gsap.context(() => build(root), root);
		return () => ctx.revert();
		// Scenes are built once per mount; a language change remounts them.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
};

let lenis: Lenis | null = null;

export const startSmoothScroll = () => {
	if (!motionOK) return () => {};
	const instance: Lenis = new Lenis({
		lerp: 0.11,
		/* Turning back answers at once: whatever was left of the previous direction is dropped */
		virtualScroll: ({ deltaY }) => {
			const left = instance.targetScroll - instance.animatedScroll;
			if (instance.isScrolling === "smooth" && left * deltaY < 0) instance.targetScroll = instance.animatedScroll;
			return true;
		},
	});
	lenis = instance;
	const tick = (time: number) => instance.raf(time * 1000);
	instance.on("scroll", ScrollTrigger.update);
	gsap.ticker.add(tick);
	return () => {
		gsap.ticker.remove(tick);
		instance.destroy();
		lenis = null;
	};
};

export const lockScroll = (locked: boolean) => (locked ? lenis?.stop() : lenis?.start());

/* Moves the page at once and leaves every scrubbed animation exactly where it belongs */
export const jumpTo = (y: number) => {
	if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
	else window.scrollTo(0, y);
	ScrollTrigger.update();
	ScrollTrigger.getAll().forEach((trigger) => {
		if (typeof trigger.vars.scrub === "number") trigger.getTween()?.progress?.(1);
	});
};

export { gsap, ScrollTrigger };
