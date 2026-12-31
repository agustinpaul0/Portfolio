import { useRef, useState } from "react";
import { clamp01 } from "../lib/motion";

interface Props {
	src: string;
	alt: string;
	label: string;
	onStep: (by: number) => void;
	onClose: () => void;
}

const MAX = 5;

/* With a mouse, a click zooms into that point and moving looks around.
   With fingers: pinch or tap to zoom, drag to look around, and swipe to change the photo. */
export const ViewerPhoto = ({ src, alt, label, onStep, onClose }: Props) => {
	const box = useRef<HTMLButtonElement>(null);
	const img = useRef<HTMLImageElement>(null);
	const [zoomed, setZoomed] = useState(false);
	const view = useRef({ scale: 1, x: 0, y: 0 });
	const fingers = useRef(new Map<number, { x: number; y: number }>());
	const gesture = useRef({ touch: false, pinched: false, dx: 0, dy: 0 });

	const aim = (e: React.MouseEvent) => {
		const r = box.current!.getBoundingClientRect();
		img.current!.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
	};
	const paint = (smooth: boolean) => {
		const { scale, x, y } = view.current;
		Object.assign(img.current!.style, {
			transformOrigin: "50% 50%",
			transition: smooth ? "transform 0.35s var(--out)" : "none",
			transform: `translate(${x}px, ${y}px) scale(${scale})`,
		});
	};
	/* The photo never leaves an empty gap at its sides */
	const settle = () => {
		const v = view.current;
		const room = (photo: number, frame: number) => Math.max(0, (photo * v.scale - frame) / 2);
		const w = room(img.current!.offsetWidth, box.current!.clientWidth);
		const h = room(img.current!.offsetHeight, box.current!.clientHeight);
		v.x = Math.min(w, Math.max(-w, v.x));
		v.y = Math.min(h, Math.max(-h, v.y));
	};
	/* Scales around one point of the screen, which may move meanwhile */
	const zoom = (scale: number, from: { x: number; y: number }, to = from) => {
		const r = box.current!.getBoundingClientRect();
		const [cx, cy] = [r.left + r.width / 2, r.top + r.height / 2];
		const v = view.current;
		const next = 1 + clamp01((scale - 1) / (MAX - 1)) * (MAX - 1);
		v.x = to.x - cx - ((from.x - cx - v.x) * next) / v.scale;
		v.y = to.y - cy - ((from.y - cy - v.y) * next) / v.scale;
		v.scale = next;
		settle();
	};
	const spread = () => {
		const [a, b] = [...fingers.current.values()];
		return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, size: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
	};

	const down = (e: React.PointerEvent) => {
		gesture.current.touch = e.pointerType !== "mouse";
		if (!gesture.current.touch || fingers.current.size === 2) return;
		box.current!.setPointerCapture(e.pointerId);
		fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
		if (fingers.current.size === 1) Object.assign(gesture.current, { pinched: false, dx: 0, dy: 0 });
		else gesture.current.pinched = true;
	};
	const move = (e: React.PointerEvent) => {
		if (e.pointerType === "mouse") return zoomed ? aim(e) : undefined;
		const finger = fingers.current.get(e.pointerId);
		if (!finger) return;
		const g = gesture.current;
		const v = view.current;
		if (fingers.current.size === 2) {
			const before = spread();
			fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
			const now = spread();
			zoom((v.scale * now.size) / before.size, before, now);
		} else {
			g.dx += e.clientX - finger.x;
			g.dy += e.clientY - finger.y;
			v.x += e.clientX - finger.x;
			v.y += e.clientY - finger.y;
			fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
			if (v.scale > 1) settle();
			else if (g.pinched) v.x = v.y = 0;
			else v.y = 0;
		}
		paint(false);
	};
	const up = (e: React.PointerEvent) => {
		if (!fingers.current.delete(e.pointerId) || fingers.current.size) return;
		const g = gesture.current;
		const v = view.current;
		const point = { x: e.clientX, y: e.clientY };
		if (e.type === "pointerup" && !g.pinched) {
			if (Math.hypot(g.dx, g.dy) < 8) {
				const r = img.current!.getBoundingClientRect();
				const outside = point.x < r.left || point.x > r.right || point.y < r.top || point.y > r.bottom;
				if (outside && v.scale === 1) return onClose();
				zoom(v.scale > 1 ? 1 : 2.5, point);
			} else if (v.scale === 1 && Math.abs(g.dx) > 50 && Math.abs(g.dx) > Math.abs(g.dy)) return onStep(g.dx < 0 ? 1 : -1);
		}
		if (v.scale < 1.05) Object.assign(v, { scale: 1, x: 0, y: 0 });
		paint(true);
	};

	return (
		<button
			ref={box}
			type="button"
			className={`viewer-photo ${zoomed ? "is-zoomed" : ""}`}
			aria-label={label}
			aria-pressed={zoomed}
			onPointerDown={down}
			onPointerMove={move}
			onPointerUp={up}
			onPointerCancel={up}
			onClick={(e) => {
				/* Fingers were already answered above; a key press has no detail */
				if (e.detail && gesture.current.touch) return;
				if (e.detail) aim(e);
				setZoomed(!zoomed);
			}}
		>
			<img ref={img} src={src} alt={alt} draggable={false} />
		</button>
	);
};
