export type Language = "es" | "en";

export interface JourneyRow {
	period: string;
	title: string;
	place: string;
	desc: string;
	tech?: string;
	photo?: string;
}

export interface EducationItem {
	period: string;
	title: string;
	place: string;
	desc: string;
	figure: string;
	figureLabel: string;
}

export interface Project {
	id: string;
	title: string;
	desc: string;
	tech: string;
	images: string[];
	/* Width / height shared by its photos; 16:9 by default */
	ratio?: number;
	site?: string;
	repo?: string;
	demo?: string;
}

export interface Content {
	meta: { title: string };
	nav: { journey: string; education: string; modochanga: string; projects: string; stack: string; contact: string; menu: string; close: string };
	hero: { left: string; right: string; intro: string; scroll: string; cv: string; cvFile: string };
	manifesto: string;
	journey: { title: string; experience: JourneyRow[] };
	education: { title: string; items: EducationItem[] };
	merge: { left: string; right: string; result: string };
	modochanga: {
		tagline: string;
		desc: string;
		credit: string;
		visit: string;
		stats: { value: number; prefix?: string; label: string }[];
		shots: string[];
	};
	projects: { title: string; phrase: string; drag: string; site: string; repo: string; demo: string; close: string; zoom: string; photo: string; prev: string; next: string; items: Project[] };
	stack: { title: string; groups: string[] };
	contact: {
		phrase: string;
		copy: string;
		copied: string;
		title: string;
		desc: string;
		again: string;
		name: string;
		email: string;
		msg: string;
		send: string;
		sending: string;
		success: string;
		error: string;
		clock: string;
		top: string;
	};
}

const GITHUB = "https://github.com/agustinpaul0";
const shots = (name: string, count: number) => Array.from({ length: count }, (_, i) => `/work/${name}-${i + 1}.webp`);

export const data: Record<Language, Content> = {
	es: {
		meta: { title: "Agustín Paul | Full Stack Software Engineer" },
		nav: {
			journey: "Recorrido",
			education: "Formación",
			modochanga: "ModoChanga",
			projects: "Proyectos",
			stack: "Stack",
			contact: "Contacto",
			menu: "Abrir el menú",
			close: "Cerrar el menú",
		},
		hero: {
			left: "Full Stack",
			right: "Software Engineer",
			intro: "Diseño, desarrollo y mantengo software que se usa todos los días. Desde Bahía Blanca, Argentina.",
			scroll: "Scrolleá",
			cv: "Descargar CV",
			cvFile: "/PAUL_AGUSTIN_CV_ES.pdf",
		},
		manifesto: "Software de punta a punta.",
		journey: {
			title: "Mi recorrido",
			experience: [
				{
					period: "2026 / Hoy",
					title: "Full Stack Software Engineer",
					place: "ModoChanga",
					desc: "Plataforma de trabajos temporales. Soy el único desarrollador: relevamiento con los fundadores, arquitectura, desarrollo, despliegue y mantenimiento del servidor en producción.",
					tech: "TypeScript, React, Node.js, PostgreSQL, Socket.IO, Docker, Cloudflare, GitHub Actions",
					photo: "/work/changa-portada.webp",
				},
				{
					period: "2026 / Hoy",
					title: "Software Engineer independiente",
					place: "Sistemas para comercios",
					desc: "Sistemas de gestión y tiendas online a medida, desde la captación del cliente hasta el mantenimiento. En varios proyectos coordiné a otros estudiantes de la carrera y revisé cada entrega.",
					tech: "Next.js, React, TypeScript, PostgreSQL, Drizzle ORM, Docker, Vitest, Playwright",
					photo: "/work/bonuslife-1.webp",
				},
				{
					period: "2026",
					title: "Full Stack Software Engineer",
					place: "WeDevelop",
					desc: "Mi primera experiencia en una empresa de software, como contractor, en aplicaciones web y móviles para sus clientes. Ahí aprendí la mayor parte del stack que uso hoy.",
					tech: "Next.js, GraphQL, React Native, Firebase, Google Cloud, Docker, Figma",
				},
				{
					period: "2025 / Hoy",
					title: "Profesor de inglés",
					place: "Cambridge Institute",
					desc: "Clases en distintos niveles. Me acostumbró a explicar temas complejos con claridad, algo que uso a diario con clientes y equipos.",
				},
				{
					period: "2020",
					title: "Investigación y análisis de datos",
					place: "Total Suppliers",
					desc: "Investigué proveedores y tecnologías industriales para una empresa del Reino Unido. Armé y depuré las bases de datos y escribí informes en inglés que sirvieron para diseñar su sitio web.",
					tech: "Análisis de datos, Excel, Informes en inglés",
				},
			],
		},
		education: {
			title: "Formación",
			items: [
				{
					period: "2023 / Hoy",
					title: "Licenciatura en Ciencias de la Computación",
					place: "Universidad Nacional del Sur",
					desc: "Último año. Algoritmos, compiladores, sistemas operativos, redes, bases de datos, ingeniería de software e inteligencia artificial.",
					figure: "9,61",
					figureLabel: "Promedio",
				},
				{
					period: "2023 / Hoy",
					title: "Desarrollo Full Stack",
					place: "Formación autodidacta",
					desc: "En paralelo a la carrera, con documentación oficial y proyectos propios. Empezó por gusto y se convirtió en mi trabajo. Hoy la sigo por el lado de la IA y los datos.",
					figure: "4",
					figureLabel: "Años aprendiendo por mi cuenta",
				},
				{
					period: "2024",
					title: "Inglés C1 Advanced",
					place: "Cambridge",
					desc: "Certificado C1 Advanced, después del B2 First for Schools de 2022.",
					figure: "C1",
					figureLabel: "Nivel avanzado",
				},
				{
					period: "2016 / 2022",
					title: "Técnico Electromecánico",
					place: "E.E.S.T. N.º 1, Ingeniero White",
					desc: "Automatización con PLC y Arduino, y diseño y armado de máquinas para reciclar plástico.",
					figure: "9,72",
					figureLabel: "Promedio",
				},
			],
		},
		merge: { left: "Back End", right: "Front End", result: "Full Stack" },
		modochanga: {
			tagline: "Changas cerca tuyo, resueltas hoy.",
			desc: "Una plataforma para publicar y conseguir trabajos temporales en Argentina. La desarrollé de punta a punta y sostuvo sin caídas los picos de tráfico después de salir en La Brújula 24 y LU32.",
			credit: "Diseño hecho en conjunto con los fundadores.",
			visit: "Ver modochanga.com",
			stats: [
				{ value: 3500, prefix: "+", label: "Usuarios registrados" },
				{ value: 1, label: "Desarrollador" },
				{ value: 8000, prefix: "+", label: "Pruebas automatizadas" },
			],
			shots: ["Listado de changas activas", "Detalle de una changa", "Vidriera de trabajadores", "Perfil de un trabajador", "Promociones de Modo Flash"],
		},
		projects: {
			title: "Proyectos",
			phrase: "De un compilador a una tienda online: aprendo construyendo.",
			drag: "Arrastrá para girar, tocá una foto para ampliarla",
			site: "Ver sitio",
			repo: "Ver código",
			demo: "Ver demo",
			close: "Cerrar",
			zoom: "Ampliar",
			photo: "Foto",
			prev: "Anterior",
			next: "Siguiente",
			items: [
				{
					id: "gestion",
					title: "Gestión para comercios",
					desc: "Stock, punto de venta, caja, cuentas corrientes, roles y auditoría, con tienda online integrada. Una base modular propia que adapto y entrego en días.",
					tech: "Next.js, TypeScript, PostgreSQL, Drizzle ORM",
					images: shots("panel", 4),
				},
				{
					id: "bonuslife",
					title: "BonusLife",
					desc: "Tienda de suplementos deportivos. En la portada, el pote se abre a medida que scrolleás y presenta cada línea de productos.",
					tech: "Next.js, TypeScript, GSAP, PostgreSQL",
					images: shots("bonuslife", 2),
					site: "https://bonus.life",
				},
				{
					id: "prestigio",
					title: "Prestigio",
					desc: "Perfumería con precios minoristas y mayoristas, filtros por marca y un carrito que cierra el pedido por WhatsApp.",
					tech: "Next.js, TypeScript, PostgreSQL, Cloudinary",
					images: shots("prestigio", 4),
					site: "https://prestigiobb.com",
				},
				{
					id: "barberia",
					title: "Prestigio Barbería",
					desc: "Sitio para la barbería: un sillón en 3D rodeado de sus herramientas, que se mueven con el scroll, y turnos por WhatsApp.",
					tech: "JavaScript, Three.js, GSAP, Vite",
					images: shots("barberia", 2),
				},
				{
					id: "compilador",
					title: "Compilador MiniJava",
					desc: "Un compilador completo en cinco etapas, del análisis léxico a la generación de código para una máquina de pila. Probado con decenas de miles de programas.",
					tech: "Java, Maven, JUnit",
					images: shots("compilador", 1),
				},
				{
					id: "fia",
					title: "Gestión para la FIA",
					desc: "Proyecto universitario en equipo y con Scrum: calendario, escuderías, puntajes, controles técnicos y sanciones de varias categorías.",
					tech: "React, Hono, PostgreSQL, Docker",
					images: shots("fia", 4),
					ratio: 1.6,
					repo: `${GITHUB}/fia-project`,
				},
				{
					id: "ml",
					title: "Películas y redes neuronales",
					desc: "Clasificación de películas en tres niveles de calidad, comparando un árbol de decisión con una red neuronal.",
					tech: "Python, scikit-learn, Keras",
					images: shots("ml", 3),
				},
				{
					id: "agentes",
					title: "Entorno agéntico",
					desc: "El entorno en el que trabajan los agentes de IA en mis proyectos: reglas compartidas, controles automáticos y revisores que se verifican entre sí.",
					tech: "Claude Code, MCP, OpenCode, Antigravity",
					images: shots("agentes", 4),
				},
				{
					id: "scala",
					title: "Resúmenes y entidades",
					desc: "Resume textos, detecta personas y organizaciones, y las completa con datos de Wikipedia.",
					tech: "Scala 3, Python, spaCy, Docker",
					images: shots("scala", 1),
				},
				{
					id: "mario",
					title: "Super Mario Bros",
					desc: "El clásico en Java puro, sin motor de juego, hecho entre cinco. Patrones de diseño, hilos y un modo alternativo con estética de DOOM.",
					tech: "Java, Swing, UML",
					images: shots("mario", 3),
					ratio: 2.05,
					repo: `${GITHUB}/SuperMarioBros`,
					demo: "/Super-Mario-Bros.mp4",
				},
				{
					id: "m2blocks",
					title: "M2 Blocks",
					desc: "Un puzzle numérico con toda la lógica en Prolog (fusiones, gravedad y reacciones en cadena) y la interfaz en React.",
					tech: "Prolog, React",
					images: shots("m2blocks", 3),
					ratio: 1.42,
					repo: `${GITHUB}/M2-Blocks`,
					demo: "/m2blocks.mp4",
				},
				{
					id: "streamflix",
					title: "Streamflix",
					desc: "Catálogo de películas y series con búsqueda, favoritos y sesión. Mi primer proyecto web grande, hecho sin asistencia de IA.",
					tech: "React, TypeScript, TMDB API",
					images: shots("streamflix", 1),
					ratio: 2.47,
					repo: `${GITHUB}/StreamFlix`,
					demo: "/Streamflix.mp4",
				},
			],
		},
		stack: {
			title: "Stack",
			groups: ["Front End", "Back End", "Datos", "Infraestructura", "IA y Pruebas"],
		},
		contact: {
			phrase: "¿Tenés una idea? Hagámosla realidad",
			copy: "Copiar mail",
			copied: "¡Copiado!",
			title: "Hablemos",
			desc: "Un proyecto, una propuesta o un saludo. Respondo personalmente.",
			again: "Otra explosión",
			name: "Tu nombre",
			email: "Tu mail",
			msg: "Tu mensaje",
			send: "Enviar",
			sending: "Enviando...",
			success: "¡Listo! Te respondo pronto.",
			error: "No se pudo enviar. Probá de nuevo o escribime por mail.",
			clock: "en Bahía Blanca",
			top: "Volver arriba",
		},
	},
	en: {
		meta: { title: "Agustín Paul | Full Stack Software Engineer" },
		nav: {
			journey: "Journey",
			education: "Education",
			modochanga: "ModoChanga",
			projects: "Projects",
			stack: "Stack",
			contact: "Contact",
			menu: "Open menu",
			close: "Close menu",
		},
		hero: {
			left: "Full Stack",
			right: "Software Engineer",
			intro: "I design, build and maintain software people use every day. From Bahía Blanca, Argentina.",
			scroll: "Scroll",
			cv: "Download CV",
			cvFile: "/PAUL_AGUSTIN_CV_EN.pdf",
		},
		manifesto: "Software, end to end.",
		journey: {
			title: "My journey",
			experience: [
				{
					period: "2026 / Now",
					title: "Full Stack Software Engineer",
					place: "ModoChanga",
					desc: "A platform for short-term jobs. I am the sole developer: requirements with the founders, architecture, development, deployment and upkeep of the production server.",
					tech: "TypeScript, React, Node.js, PostgreSQL, Socket.IO, Docker, Cloudflare, GitHub Actions",
					photo: "/work/changa-portada.webp",
				},
				{
					period: "2026 / Now",
					title: "Independent Software Engineer",
					place: "Systems for retail",
					desc: "Custom management systems and online stores, from finding the client to maintenance. In several projects I coordinated other students from my degree and reviewed every delivery.",
					tech: "Next.js, React, TypeScript, PostgreSQL, Drizzle ORM, Docker, Vitest, Playwright",
					photo: "/work/bonuslife-1.webp",
				},
				{
					period: "2026",
					title: "Full Stack Software Engineer",
					place: "WeDevelop",
					desc: "My first experience at a software company, as a contractor, on web and mobile apps for its clients. It is where I learned most of the stack I use today.",
					tech: "Next.js, GraphQL, React Native, Firebase, Google Cloud, Docker, Figma",
				},
				{
					period: "2025 / Now",
					title: "English teacher",
					place: "Cambridge Institute",
					desc: "Lessons at different levels. It got me used to explaining complex topics clearly, which I do every day with clients and teams.",
				},
				{
					period: "2020",
					title: "Research and data analysis",
					place: "Total Suppliers",
					desc: "I researched suppliers and industrial technologies for a UK company. I built and cleaned the databases and wrote reports in English that fed the design of its website.",
					tech: "Data analysis, Excel, Reports in English",
				},
			],
		},
		education: {
			title: "Education",
			items: [
				{
					period: "2023 / Now",
					title: "B.Sc. in Computer Science",
					place: "Universidad Nacional del Sur",
					desc: "Final year. Algorithms, compilers, operating systems, networks, databases, software engineering and artificial intelligence.",
					figure: "9.61",
					figureLabel: "Average out of 10",
				},
				{
					period: "2023 / Now",
					title: "Full Stack Development",
					place: "Self-taught",
					desc: "Alongside my degree, with official documentation and my own projects. It started for fun and became my job. Now I'm taking it into AI and data.",
					figure: "4",
					figureLabel: "Years learning on my own",
				},
				{
					period: "2024",
					title: "English C1 Advanced",
					place: "Cambridge",
					desc: "C1 Advanced certificate, after the B2 First for Schools in 2022.",
					figure: "C1",
					figureLabel: "Advanced level",
				},
				{
					period: "2016 / 2022",
					title: "Electromechanical Technician",
					place: "E.E.S.T. No. 1, Ingeniero White",
					desc: "Automation with PLCs and Arduino, and design and assembly of plastic recycling machines.",
					figure: "9.72",
					figureLabel: "Average out of 10",
				},
			],
		},
		merge: { left: "Back End", right: "Front End", result: "Full Stack" },
		modochanga: {
			tagline: "Odd jobs nearby, sorted today.",
			desc: "A platform to post and find short-term jobs in Argentina. I built it end to end, and it held up through the traffic peaks after being featured by La Brújula 24 and LU32.",
			credit: "Designed together with the founders.",
			visit: "Visit modochanga.com",
			stats: [
				{ value: 3500, prefix: "+", label: "Registered users" },
				{ value: 1, label: "Developer" },
				{ value: 8000, prefix: "+", label: "Automated tests" },
			],
			shots: ["List of active jobs", "Detail of a job", "Directory of workers", "Profile of a worker", "Flash Mode promotions"],
		},
		projects: {
			title: "Projects",
			phrase: "From a compiler to an online store: I learn by building.",
			drag: "Drag to spin, tap a photo to enlarge it",
			site: "Visit site",
			repo: "View code",
			demo: "Watch demo",
			close: "Close",
			zoom: "Enlarge",
			photo: "Photo",
			prev: "Previous",
			next: "Next",
			items: [
				{
					id: "gestion",
					title: "Retail management",
					desc: "Stock, point of sale, cash register, customer accounts, roles and audit logs, with an online store built in. My own modular base, adapted and delivered in days.",
					tech: "Next.js, TypeScript, PostgreSQL, Drizzle ORM",
					images: shots("panel", 4),
				},
				{
					id: "bonuslife",
					title: "BonusLife",
					desc: "Sports supplement store. On the front page, the jar opens as you scroll and introduces each product line.",
					tech: "Next.js, TypeScript, GSAP, PostgreSQL",
					images: shots("bonuslife", 2),
					site: "https://bonus.life",
				},
				{
					id: "prestigio",
					title: "Prestigio",
					desc: "Perfume store with retail and wholesale prices, brand filters and a cart that closes the order on WhatsApp.",
					tech: "Next.js, TypeScript, PostgreSQL, Cloudinary",
					images: shots("prestigio", 4),
					site: "https://prestigiobb.com",
				},
				{
					id: "barberia",
					title: "Prestigio Barbershop",
					desc: "Website for the barbershop: a 3D chair surrounded by its tools, which move as you scroll, and bookings on WhatsApp.",
					tech: "JavaScript, Three.js, GSAP, Vite",
					images: shots("barberia", 2),
				},
				{
					id: "compilador",
					title: "MiniJava compiler",
					desc: "A complete compiler in five stages, from lexical analysis to code generation for a stack machine. Tested with tens of thousands of programs.",
					tech: "Java, Maven, JUnit",
					images: shots("compilador", 1),
				},
				{
					id: "fia",
					title: "FIA management",
					desc: "University team project run with Scrum: calendar, teams, points, technical inspections and penalties across several categories.",
					tech: "React, Hono, PostgreSQL, Docker",
					images: shots("fia", 4),
					ratio: 1.6,
					repo: `${GITHUB}/fia-project`,
				},
				{
					id: "ml",
					title: "Movies and neural networks",
					desc: "Sorting movies into three quality levels, comparing a decision tree with a neural network.",
					tech: "Python, scikit-learn, Keras",
					images: shots("ml", 3),
				},
				{
					id: "agentes",
					title: "Agentic environment",
					desc: "The setup AI agents work in across my projects: shared rules, automated checks and reviewers that verify each other.",
					tech: "Claude Code, MCP, OpenCode, Antigravity",
					images: shots("agentes", 4),
				},
				{
					id: "scala",
					title: "Summaries and entities",
					desc: "Summarizes texts, detects people and organizations, and completes them with Wikipedia data.",
					tech: "Scala 3, Python, spaCy, Docker",
					images: shots("scala", 1),
				},
				{
					id: "mario",
					title: "Super Mario Bros",
					desc: "The classic in plain Java, with no game engine, built by five people. Design patterns, threads and an alternative mode with a DOOM look.",
					tech: "Java, Swing, UML",
					images: shots("mario", 3),
					ratio: 2.05,
					repo: `${GITHUB}/SuperMarioBros`,
					demo: "/Super-Mario-Bros.mp4",
				},
				{
					id: "m2blocks",
					title: "M2 Blocks",
					desc: "A number puzzle with all its logic in Prolog (merges, gravity and chain reactions) and a React interface.",
					tech: "Prolog, React",
					images: shots("m2blocks", 3),
					ratio: 1.42,
					repo: `${GITHUB}/M2-Blocks`,
					demo: "/m2blocks.mp4",
				},
				{
					id: "streamflix",
					title: "Streamflix",
					desc: "Movie and series catalogue with search, favourites and login. My first large web project, built without AI assistance.",
					tech: "React, TypeScript, TMDB API",
					images: shots("streamflix", 1),
					ratio: 2.47,
					repo: `${GITHUB}/StreamFlix`,
					demo: "/Streamflix.mp4",
				},
			],
		},
		stack: {
			title: "Stack",
			groups: ["Front End", "Back End", "Data", "Infrastructure", "AI and Testing"],
		},
		contact: {
			phrase: "Got an idea? Let's make it real",
			copy: "Copy email",
			copied: "Copied!",
			title: "Let's talk",
			desc: "A project, an offer or just a hello. I answer personally.",
			again: "One more blast",
			name: "Your name",
			email: "Your email",
			msg: "Your message",
			send: "Send",
			sending: "Sending...",
			success: "Done! I will get back to you soon.",
			error: "It could not be sent. Try again or email me.",
			clock: "in Bahía Blanca",
			top: "Back to top",
		},
	},
};
