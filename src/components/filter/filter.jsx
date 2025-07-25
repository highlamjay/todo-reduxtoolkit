import { useState } from "react";
import { filterSlice } from "./filterSlice";
import { useDispatch } from "react-redux";

export default function Filter() {
  const [searchText, setSearchText] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("");

  const dispatch = useDispatch();

  const handleChangeText = (e) => {
    setSearchText(e.target.value);
    dispatch(filterSlice.actions.setTextFilter(e.target.value));
  };

  const handleFilterStatus = (e) => {
    setStatus(e.target.value);
    dispatch(filterSlice.actions.setStatusFilter(e.target.value));
  };

  const handleFilterPriority = (e) => {
    setPriority(e.target.value);
    dispatch(filterSlice.actions.setPriorityFilter(e.target.value));
  };

  return (
    <div>
      <h4 style={{ marginBottom: "10px" }}>Filter todos</h4>
      <div
      style={{
        display: "flex",
        gap: "12px",
        marginBottom: "20px",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
      }}
    >
      <input
        type="text"
        placeholder="Filter by task name..."
        value={searchText}
        onChange={handleChangeText}
        style={{
          padding: "8px 12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          flex: "1",
          minWidth: "180px",
        }}
      />

      <select
        value={status}
        onChange={handleFilterStatus}
        style={{
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      >
        <option value="All">All</option>
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
      </select>

      <select
        value={priority}
        onChange={handleFilterPriority}
        style={{
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          minWidth: "150px",
        }}
      >
        <option value="">All Priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>
    </div>
    
  );
}
