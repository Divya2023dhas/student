import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);

      if (res.data.role === "student") navigate("/student/board");
      else navigate("/trainer/board");
    } catch (err) {
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  const styles = {
    page: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif",
    },
    card: {
      width: "350px",
      
      padding: "30px",
      background: "white",
      borderRadius: "15px",
      boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
      textAlign: "center",
      animation: "fadeIn 0.8s ease-in-out",
    },
    title: {
      marginBottom: "15px",
      fontSize: "26px",
      fontWeight: "bold",
      color: "#333",
    },
    input: {
      width: "100%",
      padding: "12px",
      margin: "8px 0",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "15px",
      outline: "none",
      transition: "0.2s",
    },
    inputFocus: {
      borderColor: "#4e54c8",
    },
    button: {
      width: "100%",
      padding: "12px",
      marginTop: "15px",
      background: "#4e54c8",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontSize: "16px",
      cursor: "pointer",
      transition: "0.3s",


      fontWeight: "bold",
    },
    buttonHover: {
      background: "#363bc0",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h2 style={styles.title}>Login</h2>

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

        <button
          style={styles.button}
          onMouseOver={(e) =>
            (e.target.style.background = styles.buttonHover.background)
          }
          onMouseOut={(e) =>
            (e.target.style.background = styles.button.background)
          }
          onClick={login}
        >
          Login
        </button>
      </div>
    </div>
  );
}
 export default Login;
