import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import { motionOK } from "./lib/motion";
import App from "./App.tsx";

document.documentElement.classList.toggle("motion", motionOK);
if (!motionOK) document.getElementById("curtain")?.remove();

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>
);
