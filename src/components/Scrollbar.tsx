import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { travel } from "../lib/curtain";
import { finePointer, jumpTo, motionOK, ScrollTrigger } from "../lib/motion";

/* Replaces the browser's bar: drag the handle, or click a mark to go to that section */
export const Scrollbar = () => {
	const { language, translation: { nav } } = useLanguage();
	const bar = useRef<HTMLDivElement>(null);
	const thumb = useRef<HTMLDivElement>(null);
	const number = useRef<HTMLSpanElement>(null);
	const [marks, setMarks] = useState<{ id: string; label: string; at: number }[]>([]);
	const enabled = motionOK && finePointer;

	useEffect(() => {
		if (!enabled) return;
		const labels: Record<string, string> = {
			recorrido: nav.journey, formacion: nav.education, modochanga: nav.modochanga,
			proyectos: nav.projects, stack: nav.stack, contacto: nav.contact,
		};
		const max = () => document.documentElement.scrollHeight - innerHeight;
		const place = () => {
			const p = Math.min(1, scrollY / max());
			const room = bar.current!.clientHeight - thumb.current!.offsetHeight;
			thumb.current!.style.transform = `translateY(${p * room}px)`;
			number.current!.textContent = `${Math.round(p * 100)}%`;
		};
		const measure = () => {
			setMarks(Object.entries(labels).map(([id, label]) => {
				const el = document.querySelector(`[data-section="${id}"]`)!;
				return { id, label, at: Math.min(1, (el.getBoundingClientRect().top + scrollY) / max()) };
			}));
			place();
		};
		measure();
		ScrollTrigger.addEventListener("refresh", measure);
		window.addEventListener("scroll", place, { passive: true });
		return () => {
			ScrollTrigger.removeEventListener("refresh", measure);
			window.removeEventListener("scroll", place);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [language]);

	if (!enabled) return null;

	const drag = (e: React.PointerEvent) => {
		e.preventDefault();
		const el = thumb.current!;
		const from = { y: e.clientY, scroll: scrollY };
		const ratio = (document.documentElement.scrollHeight - innerHeight) / (bar.current!.clientHeight - el.offsetHeight);
		const move = (ev: PointerEvent) => jumpTo(from.scroll + (ev.clientY - from.y) * ratio);
		const stop = () => {
			bar.current?.classList.remove("is-dragging");
			window.removeEventListener("pointermove", move);
			window.removeEventListener("pointerup", stop);
			window.removeEventListener("pointercancel", stop);
		};
		bar.current?.classList.add("is-dragging");
		window.addEventListener("pointermove", move);
		window.addEventListener("pointerup", stop);
		window.addEventListener("pointercancel", stop);
	};

	return (
		<div ref={bar} className="scrollbar" aria-hidden="true">
			{marks.map(({ id, label, at }) => (
				<button key={id} type="button" tabIndex={-1} style={{ top: `${at * 100}%` }} onClick={() => travel(id, label)}><span>{label}</span></button>
			))}
			<div ref={thumb} className="thumb" onPointerDown={drag}><span ref={number}>0%</span></div>
		</div>
	);
};
