import { useState } from "react";
import api from "../api/axios";

function ApplyLeave() {
  const [fromDate, setFrom] = useState("");
  const [toDate, setTo] = useState("");
  const [reason, setReason] = useState("");

  const apply = async () => {
    try {
      await api.post("/leave/apply", { fromDate, toDate, reason });
      alert("Leave Applied!");
    } catch {
      alert("Error applying leave");
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial",
    },
    card: {
      background: "white",
      padding: "30px",
      width: "350px",
      borderRadius: "18px",
      boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
      textAlign: "center",
    },
    title: {
      marginBottom: "20px",
      fontWeight: "bold",
      fontSize: "22px",
      color: "#333",
    },
    input: {
      width: "100%",
      padding: "10px",
      margin: "8px 0",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "14px",
    },
    button: {
      width: "100%",
      padding: "10px",
      marginTop: "12px",
      background: "#ff8c00",
      border: "none",
      color: "white",
      fontWeight: "bold",
      borderRadius: "10px",
      cursor: "pointer",
      fontSize: "15px",
      transition: "0.3s",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Apply Leave</h2>
        <input
          style={styles.input}
          type="date"
          onChange={(e) => setFrom(e.target.value)}
        />
        
        <input
          style={styles.input}
          type="date"
          onChange={(e) => setTo(e.target.value)}
        />
        <label>Enter the Reason</label>
        <input
          style={styles.input}
          placeholder="Reason"
          onChange={(e) => setReason(e.target.value)}
        />

        <button
          style={styles.button}
          onMouseOver={(e) => (e.target.style.background ="#e07c00")}
          onMouseOut={(e) => (e.target.style.background = "#ff8c00")}
          onClick={apply}
        >
          Submit Leave
        </button>
      </div>
    </div>
  );
}
export default ApplyLeave;
