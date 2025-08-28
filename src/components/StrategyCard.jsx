import React from "react";
import "./StrategyCard.css";

function StrategyCard({ name, count }) {
  const label = count === 1 ? "Strategy" : "Strategies";
  
  return (
    <div className="card">
      <div className="card-content">
        <span className="card-title">{name}</span>
        <div className="card-count">
          <span className="count-number">{count}</span>
          <span className="count-label">{label}</span>
        </div>
      </div>
    </div>
  );
}

export default StrategyCard;
