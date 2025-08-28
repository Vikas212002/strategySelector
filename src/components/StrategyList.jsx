import React from "react";
import StrategyCard from "./StrategyCard";
import "./StrategyList.css";

function StrategyList({ strategies, selectedDate, dropdownOpen }) {
  if (!strategies || strategies.length === 0) {
    return (
      <div className={`empty ${dropdownOpen ? 'shifted' : ''}`}>
        No strategies available for {selectedDate}
      </div>
    );
  }

  const strategyCountMap = strategies.reduce((acc, strategy) => {
    if (strategy && typeof strategy === 'string') {
      acc[strategy] = (acc[strategy] || 0) + 1;
    }
    return acc;
  }, {});

  const groupedStrategies = Object.entries(strategyCountMap)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return (
    <div className={`strategy-list ${dropdownOpen ? 'shifted' : ''}`}>
      {groupedStrategies.map((strategy, index) => (
        <StrategyCard 
          key={`${strategy.name}-${index}`} 
          name={strategy.name} 
          count={strategy.count} 
        />
      ))}
    </div>
  );
}

export default StrategyList;
