export type View = { kind: "photos"; images: string[]; index: number; title: string } | { kind: "video"; src: string; title: string };

let show: (view: View) => void = () => {};

export const onView = (listener: (view: View) => void) => {
	show = listener;
};
export const openViewer = (view: View) => show(view);
