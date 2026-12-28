import { useLanguage } from "../../../context/LanguageContext";
import "./LanguageToggle.css";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="lang-toggle" role="group" aria-label="Language selector">
      <button
        type="button"
        className={`lang-btn ${language === "pt" ? "active" : ""}`}
        onClick={() => setLanguage("pt")}
      >
        PT
      </button>
      <button
        type="button"
        className={`lang-btn ${language === "en" ? "active" : ""}`}
        onClick={() => setLanguage("en")}
      >
        EN
      </button>
    </div>
  );
}
