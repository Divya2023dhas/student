 import React from "react";
import { Link } from "react-router-dom";
 function StudentBoard() {
  const styles = {
    container: { padding: "30px", textAlign: "center" },
    link: {
      display: "block",
      margin: "12px auto",
      color: "white",
      background: "#4a90e2",
      width: "220px",
      padding: "10px",
      borderRadius: "8px",
      textDecoration: "none",
      fontWeight: "bold",
      transition: "0.3s",
    },
    box: {
      marginTop: "25px",
      padding: "15px",
      background: "#f1f7ff",
      borderRadius: "12px",
      width: "280px",
      marginLeft: "auto",
      marginRight: "auto",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    },
    item: {
      padding: "8px 0",
      fontSize: "14px",
      borderBottom: "1px solid #d9e7ff",
    }
  };

  return (
    <div style={styles.container}>
      <h2>Student Dashboard</h2>
      
<Link style={styles.link} to="/mytasks">My Tasks</Link>
<Link style={styles.link} to="/applyleave">Apply Leave</Link>
<Link style={styles.link} to="/myleaves">My Leaves</Link>
      
      </div>

      
  );
}
export default StudentBoard;
