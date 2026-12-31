import { useEffect, useRef } from "react";
import type { JourneyRow } from "../data/content";
import { finePointer, gsap, motionOK } from "../lib/motion";

/* Photo of the project that follows the pointer over the list of experiences */
export const Peek = ({ rows, active }: { rows: JourneyRow[]; active: number }) => {
	const ref = useRef<HTMLDivElement>(null);
	const enabled = motionOK && finePointer;

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const x = gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" });
		const y = gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" });
		const tilt = gsap.quickTo(el, "rotation", { duration: 0.9, ease: "power3" });
		const onMove = (e: PointerEvent) => {
			/* It drifts with the pointer inside the gap between the title and the place, so it covers neither */
			x(innerWidth * (0.52 + (e.clientX / innerWidth) * 0.03));
			y(gsap.utils.clamp(24, innerHeight - el.offsetHeight - 24, e.clientY - el.offsetHeight / 2));
			tilt(gsap.utils.clamp(-7, 7, e.movementX * 0.5));
		};
		window.addEventListener("pointermove", onMove, { passive: true });
		return () => {
			window.removeEventListener("pointermove", onMove);
			gsap.killTweensOf(el);
		};
	}, []);

	if (!enabled) return null;
	return (
		<div ref={ref} className={`peek ${active >= 0 ? "is-shown" : ""}`} aria-hidden="true">
			<div>
				{rows.map((row, i) => (
					<div key={row.place} className={`peek-item peek-${i} ${i === active ? "is-active" : i < active ? "is-above" : ""}`}>
						{row.photo ? <img src={row.photo} alt="" /> : <strong>{row.place}</strong>}
					</div>
				))}
			</div>
		</div>
	);
};
