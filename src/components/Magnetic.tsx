import { useEffect, useRef, type ReactNode } from "react";
import { finePointer, gsap, motionOK } from "../lib/motion";

/* Pulls its content towards the pointer and lets it spring back */
export const Magnetic = ({ children }: { children: ReactNode }) => {
	const ref = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el || !motionOK || !finePointer) return;
		const onMove = (e: PointerEvent) => {
			const r = el.getBoundingClientRect();
			gsap.to(el, {
				x: (e.clientX - r.left - r.width / 2) * 0.28,
				y: (e.clientY - r.top - r.height / 2) * 0.38,
				duration: 0.4,
				ease: "power3.out",
			});
		};
		const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,0.35)" });
		el.addEventListener("pointermove", onMove);
		el.addEventListener("pointerleave", onLeave);
		return () => {
			el.removeEventListener("pointermove", onMove);
			el.removeEventListener("pointerleave", onLeave);
			gsap.killTweensOf(el);
		};
	}, []);

	return (
		<span ref={ref} className="magnetic">
			{children}
		</span>
	);
};
