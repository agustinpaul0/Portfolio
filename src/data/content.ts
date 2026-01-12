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
	image: string;
	link: string;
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
	portfolio_showcase: {
		title: string;
		subtitle: string;
		tabs: {
			projects: string;
			stack: string;
			certs: string;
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
	};
}

export const data: Record<"es" | "en", Content> = {
	es: {
		loading_screen: {
			welcome_message: "¡Hola Mundo!",
		},
		nav: {
			home: "Sobre mí",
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
		portfolio_showcase: {
			title: "Portafolio",
			subtitle: "Mi trabajo, habilidades y certificaciones",
			tabs: {
				projects: "Proyectos",
				stack: "Tecnologías",
				certs: "Certificaciones",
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
					title: "Dashboard Financiero",
					desc: "Plataforma de gestión de activos con gráficos en tiempo real y autenticación segura.",
					tech: ["React", "TypeScript", "Tailwind", "Recharts"],
					image:
						"https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
					link: "#",
				},
				{
					id: 2,
					title: "E-Commerce Tech",
					desc: "Tienda online completa con carrito de compras, pasarela de pagos y panel de administración.",
					tech: ["Next.js", "Stripe", "Zustand"],
					image:
						"https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=2606&auto=format&fit=crop",
					link: "#",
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
					desc: "Formación continua en lengua inglesa durante más de 10 años. Nivel avanzado certificado por Cambridge Assessment English: Advanced (CAE – C1), con certificación Cambridge B2 First Certificate For Schools obtenida previamente. Competencia profesional para la comunicación oral y escrita en contextos técnicos, lectura y comprensión de documentación especializada, y participación en entornos de trabajo internacionales.",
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
		portfolio_showcase: {
			title: "Portfolio",
			subtitle: "My work, skills, and certifications",
			tabs: {
				projects: "Projects",
				stack: "Tech Stack",
				certs: "Certifications",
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
					title: "Finance Dashboard",
					desc: "Asset management platform with real-time charts and secure authentication.",
					tech: ["React", "TypeScript", "Tailwind", "Recharts"],
					image:
						"https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
					link: "#",
				},
				{
					id: 2,
					title: "Tech E-Commerce",
					desc: "Full online store with shopping cart, payment gateway, and admin dashboard.",
					tech: ["Next.js", "Stripe", "Zustand"],
					image:
						"https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=2606&auto=format&fit=crop",
					link: "#",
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
					desc: "Continuous English language education for over 10 years. Advanced proficiency certified by Cambridge Assessment English: Advanced (CAE – C1), with Cambridge B2 First Certificate for Schools certification obtained previously. Professional competence in written and spoken communication within technical contexts, including reading and understanding technical documentation and collaborating in international work environments.",
				},
			],
		},
	},
};
