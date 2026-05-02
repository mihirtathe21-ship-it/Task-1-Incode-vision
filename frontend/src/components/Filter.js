import { useState } from "react";

export default function Filter({ setFilter }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const handleFilter = (filter) => {
    setActiveFilter(filter);
    setFilter(filter);
  };

  return (
    <div className="filter-container">
      <button 
        className={`filter-btn ${activeFilter === "All" ? "active" : ""}`}
        onClick={() => handleFilter("All")}
      >
        All
      </button>
      <button 
        className={`filter-btn ${activeFilter === "Active" ? "active" : ""}`}
        onClick={() => handleFilter("Active")}
      >
        Active
      </button>
      <button 
        className={`filter-btn ${activeFilter === "Completed" ? "active" : ""}`}
        onClick={() => handleFilter("Completed")}
      >
        Completed
      </button>
    </div>
  );
}