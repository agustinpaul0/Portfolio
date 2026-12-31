import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { motionOK, startSmoothScroll } from "./lib/motion";
import { currentSection, start, travel } from "./lib/curtain";
import { startEffects } from "./lib/effects";
import { Header } from "./components/Header";
import { Cursor } from "./components/Cursor";
import { Scrollbar } from "./components/Scrollbar";
import { Viewer } from "./components/Viewer";
import { Hero } from "./sections/Hero";
import { Manifesto } from "./sections/Manifesto";
import { Journey } from "./sections/Journey";
import { Education } from "./sections/Education";
import { Merge } from "./sections/Merge";
import { ModoChanga } from "./sections/ModoChanga";
import { Projects } from "./sections/Projects";
import { Carousel } from "./sections/Carousel";
import { Stack } from "./sections/Stack";
import { Contact } from "./sections/Contact";

const Page = () => {
	const { language } = useLanguage();
	const [build, setBuild] = useState(0);

	useEffect(() => startSmoothScroll(), []);
	useEffect(() => startEffects(), []);
	useEffect(() => {
		start();
	}, []);
	/* Scenes are measured for one width, so a new width gets new scenes, behind the curtain */
	useEffect(() => {
		if (!motionOK) return;
		let width = innerWidth;
		let timer = 0;
		const rebuild = async () => {
			if (innerWidth === width) return;
			const next = innerWidth;
			const done = await travel(currentSection(), "", () => flushSync(() => setBuild((n) => n + 1)));
			if (done) width = next;
			else timer = window.setTimeout(rebuild, 500);
		};
		const onResize = () => {
			clearTimeout(timer);
			timer = window.setTimeout(rebuild, 300);
		};
		window.addEventListener("resize", onResize);
		return () => {
			clearTimeout(timer);
			window.removeEventListener("resize", onResize);
		};
	}, []);

	return (
		<>
			{/* The key rebuilds every scene, because letters change with the language */}
			<main key={`${language}-${build}`}>
				<Hero />
				<Manifesto />
				<Journey />
				<Education />
				<Merge />
				<ModoChanga />
				<Projects />
				<Carousel />
				<Stack />
				<Contact />
			</main>
			<Header build={build} />
			<Scrollbar />
			<Viewer />
			<Cursor />
		</>
	);
};

const App = () => (
	<LanguageProvider>
		<Page />
	</LanguageProvider>
);

export default App;
