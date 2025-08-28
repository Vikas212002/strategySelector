import React from "react";
import "./Tabs.css";

const Tabs = ({ views, currentView, setCurrentView }) => {
  return (
    <div className="tabs">
      {views.map((view) => (
        <div
          key={view}
          className={`tab ${currentView === view ? "active" : ""}`}
          onClick={() => setCurrentView(view)}
        >
          {view}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
