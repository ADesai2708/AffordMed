import React from "react";

const FilterBar = ({ setType }) => {
  return (
    <div style={{ marginBottom: "15px" }}>
      <select onChange={(e) => setType(e.target.value)}>
        <option value="">All</option>
        <option value="Event">Event</option>
        <option value="Result">Result</option>
        <option value="Placement">Placement</option>
      </select>
    </div>
  );
};

export default FilterBar;