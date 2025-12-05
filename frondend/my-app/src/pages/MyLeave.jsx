import { useEffect, useState } from "react";
import api from "../api/axios";

function MyLeave() {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    api.get("/leave/me").then(res => setLeaves(res.data));
  }, []);

  const styles = {
    container: { padding: "30px" },
    leave: { margin: "5px 0", padding: "5px", border: "1px solid #ccc", borderRadius: "5px" }
  };

  return (
    <div style={styles.container}>
      <h2>My Leaves</h2>
      {leaves.map(l => (
        <p style={styles.leave} key={l._id}>{l.fromDate} → {l.toDate} | {l.status}</p>
      ))}
    </div>
  );
}
export default MyLeave;
