import { Github, Linkedin, Mail } from "lucide-react";

export const navLinks = [
  { name: "Inicio", href: "#home" },
  { name: "Habilidades", href: "#skills" },
  { name: "Proyectos", href: "#projects" },
  { name: "Contacto", href: "#contact" },
];

export const skills = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Next.js",
  "Figma",
  "Git",
];

export const projects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    desc: "Panel administrativo completo con gráficos y gestión de usuarios.",
    tech: ["React", "Tailwind", "Recharts"],
    link: "#",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Crypto Wallet App",
    desc: "Aplicación web para seguimiento de criptomonedas en tiempo real.",
    tech: ["TypeScript", "API Integration", "Framer Motion"],
    link: "#",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2664&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "SaaS Landing Page",
    desc: "Landing page de alta conversión con animaciones modernas.",
    tech: ["Next.js", "GSAP", "Tailwind"],
    link: "#",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=2669&auto=format&fit=crop",
  },
];

export const socialLinks = [
  { icon: Github, href: "https://github.com" },
  { icon: Linkedin, href: "https://linkedin.com" },
  { icon: Mail, href: "mailto:tu@email.com" },
];
