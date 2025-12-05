import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

 function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  const register = async () => {
    try {
      await api.post("/auth/register", { name, email, password, role });
      alert("Registered Successfully!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.msg || "Error occurred");
    }
  };

  const styles = {
    page: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "white",
      fontFamily: "Arial, sans-serif",
    },
    card: {
      width: "360px",
      padding: "30px",
      background: "#fff",
      borderRadius: "20px",
      boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
      textAlign: "center",
    },
    title: {
      marginBottom: "15px",
      fontSize: "28px",
      fontWeight: "bold",
      color: "#2c3e50",
    },
    input: {
      width: "100%",
      padding: "12px",
      margin: "8px 0",
      borderRadius: "10px",
      border: "1px solid #ccc",
      fontSize: "15px",
      outline: "none",
      transition: "0.2s",
    },
    select: {
      width: "100%",
      padding: "12px",
      margin: "8px 0",
      borderRadius: "10px",
      border: "1px solid #ccc",
      fontSize: "15px",
      outline: "none",
      background: "white",
      cursor: "pointer",
    },
    button: {
      width: "100%",
      padding: "12px",
      marginTop: "18px",
      background: "#1d976c",
      color: "white",
      border: "none",
      borderRadius: "10px",
      fontSize: "17px",
      cursor: "pointer",
      transition: "0.3s",
      fontWeight: "bold",
    },
    buttonHover: {
      background: "#157254",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>

        <input
          style={styles.input}
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          style={styles.input}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          style={styles.select}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="student">Student</option>
          <option value="trainer">Trainer</option>
        </select>

        <button
          style={styles.button}
          onMouseOver={(e) =>
            (e.target.style.background = styles.buttonHover.background)
          }
          onMouseOut={(e) =>
            (e.target.style.background = styles.button.background)
          }
          onClick={register}
        >
          Register
        </button>
      </div>
    </div>
  );
}
export default Register;
