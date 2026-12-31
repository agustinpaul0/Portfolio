import { useEffect, useRef } from "react";
import * as THREE from "three";
import { burst } from "../lib/burst";
import { gsap } from "../lib/motion";

interface Props {
	photos: string[];
	/* 0 when the scene comes in, 1 when it leaves */
	progress: { current: number };
	label: string;
	onPick: (index: number) => void;
}

const RADIUS = 4;
const RATIO = 1.6;

/* Curved photos around a circle, drawn in WebGL: real geometry, so nothing can come apart */
const Ring = ({ photos, progress, label, onPick }: Props) => {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		if (!canvas) return;
		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
		} catch {
			return;
		}
		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
		const ring = new THREE.Group();
		scene.add(ring);

		const step = (Math.PI * 2) / photos.length;
		const arc = step * 0.88;
		const outside = new THREE.CylinderGeometry(RADIUS, RADIUS, (RADIUS * arc) / RATIO, 28, 1, true, -arc / 2, arc);
		/* Same surface seen from within the circle, un-mirrored so that text reads well there too */
		const inside = outside.clone();
		const uv = inside.attributes.uv;
		for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));

		const disposables: { dispose: () => void }[] = [outside, inside];
		const cards = photos.map((_, i) => {
			const front = new THREE.MeshBasicMaterial({ color: 0x0e1411 });
			const back = new THREE.MeshBasicMaterial({ color: 0x0e1411, side: THREE.BackSide });
			const card = new THREE.Group();
			card.add(new THREE.Mesh(outside, front), new THREE.Mesh(inside, back));
			card.rotation.y = i * step;
			card.userData.index = i;
			ring.add(card);
			disposables.push(front, back);
			return { card, front, back };
		});

		let alive = true;
		let loaded = false;
		const load = () => {
			if (loaded) return;
			loaded = true;
			const loader = new THREE.TextureLoader();
			photos.forEach((src, i) => loader.load(src, (texture) => {
				if (!alive) return texture.dispose();
				const { width, height } = texture.image as HTMLImageElement;
				const ratio = width / height;
				texture.colorSpace = THREE.SRGBColorSpace;
				texture.anisotropy = 8;
				/* Same as object-fit: cover */
				if (ratio > RATIO) texture.repeat.set(RATIO / ratio, 1);
				else texture.repeat.set(1, ratio / RATIO);
				texture.offset.set((1 - texture.repeat.x) / 2, 1 - texture.repeat.y);
				renderer.initTexture(texture);
				disposables.push(texture);
				const { front, back } = cards[i];
				front.map = back.map = texture;
				front.color.set(0xffffff);
				back.color.set(0x5d665f);
				front.needsUpdate = back.needsUpdate = true;
			}));
		};

		const spin = { drag: 0, idle: 0, speed: 0 };
		const pointer = new THREE.Vector2(9, 9);
		const ray = new THREE.Raycaster();
		let press: { x: number; last: number; time: number; moved: boolean; id: number } | null = null;
		let hovered = -1;
		/* Radians turned by a drag across the whole screen, and the fastest it may keep spinning */
		let grip = 3.4;
		let limit = 5;
		let visible = false;
		let frame = 0;
		let before = 0;

		const pick = () => {
			ray.setFromCamera(pointer, camera);
			let node: THREE.Object3D | null = ray.intersectObjects(ring.children, true)[0]?.object ?? null;
			node = node?.parent ?? null;
			return node ? (node.userData.index as number) : -1;
		};
		const setHovered = (index: number) => {
			if (index === hovered) return;
			hovered = index;
			if (index < 0) delete canvas.dataset.cursor;
			else canvas.dataset.cursor = label;
		};
		const draw = (now: number) => {
			const dt = Math.min(50, now - before) / 1000;
			before = now;
			const p = progress.current;
			const enter = THREE.MathUtils.smoothstep(p, 0.02, 0.34);
			if (!press) {
				spin.drag += spin.speed * dt;
				spin.speed *= Math.exp(-2.4 * dt);
				if (hovered < 0) spin.idle += dt * 0.09;
			}
			ring.rotation.set(THREE.MathUtils.lerp(1.25, 0.3, enter), 0, 0);
			ring.position.y = 0.45 * enter;
			ring.scale.setScalar(THREE.MathUtils.lerp(0.45, 1, enter));
			const turn = spin.drag + spin.idle - p * 4.2;
			cards.forEach(({ card }, i) => {
				card.rotation.y = i * step + turn;
				const target = i === hovered ? 1.07 : 1;
				card.scale.setScalar(card.scale.x + (target - card.scale.x) * 0.12);
			});
			renderer.render(scene, camera);
			if (visible) frame = requestAnimationFrame(draw);
		};

		const resize = () => {
			const { clientWidth: w, clientHeight: h } = canvas;
			if (!w || !h) return;
			renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
			renderer.setSize(w, h, false);
			camera.aspect = w / h;
			/* The circle fills most of the width on a desktop, and overflows it on a phone */
			const share = w > 800 ? 0.72 : 1.7;
			camera.position.z = Math.max(10, RADIUS / (Math.tan(THREE.MathUtils.degToRad(15)) * camera.aspect * share));
			camera.updateProjectionMatrix();
			/* On a phone the nearest photo stays under the finger */
			const phone = w <= 800;
			grip = phone ? (2 * (camera.position.z - RADIUS) * Math.tan(THREE.MathUtils.degToRad(15)) * camera.aspect) / RADIUS : 3.4;
			limit = phone ? 1.6 : 5;
		};
		const aim = (e: PointerEvent) => {
			const r = canvas.getBoundingClientRect();
			pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
		};
		const down = (e: PointerEvent) => {
			if (e.button || press) return;
			press = { x: e.clientX, last: e.clientX, time: e.timeStamp, moved: false, id: e.pointerId };
			spin.speed = 0;
			canvas.setPointerCapture(e.pointerId);
		};
		const move = (e: PointerEvent) => {
			aim(e);
			if (press && press.id === e.pointerId) {
				if (Math.abs(e.clientX - press.x) > 6) press.moved = true;
				if (press.moved) {
					setHovered(-1);
					canvas.classList.add("is-dragging");
					const delta = ((e.clientX - press.last) / canvas.clientWidth) * grip;
					const seconds = Math.max(4, e.timeStamp - press.time) / 1000;
					spin.drag += delta;
					spin.speed = gsap.utils.clamp(-limit, limit, spin.speed * 0.6 + (delta / seconds) * 0.4);
				}
				press.last = e.clientX;
				press.time = e.timeStamp;
			} else if (e.pointerType === "mouse") setHovered(pick());
		};
		const up = (e: PointerEvent) => {
			if (!press || press.id !== e.pointerId) return;
			const { moved, time } = press;
			/* Held still before letting go: it stays where it was left */
			if (e.timeStamp - time > 90) spin.speed = 0;
			press = null;
			canvas.classList.remove("is-dragging");
			if (moved || e.type !== "pointerup") return;
			aim(e);
			const index = pick();
			if (index < 0) return;
			burst(e.clientX, e.clientY, 1);
			onPick(index);
		};
		const leave = () => setHovered(-1);

		const sizes = new ResizeObserver(resize);
		const near = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { rootMargin: "200% 0px" });
		const views = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			cancelAnimationFrame(frame);
			if (visible) frame = requestAnimationFrame(draw);
		});
		sizes.observe(canvas);
		near.observe(canvas);
		views.observe(canvas);
		canvas.addEventListener("pointerdown", down);
		canvas.addEventListener("pointermove", move);
		canvas.addEventListener("pointerup", up);
		canvas.addEventListener("pointercancel", up);
		canvas.addEventListener("lostpointercapture", up);
		canvas.addEventListener("pointerleave", leave);
		return () => {
			alive = false;
			visible = false;
			cancelAnimationFrame(frame);
			sizes.disconnect();
			near.disconnect();
			views.disconnect();
			canvas.removeEventListener("pointerdown", down);
			canvas.removeEventListener("pointermove", move);
			canvas.removeEventListener("pointerup", up);
			canvas.removeEventListener("pointercancel", up);
			canvas.removeEventListener("lostpointercapture", up);
			canvas.removeEventListener("pointerleave", leave);
			disposables.forEach((d) => d.dispose());
			renderer.dispose();
		};
		// The photos and the language are fixed while the section is mounted
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return <canvas ref={ref} className="ring" aria-hidden="true" />;
};

export default Ring;
