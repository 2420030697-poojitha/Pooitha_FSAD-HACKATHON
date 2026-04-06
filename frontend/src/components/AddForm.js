import React, { useState } from "react";
import axios from "axios";

function AddForm({ refresh }) {
  const [form, setForm] = useState({
    deviceName: "",
    consumptionUnits: ""
  });

  const handleSubmit = () => {
    if (!form.deviceName || !form.consumptionUnits) return alert("Fill all fields");

    axios.post("http://localhost:8080/api/energy", {
      ...form,
      consumptionUnits: Number(form.consumptionUnits),
      timestamp: new Date()
    }).then(() => {
      setForm({ deviceName: "", consumptionUnits: "" });
      refresh();
    });
  };

  return (
    <div style={styles.card}>
      <h3>Add Energy Data</h3>
      <input
        style={styles.input}
        placeholder="Device"
        value={form.deviceName}
        onChange={e => setForm({ ...form, deviceName: e.target.value })}
      />
      <input
        style={styles.input}
        type="number"
        placeholder="Units"
        value={form.consumptionUnits}
        onChange={e => setForm({ ...form, consumptionUnits: e.target.value })}
      />
      <button style={styles.button} onClick={handleSubmit}>Add</button>
    </div>
  );
}

const styles = {
  card: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "10px"
  },
  input: {
    width: "100%",
    margin: "10px 0",
    padding: "10px",
    borderRadius: "6px",
    border: "none"
  },
  button: {
    padding: "10px",
    width: "100%",
    background: "#6366f1",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default AddForm;