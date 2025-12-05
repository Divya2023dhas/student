import { useState } from "react";
import api from "../api/axios";

 function Assign() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [studentId, setStudentId] = useState("");

  const assign = async () => {
    try {
      await api.post("/tasks/create", { title, description: desc, assignedTo: studentId });
      alert("Task Assigned!");
    } catch {
      alert("Error assigning task");
    }
  };

  const styles = {
    container: { padding: "30px", textAlign: "center" },
    input: { padding: "8px", margin: "5px 0", width: "250px" },
    button: { padding: "8px 20px", backgroundColor: "purple", color: "white", border: "none", cursor: "pointer" }
  };

  return (
    <div style={styles.container}>
      <h2>Assign Task</h2>
      <input style={styles.input} placeholder="Title" onChange={e => setTitle(e.target.value)} /><br />
      <input style={styles.input} placeholder="Description" onChange={e => setDesc(e.target.value)} /><br />
      <input style={styles.input} placeholder="Student ID" onChange={e => setStudentId(e.target.value)} /><br /><br />
      <button style={styles.button} onClick={assign}>Assign</button>
    </div>
  );
}
export default Assign;