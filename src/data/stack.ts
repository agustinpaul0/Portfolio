import type { IconType } from "react-icons";
import { FaJava, FaMasksTheater } from "react-icons/fa6";
import {
	SiApollographql, SiClaude, SiCloudflare, SiDocker, SiDrizzle, SiExpress, SiFirebase, SiGit, SiGithubactions,
	SiGooglecloud, SiGraphql, SiGsap, SiHono, SiJavascript, SiJunit5, SiKeras, SiLinux, SiModelcontextprotocol,
	SiMysql, SiNextdotjs, SiNginx, SiNodedotjs, SiPandas, SiPostgresql, SiPython, SiReact, SiScikitlearn,
	SiSocketdotio, SiSpringboot, SiStryker, SiSupabase, SiTailwindcss, SiThreedotjs, SiTypescript, SiVercel,
	SiVitest, SiZod,
} from "react-icons/si";

export interface Tech {
	name: string;
	Icon: IconType;
}

/* Same order as `stack.groups` in content.ts */
export const techGroups: Tech[][] = [
	[
		{ name: "React", Icon: SiReact },
		{ name: "Next.js", Icon: SiNextdotjs },
		{ name: "TypeScript", Icon: SiTypescript },
		{ name: "JavaScript", Icon: SiJavascript },
		{ name: "Tailwind CSS", Icon: SiTailwindcss },
		{ name: "React Native", Icon: SiReact },
		{ name: "Three.js", Icon: SiThreedotjs },
		{ name: "GSAP", Icon: SiGsap },
	],
	[
		{ name: "Node.js", Icon: SiNodedotjs },
		{ name: "Express", Icon: SiExpress },
		{ name: "Hono", Icon: SiHono },
		{ name: "GraphQL", Icon: SiGraphql },
		{ name: "Apollo", Icon: SiApollographql },
		{ name: "Socket.IO", Icon: SiSocketdotio },
		{ name: "Java", Icon: FaJava },
		{ name: "Spring Boot", Icon: SiSpringboot },
	],
	[
		{ name: "PostgreSQL", Icon: SiPostgresql },
		{ name: "MySQL", Icon: SiMysql },
		{ name: "Drizzle ORM", Icon: SiDrizzle },
		{ name: "Supabase", Icon: SiSupabase },
		{ name: "Firebase", Icon: SiFirebase },
		{ name: "Zod", Icon: SiZod },
		{ name: "Python", Icon: SiPython },
		{ name: "pandas", Icon: SiPandas },
	],
	[
		{ name: "Docker", Icon: SiDocker },
		{ name: "Linux", Icon: SiLinux },
		{ name: "nginx", Icon: SiNginx },
		{ name: "Cloudflare", Icon: SiCloudflare },
		{ name: "GitHub Actions", Icon: SiGithubactions },
		{ name: "Google Cloud", Icon: SiGooglecloud },
		{ name: "Vercel", Icon: SiVercel },
		{ name: "Git", Icon: SiGit },
	],
	[
		{ name: "Claude Code", Icon: SiClaude },
		{ name: "MCP", Icon: SiModelcontextprotocol },
		{ name: "scikit-learn", Icon: SiScikitlearn },
		{ name: "Keras", Icon: SiKeras },
		{ name: "Vitest", Icon: SiVitest },
		{ name: "Playwright", Icon: FaMasksTheater },
		{ name: "Stryker", Icon: SiStryker },
		{ name: "JUnit", Icon: SiJunit5 },
	],
];
