import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { lockScroll } from "../lib/motion";
import { onView, type View } from "../lib/viewer";
import { Roll } from "./Roll";

/* Full-screen photos and videos. A click zooms into that point, and moving the pointer looks around. */
export const Viewer = () => {
	const { projects } = useLanguage().translation;
	const dialog = useRef<HTMLDialogElement>(null);
	const [view, setView] = useState<View | null>(null);
	const [zoomed, setZoomed] = useState(false);
	const open = view !== null;

	useEffect(() => onView((next) => {
		setZoomed(false);
		setView(next);
	}), []);
	useEffect(() => {
		if (!open) return;
		dialog.current?.showModal();
		lockScroll(true);
		return () => lockScroll(false);
	}, [open]);

	const go = (index: number) => {
		setZoomed(false);
		setView((v) => (v?.kind === "photos" ? { ...v, index: (index + v.images.length) % v.images.length } : v));
	};
	const aim = (e: React.PointerEvent<HTMLElement> | React.MouseEvent<HTMLElement>) => {
		const r = e.currentTarget.getBoundingClientRect();
		const img = e.currentTarget.firstElementChild as HTMLElement;
		img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
	};

	return (
		<dialog
			ref={dialog}
			className="viewer"
			aria-label={view?.title}
			onClose={() => setView(null)}
			onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
			onKeyDown={(e) => {
				if (view?.kind !== "photos") return;
				if (e.key === "ArrowRight") go(view.index + 1);
				if (e.key === "ArrowLeft") go(view.index - 1);
			}}
		>
			{view?.kind === "video" && <video src={view.src} controls autoPlay playsInline />}
			{view?.kind === "photos" && (
				<button
					key={view.images[view.index]}
					type="button"
					className={`viewer-photo ${zoomed ? "is-zoomed" : ""}`}
					aria-label={projects.zoom}
					aria-pressed={zoomed}
					onPointerMove={(e) => zoomed && aim(e)}
					onClick={(e) => {
						if (e.detail) aim(e);
						setZoomed(!zoomed);
					}}
				>
					<img src={view.images[view.index]} alt={`${view.title}, ${projects.photo} ${view.index + 1}`} draggable={false} />
				</button>
			)}
			{view && (
				<div className="viewer-bar">
					{view.kind === "photos" && view.images.length > 1 && (
						<>
							<button type="button" className="btn fill" onClick={() => go(view.index - 1)}><Roll>{projects.prev}</Roll></button>
							<button type="button" className="btn fill" onClick={() => go(view.index + 1)}><Roll>{projects.next}</Roll></button>
						</>
					)}
					<button type="button" className="btn btn-acid fill" onClick={() => dialog.current?.close()}><Roll>{projects.close}</Roll></button>
				</div>
			)}
		</dialog>
	);
};
