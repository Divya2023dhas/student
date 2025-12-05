import { useEffect, useState } from "react";
import api from "../api/axios";


 function MyTask() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const decoded = JSON.parse(atob(token.split(".")[1]));
    api.get(`/tasks/student/${decoded.id}`).then(res => setTasks(res.data));
  }, []);

  const styles = {
    container: { padding: "30px" },
    task: { margin: "5px 0", padding: "5px", border: "1px solid #ccc", borderRadius: "5px" }
  };

  return (
    <div style={styles.container}>
      <h2>My Tasks</h2>
      {tasks.map(t => (
        <p style={styles.task} key={t._id}>{t.title} - {t.description}</p>
      ))}
    </div>
  );
} export default MyTask;
