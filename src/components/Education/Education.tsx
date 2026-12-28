import { useLanguage } from "../../context/LanguageContext";
import {
  uiText,
  educationList,
  certificationList,
} from "../../data/portfolioData";
import "./Education.css";

export function Education() {
  const { language } = useLanguage();
  const t = uiText.education;

  return (
    <section className="education-section">
      <header className="section-header">
        <h2 className="section-title">{t.title[language]}</h2>
        <p className="section-subtitle">{t.subtitle[language]}</p>
      </header>

      <h3 className="subsection-label">{t.academicTitle[language]}</h3>
      <div className="education-grid">
        {educationList.map((item) => (
          <article key={item.id} className="edu-card">
            <div className="edu-card-top">
              <span className="edu-icon" aria-hidden="true">
                🎓
              </span>
              <span className="edu-badge">{item.badge[language]}</span>
            </div>
            <h4 className="edu-title">{item.title[language]}</h4>
            <p className="edu-institution">{item.institution}</p>
          </article>
        ))}
      </div>

      <h3 className="subsection-label" style={{ marginTop: 36 }}>
        {t.certTitle[language]}
      </h3>
      <div className="cert-grid">
        {certificationList.map((cert) => (
          <article key={cert.id} className="cert-card">
            <div className="cert-top">
              <span aria-hidden="true">📜</span>
              <span className="cert-issuer">{cert.issuer}</span>
            </div>
            <h4 className="cert-title">{cert.title[language]}</h4>
          </article>
        ))}
      </div>
    </section>
  );
}
