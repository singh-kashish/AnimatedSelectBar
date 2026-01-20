import { useState } from "react";
import "./App.css";

export default function App() {
  const [selected, setSelected] = useState(0);
  return (
    <div className="container">
      {/* Tabs wrapper */}
      <div className="tabs">
        <div onClick={() => setSelected(0)} className="ap">
          First
        </div>

        <div onClick={() => setSelected(1)} className="ap">
          Second
        </div>

        <div onClick={() => setSelected(2)} className="ap">
          Third
        </div>

        {/* ✅ NEW: Single underline element that moves instead of re-rendering borders */}
        <div
          className="indicator"
          style={{
            transform: `translateX(${selected * 100}%)`,
            // ✅ CHANGED: animate position using transform
          }}
        />
      </div>
    </div>
  );
}
