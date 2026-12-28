import { useLanguage } from "../../../context/LanguageContext";
import { navTabs, uiText } from "../../../data/portfolioData";
import type { TabId } from "../../../types/portfolio";
import { LanguageToggle } from "./../LanguageToggle/LanguageToggle";
import "./TopNav.css";

interface TopNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onClosePanel: () => void;
}

export function TopNav({ activeTab, onSelectTab, onClosePanel }: TopNavProps) {
  const { language } = useLanguage();

  return (
    <header className="top-nav">
      <button type="button" className="nav-back-btn" onClick={onClosePanel}>
        <span aria-hidden="true">&laquo;</span>
        <span>{uiText.back[language]}</span>
      </button>

      <nav className="nav-tabs" aria-label="Portfolio sections">
        {navTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`nav-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => onSelectTab(tab.id)}
          >
            {tab.label[language]}
          </button>
        ))}
      </nav>

      <div className="nav-actions">
        <LanguageToggle />
        <a href="/assets/cv.pdf" download className="nav-cv-btn">
          {uiText.downloadCv[language]}
        </a>
      </div>
    </header>
  );
}
