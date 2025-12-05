 import React from "react";
import { Link } from "react-router-dom";
function TrainerBoard() {
  const styles = {
    page: {
      minHeight: "100vh",
      padding: "40px",
      fontFamily: "Arial, sans-serif",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      width: "520px",
      background: "white",
      padding: "30px",
      borderRadius: "20px",
      textAlign: "center",
    },
    title: {
      fontSize: "28px",
      fontWeight: "bold",
      marginBottom: "10px",
      color: "#333",
    },
    subtitle: {
      fontSize: "15px",
      color: "#666",
      marginBottom: "25px",
    },
    profileCard: {
      background: "#f0f6ff",
      padding: "15px",
      borderRadius: "12px",
      marginBottom: "25px",
      display: "flex",
      alignItems: "center",
      gap: "15px",
      border: "1px solid #dce7ff",
    },
    avatar: {
      width: "55px",
      height: "55px",
      borderRadius: "50%",
      background: "#003366",
      color: "white",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "22px",
      fontWeight: "bold",
    },
    statsContainer: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "20px",
    },
    statBox: {
      width: "30%",
      padding: "15px",
      background: "#f7fbff",
      borderRadius: "12px",
      border: "1px solid #e2ecff",
    },
    statNumber: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#003366",
    },
    statLabel: {
      fontSize: "13px",
      marginTop: "5px",
      color: "#666",
    },
    divider: {
      height: "1px",
      background: "#ddd",
      margin: "25px 0",
    },
    linkBox: {
      background: "#f4f8ff",
      padding: "14px",
      margin: "12px 0",
      borderRadius: "10px",
      textDecoration: "none",
      color: "#003366",
      fontWeight: "bold",
      display: "block",
      transition: "0.3s",
      border: "1px solid #dde7ff",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        
        <h2 style={styles.title}>Trainer Dashboard</h2>
        <p style={styles.subtitle}>Welcome back! Here is your quick overview.</p>

        {/* Profile Box */}
        <div style={styles.profileCard}>
          <div style={styles.avatar}>T</div>
          <div>
            <h3 style={{ margin: 0, fontSize: "18px" }}>Trainer</h3>
            <p style={{ margin: 0, fontSize: "13px", color: "#555" }}>
              Manage daily student activities
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div style={styles.statsContainer}>
          <div style={styles.statBox}>
            <div style={styles.statNumber}>12</div>
            <div style={styles.statLabel}>Students</div>
          </div>
          <div style={styles.statBox}>
            <div style={styles.statNumber}>5</div>
            <div style={styles.statLabel}>Tasks</div>
          </div>
          <div style={styles.statBox}>
            <div style={styles.statNumber}>2</div>
            <div style={styles.statLabel}>Leaves</div>
          </div>
        </div>

        <div style={styles.divider}></div>
<Link
  to="/trainer/assign-task"
  style={styles.linkBox}
  onMouseOver={(e) => (e.target.style.background = "#e0ecff")}
  onMouseOut={(e) => (e.target.style.background = "#f4f8ff")}
>
  Assign Task
</Link>

<Link
  to="/trainer/leave-requests"
  style={styles.linkBox}
  onMouseOver={(e) => (e.target.style.background = "#e0ecff")}
  onMouseOut={(e) => (e.target.style.background = "#f4f8ff")}
>
  Leave Requests
</Link>
        </div>
    </div>
  );
}
 export  default TrainerBoard;