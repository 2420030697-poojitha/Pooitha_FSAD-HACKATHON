import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./components/temp";
import AddForm from "./components/AddForm";
import EnergyList from "./components/EnergyList";
import Dashboard from "./components/Dashboard";
import { motion } from "framer-motion";

function App() {
  const [data, setData] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });

  const fetchData = () => {
    axios.get("http://localhost:8080/api/energy")
      .then(res => {
        setData(res.data);
        setRefreshKey(prev => prev + 1);
      });
  };

  useEffect(() => {
    if (isLoggedIn) fetchData();
  }, [refreshKey, isLoggedIn]);

  const handleLogin = () => {
    if (credentials.username === "admin" && credentials.password === "1234") {
      setIsLoggedIn(true);
    }
    else if (credentials.username === "pooji" && credentials.password === "1234"){
      setIsLoggedIn(true);
    } else {
      alert("Invalid username or password");
    }
  };

  if (!isLoggedIn) {
    return (
      <div style={styles.app}>
        <div style={styles.particlesContainer}>
          {[...Array(50)].map((_, i) => (
            <div key={i} style={{
              ...styles.particle,
              left: Math.random() * window.innerWidth,
              top: Math.random() * window.innerHeight,
              animationDelay: `${Math.random() * 5}s`
            }} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={styles.loginContainer}
        >
          <h1 style={styles.loginHeading}>⚡ SMART ENERGY MONITORING </h1>
          <input
            style={styles.input}
            placeholder="Username"
            value={credentials.username}
            onChange={e => setCredentials({ ...credentials, username: e.target.value })}
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={credentials.password}
            onChange={e => setCredentials({ ...credentials, password: e.target.value })}
          />
          <button style={styles.loginButton} onClick={handleLogin}>
            LOGIN
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      <div style={styles.particlesContainer}>
        {[...Array(30)].map((_, i) => (
          <div key={i} style={{
            ...styles.particle,
            left: Math.random() * window.innerWidth,
            top: Math.random() * window.innerHeight,
            animationDelay: `${Math.random() * 5}s`
          }} />
        ))}
      </div>

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={styles.main}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={styles.heading}>⚡ Smart Energy Dashboard</h1>
          <button style={styles.logoutButton} onClick={() => setIsLoggedIn(false)}>Logout</button>
        </div>

        {activeTab === "dashboard" && <Dashboard refreshKey={refreshKey} />}
        {activeTab === "add" && <AddForm refresh={fetchData} />}
        {activeTab === "records" && <EnergyList data={data} refresh={fetchData} />}
      </motion.div>
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    height: "100vh",
    color: "white",
    overflow: "hidden",
    position: "relative",
    background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    backgroundSize: "600% 600%",
    animation: "gradientBG 15s ease infinite"
  },
  main: { flex: 1, padding: "30px", zIndex: 1, position: "relative" },
  heading: { marginBottom: "20px", textAlign: "left", textShadow: "0 0 10px #00fff7, 0 0 20px #00fff7", color: "#00fff7" },
  logoutButton: { background: "#ef4444", color: "white", border: "none", padding: "8px 15px", borderRadius: "6px", cursor: "pointer" },

  particlesContainer: { position: "fixed", width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 },
  particle: { position: "absolute", width: "4px", height: "4px", borderRadius: "50%", background: "#00fff7", opacity: 0.7, animation: "float 6s ease-in-out infinite alternate" },

  loginContainer: {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",   
  alignItems: "center",       
  height: "100vh",
  width: "100%",              
  zIndex: 1
},
loginHeading: {
  fontSize: "36px",
  marginBottom: "30px",
  textShadow: "0 0 15px #00fff7, 0 0 30px #00fff7",
  color: "#00fff7",
  letterSpacing: "2px",
  textAlign: "center",        
  width: "100%"
},
input: {
  width: "250px",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "6px",
  border: "1px solid #00fff7",
  background: "rgba(0,0,0,0.3)",
  color: "#00fff7",
  outline: "none",
  fontSize: "16px",
  textAlign: "center",
  boxShadow: "0 0 10px #00fff7"
},
loginButton: {
  width: "250px",         
  padding: "12px",
  marginTop: "20px",
  borderRadius: "6px",
  border: "none",
  background: "#00fff7",
  color: "#000",
  fontWeight: "bold",
  cursor: "pointer",
  boxShadow: "0 0 20px #00fff7, 0 0 40px #00fff7",
  transition: "all 0.3s ease",
  textAlign: "center"
}
};

export default App;