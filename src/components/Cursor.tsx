import { useEffect, useRef } from "react";
import { finePointer, gsap, motionOK } from "../lib/motion";

/* Label that follows the pointer over anything with data-cursor="text" */
export const Cursor = () => {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el || !motionOK || !finePointer) return;
		gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
		const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
		const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
		const tilt = gsap.quickTo(el, "rotation", { duration: 0.5, ease: "power3" });
		let label = "";
		let rest = 0;
		let last = { x: -1, y: -1 };
		const show = (target: Element | null) => {
			const next = target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
			if (next === label) return;
			label = next;
			if (next) el.textContent = next;
			gsap.to(el, { scale: next ? 1 : 0, duration: 0.35, ease: next ? "back.out(2)" : "power2.in", overwrite: "auto" });
		};
		/* The page also moves under a still pointer */
		const onScroll = () => {
			if (label) show(document.elementFromPoint(last.x, last.y));
		};
		const onMove = (e: PointerEvent) => {
			x(e.clientX);
			y(e.clientY + 52);
			last = { x: e.clientX, y: e.clientY };
			tilt(gsap.utils.clamp(-16, 16, e.movementX * 1.2));
			clearTimeout(rest);
			rest = window.setTimeout(() => tilt(0), 80);
			show(e.target as Element);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("pointermove", onMove, { passive: true });
		return () => {
			clearTimeout(rest);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("pointermove", onMove);
		};
	}, []);

	return <div ref={ref} className="cursor" aria-hidden="true" />;
};
