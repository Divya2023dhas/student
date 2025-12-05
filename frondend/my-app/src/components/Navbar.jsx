import { Link, useNavigate } from "react-router-dom";

 function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const styles = {
    nav: {
      padding: "15px",
      height: "70px",
      backgroundColor: "skyblue",
      color: "white",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    link: { color: "white", marginRight: "20px", textDecoration: "none" },
    button: {
      backgroundColor: "#003366",
      color: "white",
      border: "2px solid black",
      borderRadius: "16px",
      width: "120px",
      padding: "8px 16px",
      cursor: "pointer",
    },
  };

  return (
    <nav style={styles.nav}>
      <div>
        <Link to="/" style={styles.link}>Home</Link>

        {!role && (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}

        {role === "student" && (
          <Link to="/student/board" style={styles.link}>Dashboard</Link>
        )}
        {role === "trainer" && (
          <Link to="/trainer/board" style={styles.link}>Dashboard</Link>
        )}
      </div>

      {role && (
        <button style={styles.button} onClick={logout}>
          Logout
        </button>
      )}
    </nav>
  );
} export default Navbar;
