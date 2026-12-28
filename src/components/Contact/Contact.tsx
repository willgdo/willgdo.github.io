import { useLanguage } from "../../context/LanguageContext";
import { uiText, contactLinks } from "../../data/portfolioData";
import "./Contact.css";

const iconMap: Record<string, string> = {
  whatsapp: "/icons/whatsapp.png",
  linkedin: "/icons/linkedin.png",
  github: "/icons/github.png",
  codepen: "/icons/codepen.png",
};

export function Contact() {
  const { language } = useLanguage();
  const t = uiText.contact;

  return (
    <section className="contact-section">
      <header className="section-header">
        <h2 className="section-title">{t.title[language]}</h2>
        <p className="section-subtitle">{t.subtitle[language]}</p>
      </header>

      <div className="contact-grid">
        {contactLinks.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="contact-main">
              <div className="contact-icon-wrapper">
                <img
                  src={iconMap[link.icon]}
                  alt={`Ícone ${link.label}`}
                  className="contact-icon"
                  loading="lazy"
                />
              </div>
              <div className="contact-info">
                <span className="contact-label">{link.label}</span>
                <span className="contact-handle">{link.handle}</span>
              </div>
            </div>
            <span className="contact-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
