import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { uiText, experienceList } from "../../data/portfolioData";
import "./Experience.css";

export function Experience() {
  const { language } = useLanguage();
  const t = uiText.experience;
  const [expandedId, setExpandedId] = useState<string | null>(
    experienceList[0]?.id ?? null,
  );

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="experience-section">
      <header className="section-header">
        <h2 className="section-title">{t.title[language]}</h2>
        <p className="section-subtitle">{t.subtitle[language]}</p>
      </header>

      <div className="timeline">
        {experienceList.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <article
              key={item.id}
              className={`timeline-item ${isOpen ? "open" : ""}`}
            >
              <div className="timeline-marker" aria-hidden="true" />
              <div className="timeline-card">
                <button
                  type="button"
                  className="timeline-trigger"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                >
                  <div className="timeline-company-wrapper">
                    {item.logo && (
                      <img
                        src={item.logo}
                        alt={`Logo ${item.company}`}
                        className="timeline-logo"
                        loading="lazy"
                      />
                    )}
                    <div className="timeline-header-info">
                      <h3 className="timeline-company">{item.company}</h3>
                      <p className="timeline-role">{item.role[language]}</p>
                    </div>
                  </div>
                  <span className="timeline-chevron" aria-hidden="true">
                    {isOpen ? "▲" : "▼"}
                  </span>
                </button>

                <div className="timeline-meta">
                  <span className="meta-pill">📅 {item.period[language]}</span>
                  <span className="meta-pill">📍 {item.location}</span>
                  <span className="meta-pill accent">
                    {item.workModel[language]}
                  </span>
                </div>

                {isOpen && (
                  <p className="timeline-description">
                    {item.description[language]}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
