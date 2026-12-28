import type {
  TabId,
  LocalizedText,
  SkillGroup,
  EducationItem,
  CertificationItem,
  ExperienceItem,
  ContactLink,
} from "../types/portfolio";

export const navTabs: { id: TabId; label: LocalizedText }[] = [
  { id: "about", label: { pt: "Sobre", en: "About" } },
  { id: "education", label: { pt: "Formação", en: "Education" } },
  { id: "experience", label: { pt: "Experiência", en: "Experience" } },
  { id: "contact", label: { pt: "Contato", en: "Contact" } },
];

export const uiText = {
  back: { pt: "Início", en: "Home" },
  downloadCv: { pt: "Baixar CV", en: "Download CV" },
  about: {
    title: { pt: "Sobre", en: "About" },
    greeting: { pt: "Hello, my friend!", en: "Hello, my friend!" },
    paragraphs: {
      pt: [
        "Eu sou Willian (mas pode me chamar de Will). Tenho 31 anos, moro em São Paulo, sou casado e pai de um mini adolescente! Além da tecnologia, outra grande paixão é a aviação: em 2022 tirei minha licença de piloto.",
        "Hoje, com quase uma década de experiência como desenvolvedor, venho atuando principalmente no front-end com foco em ReactJS, TypeScript, Microfrontends e Arquitetura de UI, sempre buscando soluções limpas, escaláveis e de alta performance.",
        "Sou curioso, gosto de aprender na prática construindo projetos paralelos e me adapto com facilidade a diferentes equipes e desafios.",
      ],
      en: [
        "I'm Willian (feel free to call me Will). I'm 31 years old, based in São Paulo, married, and a proud dad! Besides technology, aviation is another big passion of mine: in 2022 I earned my private pilot license.",
        "With nearly a decade of experience as a software developer, I focus primarily on front-end engineering with ReactJS, TypeScript, Microfrontends, and UI Architecture — always aiming for clean, scalable, high-performance solutions.",
        "I'm curious by nature, love learning by building side projects, and adapt easily to different teams and engineering challenges.",
      ],
    },
    factsTitle: { pt: "Resumo rápido", en: "Quick facts" },
    facts: [
      {
        label: { pt: "Experiência", en: "Experience" },
        value: { pt: "10+ anos", en: "10+ years" },
      },
      {
        label: { pt: "Foco", en: "Focus" },
        value: { pt: "UI & Performance", en: "UI & Performance" },
      },
      {
        label: { pt: "Base", en: "Location" },
        value: { pt: "São Paulo, BR", en: "São Paulo, BR" },
      },
      {
        label: { pt: "Hobby", en: "Hobby" },
        value: { pt: "Aviação (PP)", en: "Aviation (PPL)" },
      },
    ],
    skillsTitle: {
      pt: "Tecnologias & Ferramentas",
      en: "Technologies & Tools",
    },
    cta: {
      pt: "Se quiser saber mais, conversar sobre arquitetura web ou novos desafios, fique à vontade para entrar em contato!",
      en: "If you want to learn more, talk about web architecture, or discuss new opportunities, feel free to reach out!",
    },
  },
  education: {
    title: {
      pt: "Formação & Especializações",
      en: "Education & Specializations",
    },
    subtitle: {
      pt: "Experiências acadêmicas e cursos complementares que contribuíram para minha trajetória.",
      en: "Academic background and complementary courses that shaped my career.",
    },
    academicTitle: { pt: "Formação Acadêmica", en: "Academic Background" },
    certTitle: {
      pt: "Certificações & Complementares",
      en: "Certifications & Courses",
    },
  },
  experience: {
    title: { pt: "Experiência", en: "Experience" },
    subtitle: {
      pt: "Minhas experiências profissionais, destacando cargos, empresas e períodos de atuação.",
      en: "My professional journey, highlighting roles, companies, and timelines.",
    },
  },
  contact: {
    title: { pt: "Vamos conversar?", en: "Let's talk?" },
    subtitle: {
      pt: "Sinta-se à vontade para me chamar para oportunidades ou apenas trocar uma ideia sobre arquitetura e código.",
      en: "Feel free to reach out about opportunities or just chat about architecture and code.",
    },
  },
};

export const skillGroups: SkillGroup[] = [
  {
    title: { pt: "Frontend", en: "Frontend" },
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Microfrontends",
      "Design Systems",
      "Web Performance",
    ],
  },
  {
    title: { pt: "Backend", en: "Backend" },
    items: ["Node.js", "Python"],
  },
  {
    title: { pt: "Testing & Observability", en: "Testing & Observability" },
    items: ["Jest", "Playwright", "DataDog", "Dynatrace", "Grafana"],
  },
  {
    title: { pt: "DevOps & Tooling", en: "DevOps & Tooling" },
    items: ["Git", "Vite", "CI/CD Pipelines"],
  },
];

export const educationList: EducationItem[] = [
  {
    id: "puc",
    title: {
      pt: "Pós-graduação em Inteligência Artificial e Aprendizado de Máquina",
      en: "Postgraduate Degree in Artificial Intelligence & Machine Learning",
    },
    institution: "PUC Minas",
    badge: { pt: "Pós-graduação", en: "Postgraduate" },
  },
  {
    id: "fatec",
    title: {
      pt: "Graduação em Análise e Desenvolvimento de Sistemas",
      en: "B.S. in Systems Analysis and Development",
    },
    institution: "FATEC Ipiranga",
    badge: { pt: "Graduação", en: "Undergraduate" },
  },
  {
    id: "slec",
    title: {
      pt: "Programa de intercâmbio (inglês) — Queenstown, Nova Zelândia",
      en: "English Exchange Program — Queenstown, New Zealand",
    },
    institution: "SLEC - Southern Lakes English College",
    badge: { pt: "Intercâmbio", en: "Exchange" },
  },
];

export const certificationList: CertificationItem[] = [
  {
    id: "udemy-algo",
    title: {
      pt: "JavaScript: Algoritmos + Estruturas de dados",
      en: "JavaScript: Algorithms & Data Structures",
    },
    issuer: "Udemy",
  },
  {
    id: "udemy-web",
    title: {
      pt: "Desenvolvimento web moderno com JavaScript",
      en: "Modern Web Development with JavaScript",
    },
    issuer: "Udemy",
  },
];

export const experienceList: ExperienceItem[] = [
  {
    id: "gft",
    company: "GFT Technologies @Deutsche Bank",
    logo: "/assets/gft_logo.jpg",
    role: { pt: "Desenvolvedor Front-End II", en: "Front-End Developer II" },
    period: { pt: "Nov/2026 - Atual", en: "Nov/2026 - Present" },
    location: "São Paulo",
    workModel: { pt: "Remoto", en: "Remote" },
    description: {
      pt: "Desenvolvimento e evolução de aplicações web corporativas com foco em escalabilidade, qualidade de código e experiência do usuário.",
      en: "Building and evolving enterprise web applications focused on scalability, code quality, and user experience.",
    },
  },
  {
    id: "globant",
    company: "Globant @McKinsey & Company",
    logo: "/assets/globant_logo.jpeg",
    role: { pt: "Senior Web UI Developer", en: "Senior Web UI Developer" },
    period: { pt: "Período anterior", en: "Previous role" },
    location: "São Paulo",
    workModel: { pt: "Remoto", en: "Remote" },
    description: {
      pt: "Atuação em projetos globais com React, TypeScript e arquitetura de UI moderna em times multidisciplinares.",
      en: "Working on global projects using React, TypeScript, and modern UI architecture across multidisciplinary teams.",
    },
  },
  {
    id: "visto",
    company: "Visto Tecnologia",
    logo: "/assets/visto_logo.jpeg",
    role: { pt: "Senior Software Developer", en: "Senior Software Developer" },
    period: { pt: "Período anterior", en: "Previous role" },
    location: "São Paulo",
    workModel: { pt: "Remoto", en: "Remote" },
    description: {
      pt: "Desenvolvimento full-cycle de interfaces e arquiteturas front-end escaláveis.",
      en: "Full-cycle development of interfaces and scalable front-end architectures.",
    },
  },
];

export const contactLinks: ContactLink[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "wa.me/+5511965526415",
    url: "https://wa.me/5511965526415",
    icon: "whatsapp",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "/in/willoliveira737",
    url: "https://www.linkedin.com/in/willoliveira737",
    icon: "linkedin",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@willgdo",
    url: "https://github.com/willgdo",
    icon: "github",
  },
  {
    id: "codepen",
    label: "CodePen",
    handle: "codepen.io/willgdo",
    url: "https://codepen.io/willgdo",
    icon: "codepen",
  },
];
