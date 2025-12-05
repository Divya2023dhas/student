import { useEffect, useState } from "react";
import api from "../api/axios";

 function LeaveRequest() {
  const [list, setList] = useState([]);

  useEffect(() => {
    api.get("/leave/all").then(res => setList(res.data));
  }, []);

  const update = async (id, status) => {
    await api.put(`/leave/status/${id}`, { status });
    setList(list.map(l => l._id === id ? { ...l, status } : l));
    alert("Updated");
  };

  const styles = {
    container: { padding: "40px" },
    leave: {
      margin: "10px 0",
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "10px"
    },
    button: {
      padding: "6px 12px",
      marginRight: "10px",
      cursor: "pointer",
      background: "green",
      color: "white",
      borderRadius: "6px",
      border: "none",
      width: "100px"
    },
    button1: {
      padding: "6px 12px",
      cursor: "pointer",
      background: "red",
      color: "white",
      borderRadius: "6px",
      border: "none",
      width: "100px"
    }
  };

  return (
    <div style={styles.container}>
      <h2>Leave Requests</h2>

      {list.map(l => (
        <div style={styles.leave} key={l._id}>
          <b>{l.student?.name || "Unknown Student"}</b> <br />
          Reason: {l.reason} <br />
          Status: <b>{l.status}</b> <br /><br />

          <button style={styles.button} onClick={() => update(l._id, "accepted")}>
            Accept
          </button>

          <button style={styles.button1} onClick={() => update(l._id, "rejected")}>
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}
export default LeaveRequest;
