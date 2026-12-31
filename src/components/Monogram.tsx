import { useEffect, useRef } from "react";
import * as THREE from "three";
import { markHeroReady } from "../lib/curtain";
import { motionOK } from "../lib/motion";

/* A and P in one piece: the right leg of the A is the stem of the P */
const buildShape = () => {
	const shape = new THREE.Shape();
	shape.moveTo(-2.2, 0);
	shape.lineTo(-1.3, 0);
	shape.lineTo(-0.86, 0.95);
	shape.lineTo(0, 0.95);
	shape.lineTo(0, 0);
	shape.lineTo(0.8, 0);
	shape.lineTo(0.8, 1.35);
	shape.lineTo(1.27, 1.35);
	shape.absarc(1.27, 2.675, 1.325, -Math.PI / 2, Math.PI / 2, false);
	shape.lineTo(-0.35, 4);
	shape.closePath();

	const a = new THREE.Path();
	a.moveTo(-0.56, 1.6);
	a.lineTo(0, 2.81);
	a.lineTo(0, 1.6);
	a.closePath();
	const p = new THREE.Path();
	p.moveTo(0.8, 2.1);
	p.lineTo(0.8, 3.25);
	p.lineTo(1.27, 3.25);
	p.absarc(1.27, 2.675, 0.575, Math.PI / 2, -Math.PI / 2, true);
	p.closePath();
	shape.holes.push(a, p);
	return shape;
};

/* A dark room with a few light panels: it is what the polished surface reflects */
const buildRoom = () => {
	const room = new THREE.Scene();
	room.background = new THREE.Color(0x010302);
	const panel = (color: number, power: number, w: number, h: number, at: [number, number, number]) => {
		const mesh = new THREE.Mesh(
			new THREE.PlaneGeometry(w, h),
			new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide })
		);
		mesh.position.set(...at);
		mesh.lookAt(0, 0, 0);
		room.add(mesh);
	};
	panel(0xb8ff54, 7, 5, 9, [-9, 2, 3]);
	panel(0xb8ff54, 5, 9, 1.4, [2, 8, 5]);
	panel(0x109e4a, 7, 8, 8, [9, -2, 2]);
	panel(0xffffff, 6, 1.1, 9, [5, 3, 9]);
	panel(0x109e4a, 4, 12, 3, [0, -9, 3]);
	panel(0xb8ff54, 3, 6, 6, [0, 2, -10]);
	/* Behind the camera: lights the faces when the piece looks forward */
	panel(0xb8ff54, 2.6, 9, 7, [5, 4, 10]);
	panel(0x109e4a, 3, 10, 6, [2, -5, 11]);
	return room;
};

const Monogram = ({ progress }: { progress: { current: number } }) => {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		if (!canvas) return;
		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
		} catch {
			markHeroReady();
			return; /* No WebGL: the hero works without the 3D piece */
		}
		renderer.toneMapping = THREE.ACESFilmicToneMapping;
		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);

		const pmrem = new THREE.PMREMGenerator(renderer);
		const environment = pmrem.fromScene(buildRoom(), 0.02);
		scene.environment = environment.texture;

		const geometry = new THREE.ExtrudeGeometry(buildShape(), {
			depth: 0.9,
			curveSegments: 72,
			bevelSize: 0.07,
			bevelOffset: -0.05,
			bevelThickness: 0.09,
			bevelSegments: 8,
		});
		geometry.center();
		const material = new THREE.MeshPhysicalMaterial({
			color: 0xb8ff54,
			metalness: 0.3,
			roughness: 0.2,
			clearcoat: 1,
			clearcoatRoughness: 0.08,
		});
		const group = new THREE.Group();
		group.add(new THREE.Mesh(geometry, material));
		scene.add(group);
		/* Keeps the faces green from every angle, reflections aside */
		const key = new THREE.DirectionalLight(0xe9ffd0, 3.2);
		key.position.set(-3, 4, 9);
		scene.add(key);

		const mouse = { x: 0, y: 0 };
		let frame = 0;
		let visible = false;
		/* It rests in the gap next to the name and takes the center once the letters fall */
		const rest = { x: 0, y: 0, scale: 1 };
		const draw = (now: number) => {
			const p = progress.current;
			const targetY = -0.5 + p * Math.PI * 2 + mouse.x * 0.7 + Math.sin(now / 2200) * 0.22;
			const targetX = 0.1 + Math.sin(p * Math.PI) * 0.4 + mouse.y * 0.35;
			group.rotation.y += (targetY - group.rotation.y) * 0.07;
			group.rotation.x += (targetX - group.rotation.x) * 0.07;
			group.rotation.z = Math.sin(p * Math.PI * 2) * 0.16;
			const home = 1 - THREE.MathUtils.smoothstep(p, 0.06, 0.36);
			group.position.set(rest.x * home, rest.y * home + Math.sin(now / 1700) * 0.08, 0);
			group.scale.setScalar(1 + (rest.scale - 1) * home);
			renderer.render(scene, camera);
			if (motionOK && visible) frame = requestAnimationFrame(draw);
		};
		const resize = () => {
			const { clientWidth: w, clientHeight: h } = canvas;
			if (!w || !h) return;
			renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
			renderer.setSize(w, h, false);
			camera.aspect = w / h;
			camera.position.z = Math.max(10.2, 9.6 / camera.aspect);
			camera.updateProjectionMatrix();
			const viewHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
			/* The layout reserves its place next to the name */
			const spot = canvas.parentElement?.querySelector(".ap-spot")?.getBoundingClientRect();
			const box = canvas.getBoundingClientRect();
			if (spot && box.height) {
				const unit = viewHeight / box.height;
				rest.x = (spot.left + spot.width / 2 - box.left - box.width / 2) * unit;
				rest.y = (box.top + box.height / 2 - spot.top - spot.height / 2) * unit;
				rest.scale = (spot.height * unit) / 4.1;
			}
			group.position.set(rest.x, rest.y, 0);
			group.scale.setScalar(rest.scale);
			renderer.render(scene, camera);
		};
		const onMove = (e: PointerEvent) => {
			mouse.x = (e.clientX / innerWidth) * 2 - 1;
			mouse.y = (e.clientY / innerHeight) * 2 - 1;
		};
		group.rotation.set(0.1, -0.5, 0);
		const sizes = new ResizeObserver(resize);
		const views = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			cancelAnimationFrame(frame);
			if (visible) frame = requestAnimationFrame(draw);
		});
		sizes.observe(canvas);
		/* First frame compiles the shaders behind the curtain */
		document.fonts.ready.then(() => {
			if (!canvas.isConnected) return;
			resize();
			markHeroReady();
		});
		views.observe(canvas);
		window.addEventListener("pointermove", onMove, { passive: true });
		return () => {
			visible = false;
			cancelAnimationFrame(frame);
			sizes.disconnect();
			views.disconnect();
			window.removeEventListener("pointermove", onMove);
			geometry.dispose();
			material.dispose();
			environment.dispose();
			pmrem.dispose();
			renderer.dispose();
		};
	}, [progress]);

	return <canvas ref={ref} className="monogram" aria-hidden="true" />;
};

export default Monogram;
