import { useState } from "react";
import { Hero } from "./components/Hero/Hero";
import { TopNav } from "./components/common/TopNav/TopNav";
import { About } from "./components/About/About";
import { Education } from "./components/Education/Education";
import { Experience } from "./components/Experience/Experience";
import { Contact } from "./components/Contact/Contact";
import type { TabId } from "./types/portfolio";
import "./App.css";

function App() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("about");

  const renderSection = () => {
    switch (activeTab) {
      case "about":
        return <About />;
      case "education":
        return <Education />;
      case "experience":
        return <Experience />;
      case "contact":
        return <Contact />;
    }
  };

  return (
    <main className="app-shell">
      <Hero onOpenPanel={() => setIsPanelOpen(true)} />

      <div
        className={`panel-overlay ${isPanelOpen ? "open" : ""}`}
        aria-hidden={!isPanelOpen}
      >
        <TopNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onClosePanel={() => setIsPanelOpen(false)}
        />

        <div className="panel-content">
          <div className="panel-inner section-animate" key={activeTab}>
            {renderSection()}
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
