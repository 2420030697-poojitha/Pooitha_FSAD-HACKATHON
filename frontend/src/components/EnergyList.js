import React from "react";
import axios from "axios";

function EnergyList({ data, refresh }) {

  const deleteItem = (id) => {
    axios.delete(`http://localhost:8080/api/energy/${id}`)
      .then(() => refresh());
  };

  return (
    <div style={styles.container}>
      
      <h2 style={styles.heading}>📋 Energy Records</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Device</th>
            <th>Units</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map(item => (
            <tr key={item.id}>
              <td>{item.deviceName}</td>
              <td>{item.consumptionUnits}</td>
              <td>
                <button style={styles.button} onClick={() => deleteItem(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

const styles = {
  container: {
    marginTop: "10px"
  },
  heading: {
    marginBottom: "15px",
    textAlign: "left"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px"
  },
  button: {
    padding: "6px 10px",
    border: "none",
    borderRadius: "6px",
    background: "#ef4444",
    color: "white",
    cursor: "pointer"
  }
};

export default EnergyList;