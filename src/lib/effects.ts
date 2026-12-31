import { burst } from "./burst";
import { finePointer, motionOK } from "./motion";

/* Page-wide interactions, delegated so that any element can opt in from the markup:
   data-chars   letters part around the pointer
   data-tilt    leans in 3D towards the pointer
   .fill        color fills in from the point where the pointer enters
   buttons and links burst on click */
export const startEffects = () => {
	if (!motionOK) return () => {};
	let lettered: Element | null = null;
	let tilted: HTMLElement | null = null;

	const restLetters = () => {
		lettered?.querySelectorAll<HTMLElement>(".char").forEach((c) => {
			c.style.translate = "";
			c.style.scale = "";
			c.style.color = "";
		});
		lettered = null;
	};
	const restTilt = () => {
		tilted?.style.removeProperty("--rx");
		tilted?.style.removeProperty("--ry");
		tilted = null;
	};

	const onMove = (e: PointerEvent) => {
		const target = e.target as Element;

		const word = target.closest("[data-chars]");
		if (word !== lettered) restLetters();
		if (word) {
			lettered = word;
			const reach = Math.max(90, word.querySelector<HTMLElement>(".char")!.offsetHeight * 0.9);
			word.querySelectorAll<HTMLElement>(".char").forEach((char) => {
				const r = char.getBoundingClientRect();
				const [sx = 0, sy = 0] = (char.style.translate || "0 0").split(" ").map(parseFloat);
				const dx = r.left + r.width / 2 - sx * 0.8 - e.clientX;
				const dy = r.top + r.height / 2 - sy * 0.8 - e.clientY;
				const near = Math.max(0, 1 - Math.hypot(dx, dy * 0.7) / reach);
				char.style.translate = near ? `${Math.sign(dx) * near * r.width * 0.3}px ${-near * r.height * 0.14}px` : "";
				char.style.scale = near ? String(1 + near * 0.12) : "";
				char.style.color = near > 0.45 ? "var(--hot)" : "";
			});
		}

		const card = target.closest<HTMLElement>("[data-tilt]");
		if (card !== tilted) restTilt();
		if (card) {
			tilted = card;
			const r = card.getBoundingClientRect();
			const px = (e.clientX - r.left) / r.width;
			const py = (e.clientY - r.top) / r.height;
			card.style.setProperty("--ry", `${(px - 0.5) * 16}deg`);
			card.style.setProperty("--rx", `${(0.5 - py) * 12}deg`);
			card.style.setProperty("--mx", `${px * 100}%`);
			card.style.setProperty("--my", `${py * 100}%`);
		}
	};

	const onCross = (e: PointerEvent) => {
		const el = (e.target as Element).closest<HTMLElement>(".fill");
		if (!el || el.contains(e.relatedTarget as Node | null)) return;
		const r = el.getBoundingClientRect();
		el.style.setProperty("--x", `${e.clientX - r.left}px`);
		el.style.setProperty("--y", `${e.clientY - r.top}px`);
	};

	const onClick = (e: MouseEvent) => {
		/* detail is 0 when the click comes from the keyboard */
		if (e.detail && (e.target as Element).closest("a, button")) burst(e.clientX, e.clientY, 1);
	};

	document.addEventListener("click", onClick);
	if (finePointer) {
		document.addEventListener("pointermove", onMove, { passive: true });
		document.addEventListener("pointerover", onCross, { passive: true });
		document.addEventListener("pointerout", onCross, { passive: true });
	}
	return () => {
		document.removeEventListener("click", onClick);
		document.removeEventListener("pointermove", onMove);
		document.removeEventListener("pointerover", onCross);
		document.removeEventListener("pointerout", onCross);
	};
};
