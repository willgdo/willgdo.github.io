import { AnimatedDots } from "../common/AnimatedDots/AnimatedDots";
import { LanguageToggle } from "../common/LanguageToggle/LanguageToggle";
import { useLanguage } from "../../context/LanguageContext";
import "./Hero.css";

interface HeroProps {
  onOpenPanel: () => void;
}

const heroCopy = {
  pt: {
    greeting: "Willian Oliveira",
    role: "Software Developer",
    bio: "Desenvolvedor de software com 9+ anos de experiência. Arquiteturas de UI escaláveis, código limpo, alta performance e a melhor experiência de usuário.",
    openAria: "Abrir mais informações",
    openLabel: "Explorar",
  },
  en: {
    greeting: "Willian Oliveira",
    role: "Software Developer",
    bio: "Software developer with 9+ years of experience. Building scalable UI architectures, clean code, high performance, and great user experiences.",
    openAria: "Open more information",
    openLabel: "Explore",
  },
};

const stackItems = [
  // { id: "html5", label: "HTML5" },
  // { id: "css3", label: "CSS3" },
  // { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "react", label: "React" },
  { id: "redux", label: "Redux" },
  { id: "nextjs", label: "Next.js" },
  { id: "nodejs", label: "Node.js" },
  { id: "playwright", label: "Playwright" },
  { id: "jest", label: "Jest" },
];

const getStackIconUrl = (stack: string) =>
  stack === "jest"
    ? `https://raw.githubusercontent.com/devicons/devicon/master/icons/${stack}/${stack}-plain.svg`
    : `https://raw.githubusercontent.com/devicons/devicon/master/icons/${stack}/${stack}-original.svg`;

export function Hero({ onOpenPanel }: HeroProps) {
  const { language } = useLanguage();
  const t = heroCopy[language];

  return (
    <section className="hero">
      <AnimatedDots />

      <div className="hero-lang">
        <LanguageToggle />
      </div>

      <div className="hero-content">
        <div className="hero-avatar-wrapper">
          <img
            src="/assets/foto_perfil.jpeg"
            alt="Willian Oliveira"
            className="hero-avatar"
          />
        </div>

        <p className="hero-name">{t.greeting}</p>
        <h1 className="hero-title">{t.role}</h1>
        <p className="hero-bio">{t.bio}</p>

        <div className="hero-stack">
          {stackItems.map(({ id, label }) => (
            <div key={id} className="hero-stack-item" title={label}>
              <img
                src={getStackIconUrl(id)}
                alt={label}
                className={"hero-stack-icon"}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="hero-open-btn"
        onClick={onOpenPanel}
        aria-label={t.openAria}
      >
        <span className="hero-open-label">{t.openLabel}</span>
        <span className="hero-open-chevrons" aria-hidden="true">
          &raquo;
        </span>
      </button>
    </section>
  );
}
