import React from "react";

function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div style={styles.sidebar}>
      <h2 style={{ marginBottom: "20px" }}>⚡ Energy</h2>

      <button
        style={activeTab === "dashboard" ? styles.active : styles.button}
        onClick={() => setActiveTab("dashboard")}
      >
        📊 Dashboard
      </button>

      <button
        style={activeTab === "add" ? styles.active : styles.button}
        onClick={() => setActiveTab("add")}
      >
        ➕ Add Data
      </button>

      <button
        style={activeTab === "records" ? styles.active : styles.button}
        onClick={() => setActiveTab("records")}
      >
        📋 Records
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    background: "#020617",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    zIndex: 1
  },
  button: {
    padding: "10px",
    background: "transparent",
    color: "white",
    border: "1px solid #334155",
    borderRadius: "6px",
    cursor: "pointer",
    textAlign: "left",
    transition: "all 0.3s ease"
  },
  active: {
    padding: "10px",
    background: "#6366f1",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    textAlign: "left",
    transition: "all 0.3s ease"
  }
};

export default Sidebar;