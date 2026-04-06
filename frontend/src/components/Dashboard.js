import React, { useEffect, useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale } from "chart.js";

Chart.register(BarElement, CategoryScale, LinearScale);

function Dashboard({ refreshKey }) {
  const [total, setTotal] = useState(0);
  const [deviceData, setDeviceData] = useState({});

  useEffect(() => {
    axios.get("http://localhost:8080/api/energy/total")
      .then(res => setTotal(res.data));

    axios.get("http://localhost:8080/api/energy/device-usage")
      .then(res => setDeviceData(res.data));
  }, [refreshKey]);

  const data = {
    labels: Object.keys(deviceData),
    datasets: [
      {
        label: "Usage",
        data: Object.values(deviceData),
        backgroundColor: ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"]
      }
    ]
  };

  const options = {
    maintainAspectRatio: false, // allow fixed height
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "white" // legend text color
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "white" }
      },
      y: {
        ticks: { color: "white" }
      }
    }
  };

  return (
    <div style={styles.card}>
      <h2>Total Consumption: {total}</h2>
      {Object.keys(deviceData).length > 0 ? (
        <div style={styles.chartContainer}>
          <Bar data={data} options={options} />
        </div>
      ) : (
        <p>No data for chart</p>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "10px",
    maxHeight: "400px", // card height limit
    overflowY: "auto" // scroll if chart taller than container
  },
  chartContainer: {
    height: "250px" // fixed chart height
  }
};

export default Dashboard;