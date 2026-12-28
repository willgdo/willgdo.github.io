import { useLanguage } from "../../context/LanguageContext";
import { uiText, skillGroups } from "../../data/portfolioData";
import "./About.css";

export function About() {
  const { language } = useLanguage();
  const t = uiText.about;

  return (
    <section className="about-section">
      <header className="section-header">
        <h2 className="section-title">{t.title[language]}</h2>
        <p className="section-greeting">{t.greeting[language]} 👋</p>
      </header>

      <div className="about-bento">
        <div className="bento-card about-bio-card">
          {t.paragraphs[language].map((text, index) => (
            <p key={index} className="about-paragraph">
              {text}
            </p>
          ))}
        </div>

        <aside className="bento-card about-facts-card">
          <h3 className="bento-label">{t.factsTitle[language]}</h3>
          <ul className="facts-list">
            {t.facts.map((fact) => (
              <li key={fact.label.en} className="fact-item">
                <span className="fact-label">{fact.label[language]}</span>
                <span className="fact-value">{fact.value[language]}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="skills-block">
        <h3 className="subsection-label">{t.skillsTitle[language]}</h3>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.title.en} className="bento-card skill-card">
              <h4 className="skill-group-title">{group.title[language]}</h4>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-cta">{t.cta[language]}</div>
    </section>
  );
}
