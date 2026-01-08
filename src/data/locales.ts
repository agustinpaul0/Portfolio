export interface ProjectItem {
  id: number;
  title: string;
  desc: string;
  tech: string[];
  image: string;
  link: string;
}

export interface CertificateItem {
  id: number;
  name: string;
  issuer: string;
  date: string;
  image: string;
}

export interface StackItem {
  name: string;
  level: string;
}

export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  year: string;
  desc: string;
}

export interface Translation {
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
  tabs: {
    projects: string;
    stack: string;
    certs: string;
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
    certificates: CertificateItem[];
    education: EducationItem[];
  };
}

export const resources: Record<"es" | "en", Translation> = {
  es: {
    loading_screen: {
      welcome_message: "¡Bienvenida/o! \n\n Hago cosas que funcionan (en mi máquina, al menos).",
    },
    nav: {
      home: "Sobre mí",
      education: "Educación",
      showcase: "Portafolio",
      contact: "Contacto",
    },
    hero: {
      greeting: "BIENVENIDA/O A MI PORTAFOLIO",
      role: "Desarrollador Full Stack",
      description: "Experto en análisis técnico y diseño de soluciones. Combino una sólida base en sistemas con tecnologías modernas para crear software eficiente, fiable y de alto rendimiento.",
      portfolio_btn_txt: "Ver proyectos",
      cv_btn_txt: "Descargar CV",
      contact_btn_txt: "Contactarme",
    },
    education: {
      title: "Formación Académica",
      subtitle: "Estudios",
    },
    tabs: {
      projects: "Proyectos",
      stack: "Tecnologías",
      certs: "Certificaciones",
    },
    contact: {
      title: "Contacto",
      subtitle: "¿Listo para empezar?",
      form_title: "¡Vamos a conectar!",
      desc: "Si tienes un proyecto en mente o simplemente quieres saludar, envíame un mensaje.",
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
        { name: "React", level: "Avanzado" },
        { name: "TypeScript", level: "Avanzado" },
        { name: "Tailwind CSS", level: "Avanzado" },
        { name: "Node.js", level: "Intermedio" },
        { name: "PostgreSQL", level: "Intermedio" },
        { name: "Git / GitHub", level: "Avanzado" },
        { name: "Figma", level: "Intermedio" },
        { name: "Docker", level: "Básico" },
      ],
      certificates: [
        {
          id: 1,
          name: "Full Stack Developer",
          issuer: "Coderhouse",
          date: "2023",
          image:
            "https://images.unsplash.com/photo-1589330694653-4a8b243e3d27?q=80&w=2670&auto=format&fit=crop",
        },
        {
          id: 2,
          name: "React Js Advanced",
          issuer: "Udemy",
          date: "2022",
          image:
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2670&auto=format&fit=crop",
        },
      ],
      education: [
        {
          id: 1,
          degree: "Ingeniería en Sistemas",
          institution: "Universidad Tecnológica Nacional",
          year: "2019 - Presente",
          desc: "Formación sólida en algoritmos, estructuras de datos y arquitectura de software. Especialización en metodologías ágiles.",
        },
        {
          id: 2,
          degree: "Desarrollador Web Full Stack",
          institution: "Coderhouse",
          year: "2023",
          desc: "Bootcamp intensivo (+300 horas) enfocado en MERN Stack (MongoDB, Express, React, Node.js) y desarrollo de proyectos prácticos.",
        },
      ],
    },
  },
  en: {
    loading_screen: {
      welcome_message: "Welcome! \n\n I make things that work. (On my machine, at least).",
    },
    nav: {
      home: "About me",
      education: "Education",
      showcase: "Portfolio",
      contact: "Contact",
    },
    hero: {
      greeting: "WELCOME TO MY PORTFOLIO",
      role: "Full Stack Developer",
      description: "Expert in technical analysis and solution design. I combine a strong systems background with modern technologies to create efficient, reliable, and high-performance software.",
      portfolio_btn_txt: "See projects",
      cv_btn_txt: "Download CV",
      contact_btn_txt: "Contact me",
    },
    education: {
      title: "Academic Background",
      subtitle: "Studies",
    },
    tabs: {
      projects: "Projects",
      stack: "Tech Stack",
      certs: "Certifications",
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
        { name: "React", level: "Advanced" },
        { name: "TypeScript", level: "Advanced" },
        { name: "Tailwind CSS", level: "Advanced" },
        { name: "Node.js", level: "Intermediate" },
        { name: "PostgreSQL", level: "Intermediate" },
        { name: "Git / GitHub", level: "Advanced" },
        { name: "Figma", level: "Intermediate" },
        { name: "Docker", level: "Basic" },
      ],
      certificates: [
        {
          id: 1,
          name: "Full Stack Developer",
          issuer: "Coderhouse",
          date: "2023",
          image:
            "https://images.unsplash.com/photo-1589330694653-4a8b243e3d27?q=80&w=2670&auto=format&fit=crop",
        },
        {
          id: 2,
          name: "React Js Advanced",
          issuer: "Udemy",
          date: "2022",
          image:
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2670&auto=format&fit=crop",
        },
      ],
      education: [
        {
          id: 1,
          degree: "Systems Engineering",
          institution: "National Technological University",
          year: "2019 - Present",
          desc: "Strong background in algorithms, data structures, and software architecture. Specialization in agile methodologies.",
        },
        {
          id: 2,
          degree: "Full Stack Web Developer",
          institution: "Coderhouse",
          year: "2023",
          desc: "Intensive bootcamp (+300 hours) focused on MERN Stack (MongoDB, Express, React, Node.js) and practical project development.",
        },
      ],
    },
  },
};
