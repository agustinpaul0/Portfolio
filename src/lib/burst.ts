import { isTravelling } from "./curtain";
import { motionOK } from "./motion";

/* Color explosions: one shared canvas that only runs while there is something flying */
const COLORS = ["#b8ff54", "#109e4a", "#edf3ea", "#0b4a2a", "#e2ffb8"];

interface Piece {
	x: number;
	y: number;
	vx: number;
	vy: number;
	size: number;
	spin: number;
	angle: number;
	life: number;
	decay: number;
	color: string;
	shape: number;
}

let canvas: HTMLCanvasElement | null = null;
let pieces: Piece[] = [];
let rings: { x: number; y: number; r: number; speed: number; life: number; color: string }[] = [];
let frame = 0;

const draw = () => {
	const ctx = canvas?.getContext("2d");
	if (!canvas || !ctx) return;
	const scale = canvas.width / innerWidth;
	ctx.setTransform(scale, 0, 0, scale, 0, 0);
	ctx.clearRect(0, 0, innerWidth, innerHeight);

	rings = rings.filter((ring) => (ring.life -= 0.028) > 0);
	for (const ring of rings) {
		ring.r += ring.speed;
		ring.speed *= 0.95;
		ctx.strokeStyle = ring.color;
		ctx.lineWidth = 26 * ring.life ** 2;
		ctx.beginPath();
		ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
		ctx.stroke();
	}
	pieces = pieces.filter((p) => (p.life -= p.decay) > 0);
	for (const p of pieces) {
		p.vx *= 0.965;
		p.vy = p.vy * 0.965 + 0.32;
		p.x += p.vx;
		p.y += p.vy;
		p.angle += p.spin;
		const size = p.size * Math.min(1, p.life * 2.2);
		ctx.save();
		ctx.translate(p.x, p.y);
		ctx.rotate(p.angle);
		ctx.fillStyle = p.color;
		ctx.beginPath();
		if (p.shape === 0) ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
		else if (p.shape === 1) ctx.roundRect(-size / 2, -size / 2, size, size, size * 0.2);
		else ctx.roundRect(-size, -size / 5, size * 2, size / 2.5, size / 5);
		ctx.fill();
		ctx.restore();
	}
	if (pieces.length || rings.length) frame = requestAnimationFrame(draw);
	else {
		frame = 0;
		ctx.clearRect(0, 0, innerWidth, innerHeight);
	}
};

export const burst = (x: number, y: number, power = 1) => {
	if (!motionOK || isTravelling()) return;
	if (!canvas) {
		canvas = document.createElement("canvas");
		canvas.className = "burst";
		canvas.setAttribute("aria-hidden", "true");
		document.body.append(canvas);
	}
	if (!frame) {
		const scale = Math.min(devicePixelRatio, 1.5);
		canvas.width = innerWidth * scale;
		canvas.height = innerHeight * scale;
	}
	const count = Math.round(26 * power);
	for (let i = 0; i < count && pieces.length < 420; i++) {
		const angle = Math.random() * Math.PI * 2;
		const speed = (3 + Math.random() * 10) * Math.sqrt(power);
		pieces.push({
			x,
			y,
			vx: Math.cos(angle) * speed,
			vy: Math.sin(angle) * speed - 2 * Math.sqrt(power),
			size: (5 + Math.random() * 11) * Math.min(2, 0.75 + power * 0.18),
			spin: (Math.random() - 0.5) * 0.3,
			angle,
			life: 1,
			decay: 0.012 + Math.random() * 0.016,
			color: COLORS[Math.floor(Math.random() * COLORS.length)],
			shape: Math.floor(Math.random() * 3),
		});
	}
	const waves = power > 3 ? 3 : 1;
	for (let i = 0; i < waves; i++) {
		rings.push({ x, y, r: 4, speed: (7 + i * 7) * Math.sqrt(power), life: 1, color: COLORS[i] });
	}
	if (!frame) frame = requestAnimationFrame(draw);
};
