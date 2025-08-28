import React, { useState, useRef, useEffect } from "react";
import "./DateDropdown.css";

const DateDropdown = ({ dates, selectedDate, setSelectedDate, onToggle }) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
        onToggle && onToggle(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onToggle]);

  const toggleDropdown = () => {
    const newOpenState = !open;
    setOpen(newOpenState);
    onToggle && onToggle(newOpenState);
  };

  const handleSelect = (date) => {
    setSelectedDate(date);
    setOpen(false);
    onToggle && onToggle(false);
  };

  return (
    <div className="dropdown" ref={dropdownRef}>
      <div className="dropdown-header" onClick={toggleDropdown}>
        {selectedDate}
        <span className={`arrow ${open ? "open" : ""}`}>▼</span>
      </div>

      <div className={`dropdown-body ${open ? "open" : ""}`}>
        {dates.map((date) => (
          <div
            key={date}
            className={`dropdown-item ${date === selectedDate ? "selected" : ""}`}
            onClick={() => handleSelect(date)}
          >
            {date}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DateDropdown;
