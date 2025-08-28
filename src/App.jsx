import React, { useState, useEffect } from "react";
import { dateArray } from "./data/dateArray";
import { strategyArray } from "./data/strategyArray";
import Tabs from "./components/Tabs";
import DateDropdown from "./components/DateDropdown";
import StrategyList from "./components/StrategyList";
import "./index.css";

function App() {
  const views = ["Bullish", "Bearish", "RangeBound", "Volatile"];
  const [currentView, setCurrentView] = useState("Bullish");
  const [selectedDate, setSelectedDate] = useState(dateArray[0]);
  const [strategies, setStrategies] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const viewData = strategyArray.find((v) => v.View === currentView);
    const strategyList = viewData?.Value[selectedDate] || [];
    setStrategies(strategyList);
  }, [currentView, selectedDate]);

  return (
    <div className="app">
      <Tabs views={views} currentView={currentView} setCurrentView={setCurrentView} />
      <DateDropdown 
        dates={dateArray} 
        selectedDate={selectedDate} 
        setSelectedDate={setSelectedDate} 
        onToggle={(open) => setDropdownOpen(open)} 
      />
      <StrategyList strategies={strategies} selectedDate={selectedDate} dropdownOpen={dropdownOpen} />
    </div>
  );
}

export default App;
