import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { lockScroll } from "../lib/motion";
import { onView, type View } from "../lib/viewer";
import { Roll } from "./Roll";
import { ViewerPhoto } from "./ViewerPhoto";

/* Full-screen photos and videos */
export const Viewer = () => {
	const { projects } = useLanguage().translation;
	const dialog = useRef<HTMLDialogElement>(null);
	const [view, setView] = useState<View | null>(null);
	const open = view !== null;

	useEffect(() => onView(setView), []);
	useEffect(() => {
		if (!open) return;
		dialog.current?.showModal();
		lockScroll(true);
		return () => lockScroll(false);
	}, [open]);

	const go = (index: number) =>
		setView((v) => (v?.kind === "photos" ? { ...v, index: (index + v.images.length) % v.images.length } : v));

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
				<ViewerPhoto
					key={view.images[view.index]}
					src={view.images[view.index]}
					alt={`${view.title}, ${projects.photo} ${view.index + 1}`}
					label={projects.zoom}
					onStep={(by) => go(view.index + by)}
					onClose={() => dialog.current?.close()}
				/>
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
