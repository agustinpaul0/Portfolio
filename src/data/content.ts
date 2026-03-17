import type { IconType } from "react-icons";
import {
	SiReact,
	SiTypescript,
	SiTailwindcss,
	SiPostgresql,
	SiGit,
	SiDocker,
	SiFigma,
	SiSpringboot,
	SiHtml5,
	SiCss3,
	SiJavascript,
	SiMysql,
	SiLinux,
} from "react-icons/si";
import { DiJava } from "react-icons/di";

export interface ProjectItem {
	id: number;
	title: string;
	desc: string;
	tech: string[];
	background_image: string;
	link_btn_title: string;
	link_url: string;
	demo_video: string;
}

export interface StackItem {
	name: string;
	level: string;
	logo: IconType;
}

export interface EducationItem {
	id: number;
	degree: string;
	institution: string;
	year: string;
	desc: string;
}

export interface Content {
	loading_screen: {
		welcome_message: string;
	};
	nav: {
		home: string;
		experience: string;
		education: string;
		showcase: string;
		contact: string;
	};
	hero: {
		greeting: string;
		role: string;
		description: string;
		portfolio_btn_txt: string;
		cv_btn_txt: string;
		contact_btn_txt: string;
	};
	education: {
		title: string;
		subtitle: string;
	};
	experience: {
		title: string;
		subtitle: string;
	};
	portfolio_showcase: {
		title: string;
		subtitle: string;
		tabs: {
			projects: string;
			stack: string;
		};
	};
	contact: {
		title: string;
		subtitle: string;
		form_title: string;
		desc: string;
		name: string;
		email: string;
		msg: string;
		send: string;
		sending: string;
		success: string;
		error: string;
	};
	data: {
		projects: ProjectItem[];
		stack: StackItem[];
		education: EducationItem[];
		experience: ExperienceItem[];
	};
}

export interface ExperienceItem {
	id: number;
	role: string;
	company: string;
	period: string;
	desc: string;
	tech: string[];
}

export const data: Record<"es" | "en", Content> = {
	es: {
		loading_screen: {
			welcome_message: "¡Hola Mundo!",
		},
		nav: {
			home: "Sobre mí",
			experience: "Experiencia",
			education: "Educación",
			showcase: "Portafolio",
			contact: "Contacto",
		},
		hero: {
			greeting: "Bienvenido/a a mi portafolio",
			role: "Desarrollador Full-Stack",
			description:
				"Experto en análisis técnico y diseño de soluciones. Combino una sólida base en sistemas con tecnologías modernas para crear software eficiente, fiable y de alto rendimiento.",
			portfolio_btn_txt: "Ver proyectos",
			cv_btn_txt: "Descargar CV",
			contact_btn_txt: "Contactarme",
		},
		education: {
			title: "Formación Académica",
			subtitle: "Estudios",
		},
		experience: {
			title: "Experiencia Profesional",
			subtitle: "Trayectoria laboral",
		},
		portfolio_showcase: {
			title: "Portafolio",
			subtitle: "Mi trabajo, habilidades y certificaciones",
			tabs: {
				projects: "Proyectos",
				stack: "Tecnologías",
			},
		},
		contact: {
			title: "Contacto",
			subtitle: "¿Listo para empezar?",
			form_title: "¡Vamos a conectar!",
			desc: "Si tenés un proyecto en mente o simplemente querés saludarme, envíame un mensaje.",
			name: "Tu Nombre",
			email: "Tu Email",
			msg: "Tu Mensaje",
			send: "Enviar Mensaje",
			sending: "Enviando...",
			success: "¡Mensaje enviado con éxito!",
			error: "Hubo un error al enviar el mensaje.",
		},
		data: {
			projects: [
				{
					id: 1,
					title: "Sistema de Gestión de Stock",
					desc: "Aplicación web full-stack orientada a comercios para la gestión de productos, ventas, clientes y transacciones. Incluye control de stock, registro de ingresos y gastos, panel de estadísticas y autenticación con roles y vistas diferenciadas según permisos. Backend desarrollado en Java con Quarkus y PostgreSQL, frontend en React con TypeScript y Tailwind CSS. Proyecto en proceso de migración y mejora continua.",
					tech: [
						"React",
						"TypeScript",
						"Tailwind CSS",
						"Java",
						"Quarkus",
						"PostgreSQL",
						"Docker",
						"Shell Script",
						"REST Integration",
					],
					background_image: "GreatPhonesBB-banner.jpeg",
					link_url: "https://github.com/agustinpaul0/",
					link_btn_title: "Ver repositorio",
					demo_video: "/GreatPhonesBB.mp4",
				},
				{
					id: 2,
					title: "Super Mario Bros – Java Nativo desde Cero",
					desc: "Videojuego 2D inspirado en Super Mario Bros desarrollado íntegramente en Java nativo, sin el uso de frameworks o motores de juego. Diseño de arquitectura orientada a objetos aplicando principios SOLID y Clean Code, junto con múltiples patrones de diseño. Implementación de concurrencia para el manejo del game loop, animaciones, entrada del usuario y lógica del juego. Persistencia de datos y ranking mediante Java Serializable y modelado del sistema con UML. Proyecto desarrollado de forma colaborativa, enfocado en robustez, mantenibilidad y escalabilidad del código.",
					tech: [
						"Java (Native)",
						"OOP",
						"Concurrency",
						"Design Patterns",
						"SOLID",
						"Clean Code",
						"UML",
					],
					background_image: "super-mario-bros-banner.jpeg",
					link_url: "https://github.com/agustinpaul0/SuperMarioBros",
					link_btn_title: "Ver repositorio",
					demo_video: "/Super-Mario-Bros.mp4",
				},
				{
					id: 3,
					title: "Streamflix – Clon de Netflix",
					desc: "Single Page Application inspirada en Netflix, desarrollada con React, TypeScript y Tailwind CSS. Implementa exploración de contenido, búsqueda avanzada, sistema de favoritos y flujo de autenticación utilizando tokens de sesión de TMDB. Optimización de rendimiento mediante lazy loading y React Suspense. Aplicación mobile-first desplegada en Vercel.",
					tech: [
						"React",
						"TypeScript",
						"Tailwind CSS",
						"Context API",
						"React Router",
						"TMDB API",
						"Vercel",
					],
					background_image: "streamflix-banner.jpeg",
					link_url: "https://github.com/agustinpaul0/StreamFlix",
					link_btn_title: "Ver repositorio",
					demo_video: "/Streamflix.mp4",
				},
				{
					id: 4,
					title: "Aplicación Web React + Prolog",
					desc: "Aplicación web que integra un frontend desarrollado en React con un motor lógico implementado en Prolog. El proyecto explora la resolución de problemas mediante programación declarativa y razonamiento basado en reglas, combinando paradigmas imperativos y lógicos. Incluye documentación técnica detallada en el repositorio.",
					tech: ["React", "JavaScript", "Prolog", "Logic Programming"],
					background_image: "m2-blocks-banner.jpeg",
					link_url: "https://github.com/agustinpaul0/M2-Blocks",
					link_btn_title: "Ver repositorio",
					demo_video: "/m2blocks.mp4",
				},
			],
			stack: [
				{ name: "React", level: "Intermedio", logo: SiReact },
				{ name: "HTML5", level: "Intermedio", logo: SiHtml5 },
				{ name: "CSS3", level: "Intermedio", logo: SiCss3 },
				{ name: "Tailwind CSS", level: "Intermedio", logo: SiTailwindcss },
				{ name: "JavaScript", level: "Intermedio", logo: SiJavascript },
				{ name: "TypeScript", level: "Intermedio", logo: SiTypescript },
				{ name: "Spring Boot", level: "Básico", logo: SiSpringboot },
				{ name: "Java", level: "Avanzado", logo: DiJava },
				{ name: "PostgreSQL", level: "Intermedio", logo: SiPostgresql },
				{ name: "MySQL", level: "Intermedio", logo: SiMysql },
				{ name: "Git / GitHub", level: "Intermedio", logo: SiGit },
				{ name: "Docker", level: "Básico", logo: SiDocker },
				{ name: "Figma", level: "Básico", logo: SiFigma },
				{ name: "Linux", level: "Intermedio", logo: SiLinux },
			],
			education: [
				{
					id: 1,
					degree: "Licenciatura en Ciencias de la Computación",
					institution: "Universidad Nacional del Sur",
					year: "2023 - Presente",
					desc: "Formación en programación imperativa, orientada a objetos y lógica, con experiencia en Pascal, C, Java y Prolog. Conocimientos en estructuras de datos, algoritmos, patrones de diseño (incluyendo principios SOLID), desarrollo de interfaces gráficas y videojuegos 2D. Experiencia en sistemas operativos, Linux, manejo de memoria, threads y shell scripting. Capacitado en análisis y diseño de sistemas, elicitación de requerimientos, métodos de cómputo científico y estadística, con sólidas bases matemáticas y lógicas. Manejo de bases de datos relacionales con SQL, MySQL y PostgreSQL, incluyendo diseño de esquemas y normalización. Experiencia en proyectos individuales y grupales, trabajando de manera colaborativa mediante Git y GitHub para control de versiones y coordinación de equipos.",
				},
				{
					id: 2,
					degree: "Desarrollador Full-Stack",
					institution: "Autodidacta",
					year: "2023 - Presente",
					desc: "Desarrollo full-stack autodidacta enfocado en aplicaciones web modernas. Experiencia en construcción de APIs RESTful con autenticación JWT, contenerización con Docker y Docker Compose, y manejo de PostgreSQL. Desarrollo frontend con React, JavaScript, TypeScript y Tailwind CSS para crear aplicaciones SPA responsive. Conocimientos en protocolos de internet, seguridad del navegador, integración frontend-backend, diseño de endpoints y despliegue de aplicaciones en producción.",
				},
				{
					id: 3,
					degree: "Inglés – Nivel Avanzado (C1)",
					institution: "Cambridge Assessment English",
					year: "2011 - Presente",
					desc: "Certificación Cambridge Advanced nivel C1 otorgada por Cambridge Assessment English, complementada con Cambridge First Certificate for Schools nivel B2. Competencia profesional en comunicación técnica oral y escrita, capacidad para interpretar documentación especializada en el ámbito tecnológico y colaborar eficazmente en entornos de trabajo internacionales. Más de 10 años de formación continua en lengua inglesa.",
				},
			],
			experience: [
				{
					id: 1,
					role: "Desarrollador Full-Stack (Contractor)",
					company: "WeDevelop (Robotic Crew)",
					period: "2026 - Presente",
					desc: "Desarrollo de aplicaciones web y mobile en entornos productivos para diversos clientes, trabajando bajo modalidad contractor en equipos distribuidos. Participación en el diseño e implementación de arquitecturas modernas basadas en SSR y CSR con Next.js, desarrollo de APIs escalables con GraphQL y Node.js, e integración completa frontend-backend. Experiencia en contenerización de servicios utilizando Docker y Docker Compose para entornos consistentes de desarrollo y despliegue. Enfoque en performance, mantenibilidad y experiencia de usuario (UX/UI), colaborando en entornos ágiles con equipos distribuidos.",
					tech: [
						"Next.js",
						"React",
						"TypeScript",
						"Tailwind CSS",
						"Node.js",
						"Express.js",
						"GraphQL",
						"Apollo Server",
						"Apollo Client",
						"PostgreSQL",
						"OpenAPI",
						"Zod",
						"Zustand",
						"React Native",
						"Android Studio",
						"Firebase",
						"Google Cloud",
						"Docker",
						"Docker Compose",
						"Figma",
						"SSR / CSR",
						"UX/UI",
					],
				},
			],
		},
	},
	en: {
		loading_screen: {
			welcome_message: "Hello World!",
		},
		nav: {
			home: "About me",
			experience: "Experience",
			education: "Education",
			showcase: "Portfolio",
			contact: "Contact",
		},
		hero: {
			greeting: "Welcome to my portfolio",
			role: "Full Stack Developer",
			description:
				"Expert in technical analysis and solution design. I combine a strong systems background with modern technologies to create efficient, reliable, and high-performance software.",
			portfolio_btn_txt: "See projects",
			cv_btn_txt: "Download CV",
			contact_btn_txt: "Contact me",
		},
		education: {
			title: "Academic Background",
			subtitle: "Studies",
		},
		experience: {
			title: "Professional Experience",
			subtitle: "Career path",
		},
		portfolio_showcase: {
			title: "Portfolio",
			subtitle: "My work, skills, and certifications",
			tabs: {
				projects: "Projects",
				stack: "Tech Stack",
			},
		},
		contact: {
			title: "Get in Touch",
			subtitle: "Ready to start?",
			form_title: "Let's connect!",
			desc: "If you have a project in mind or just want to say hi, send me a message.",
			name: "Your Name",
			email: "Your Email",
			msg: "Your Message",
			send: "Send Message",
			sending: "Sending...",
			success: "Message sent successfully!",
			error: "There was an error sending the message.",
		},
		data: {
			projects: [
				{
					id: 1,
					title: "Stock Management System",
					desc: "Full-stack web application oriented to retail businesses for managing products, sales, customers, and transactions. Includes inventory control, income and expense tracking, statistics dashboard, and authentication with role-based differentiated views and permissions. Backend developed in Java with Quarkus and PostgreSQL, frontend in React with TypeScript and Tailwind CSS. Project currently undergoing migration and continuous improvement.",
					tech: [
						"React",
						"TypeScript",
						"Tailwind CSS",
						"Java",
						"Quarkus",
						"PostgreSQL",
						"Docker",
						"Shell Script",
						"REST Integration",
					],
					background_image: "GreatPhonesBB-banner.jpeg",
					link_url: "https://github.com/agustinpaul0/",
					link_btn_title: "View repository",
					demo_video: "/GreatPhonesBB.mp4",
				},
				{
					id: 2,
					title: "Super Mario Bros – Pure Native Java from Scratch",
					desc: "2D video game inspired by Super Mario Bros developed entirely in pure native Java, without using frameworks or game engines. Object-oriented architecture design applying SOLID principles and Clean Code, along with multiple design patterns. Concurrency implementation for handling the game loop, animations, user input, and game logic. Data persistence and ranking system using Java Serializable and system modeling with UML. Project developed collaboratively, focused on code robustness, maintainability, and scalability.",
					tech: [
						"Java (Native)",
						"OOP",
						"Concurrency",
						"Design Patterns",
						"SOLID",
						"Clean Code",
						"UML",
					],
					background_image: "super-mario-bros-banner.jpeg",
					link_url: "https://github.com/agustinpaul0/SuperMarioBros",
					link_btn_title: "View repository",
					demo_video: "/Super-Mario-Bros.mp4",
				},
				{
					id: 3,
					title: "Streamflix – Netflix Clone",
					desc: "Single Page Application inspired by Netflix, developed with React, TypeScript, and Tailwind CSS. Implements content browsing, advanced search, favorites system, and authentication flow using TMDB session tokens. Performance optimization through lazy loading and React Suspense. Mobile-first application deployed on Vercel.",
					tech: [
						"React",
						"TypeScript",
						"Tailwind CSS",
						"Context API",
						"React Router",
						"TMDB API",
						"Vercel",
					],
					background_image: "streamflix-banner.jpeg",
					link_url: "https://github.com/agustinpaul0/StreamFlix",
					link_btn_title: "View repository",
					demo_video: "/Streamflix.mp4",
				},
				{
					id: 4,
					title: "React + Prolog Web Application",
					desc: "Web application integrating a React frontend with a logic engine implemented in Prolog. The project explores problem-solving through declarative programming and rule-based reasoning, combining imperative and logic paradigms. Includes detailed technical documentation in the repository.",
					tech: [
						"React",
						"JavaScript",
						"Prolog",
						"Logic Programming",
					],
					background_image: "m2-blocks-banner.jpeg",
					link_url: "https://github.com/agustinpaul0/M2-Blocks",
					link_btn_title: "View repository",
					demo_video: "/m2blocks.mp4",
				},
			],
			stack: [
				{ name: "React", level: "Intermediate", logo: SiReact },
				{ name: "HTML5", level: "Intermediate", logo: SiHtml5 },
				{ name: "CSS3", level: "Intermediate", logo: SiCss3 },
				{ name: "Tailwind CSS", level: "Intermediate", logo: SiTailwindcss },
				{ name: "JavaScript", level: "Intermediate", logo: SiJavascript },
				{ name: "TypeScript", level: "Intermediate", logo: SiTypescript },
				{ name: "Spring Boot", level: "Basic", logo: SiSpringboot },
				{ name: "Java", level: "Advanced", logo: DiJava },
				{ name: "PostgreSQL", level: "Intermediate", logo: SiPostgresql },
				{ name: "MySQL", level: "Intermediate", logo: SiMysql },
				{ name: "Git / GitHub", level: "Intermediate", logo: SiGit },
				{ name: "Docker", level: "Basic", logo: SiDocker },
				{ name: "Figma", level: "Basic", logo: SiFigma },
				{ name: "Linux", level: "Intermediate", logo: SiLinux },
			],
			education: [
				{
					id: 1,
					degree: "Bachelor's Degree in Computer Science",
					institution: "Universidad Nacional del Sur",
					year: "2023 - Present",
					desc: "Training in imperative, object-oriented, and logic programming, with experience in Pascal, C, Java, and Prolog. Knowledge of data structures, algorithms, design patterns (including SOLID principles), GUI development, and 2D game development. Experience with operating systems, Linux, memory management, threads, and shell scripting. Skilled in systems analysis and design, requirements elicitation, scientific computing methods, and statistics, with strong mathematical and logical foundations. Proficient in relational database management with SQL, MySQL, and PostgreSQL, including schema design and normalization. Experience in individual and group projects, working collaboratively using Git and GitHub for version control and team coordination.",
				},
				{
					id: 2,
					degree: "Full-Stack Developer",
					institution: "Self-Taught",
					year: "2023 - Present",
					desc: "Self-taught full-stack development focused on modern web applications. Experience building RESTful APIs with JWT authentication, containerization with Docker and Docker Compose, and PostgreSQL management. Frontend development with React, JavaScript, TypeScript, and Tailwind CSS to create responsive SPA applications. Knowledge of internet protocols, browser security, frontend-backend integration, endpoint design, and production application deployment.",
				},
				{
					id: 3,
					degree: "English – Advanced Level (C1)",
					institution: "Cambridge Assessment English",
					year: "2011 - Present",
					desc: "Cambridge Advanced C1 certification awarded by Cambridge Assessment English, complemented by Cambridge First Certificate for Schools B2 level. Professional competence in technical oral and written communication, ability to interpret specialized documentation in the technology field, and effective collaboration in international work environments. Over 10 years of continuous English language training.",
				},
			],
			experience: [
				{
					id: 1,
					role: "Full Stack Developer (Contractor)",
					company: "WeDevelop (Robotic Crew)",
					period: "2026 - Present",
					desc: "Working as a Full Stack Developer contractor on scalable web and mobile applications for different clients. Involved in designing and implementing modern architectures using SSR and CSR with Next.js, building robust GraphQL APIs with Node.js, and handling full frontend-backend integration. Experienced in containerizing services using Docker and Docker Compose to ensure consistent development and deployment environments. Focused on performance, maintainability, and user experience (UX/UI) within distributed agile teams.",
					tech: [
						"Next.js",
						"React",
						"TypeScript",
						"Tailwind CSS",
						"Node.js",
						"Express.js",
						"GraphQL",
						"Apollo Server",
						"Apollo Client",
						"PostgreSQL",
						"OpenAPI",
						"Zod",
						"Zustand",
						"React Native",
						"Android Studio",
						"Firebase",
						"Google Cloud",
						"Docker",
						"Docker Compose",
						"Figma",
						"SSR / CSR",
						"UX/UI",
					],
				},
			],
		},
	},
};
