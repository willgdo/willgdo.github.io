import { useState } from "react";
import { Hero } from "./components/Hero/Hero";

function App() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  return (
    <main>
      <Hero onOpenPanel={() => setIsPanelOpen(true)} />
      {isPanelOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#09090b",
            zIndex: 20,
          }}
        >
          <button
            type="button"
            onClick={() => setIsPanelOpen(false)}
            style={{
              margin: 24,
              padding: "8px 16px",
              color: "#fafafa",
              border: "1px solid #3f3f46",
              borderRadius: 8,
            }}
          >
            &laquo; Voltar
          </button>
        </div>
      )}
    </main>
  );
}

export default App;
