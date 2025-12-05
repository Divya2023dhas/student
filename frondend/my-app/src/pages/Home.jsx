import React from "react";

function Home() {
  const styles = {
    section: {
      padding: "40px 20px",
      textAlign: "center",
      backgroundColor: "#f8fbff",
    },
    heading: {
      fontSize: "28px",
      color: "#003366",
      marginBottom: "10px",
    },
    text: {
      fontSize: "16px",
      color: "#333",
      maxWidth: "700px",
      margin: "0 auto",
    },
    cardContainer: {
      display: "flex",
      justifyContent: "center",
      gap: "25px",
      marginTop: "40px",
      flexWrap: "wrap",
    },
    card: {
      width: "280px",
      background: "white",
      borderRadius: "12px",
      overflow: "hidden",
    },
    img: {
      width: "100%",
      height: "180px",
      objectFit: "cover",
    },
    cardBody: { padding: "15px", textAlign: "center" },
    cardTitle: { fontSize: "20px", color: "#003366", fontWeight: "bold" },
    cardText: { fontSize: "14px", color: "#555", marginTop: "8px" },
  };

  return (
    <>
      <section style={styles.section}>
        <h2 style={styles.heading}>Welcome to Our Software Institute</h2>
        <p style={styles.text}>
          Build your career with professional training in modern technologies.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>Popular Courses</h2>

        <div style={styles.cardContainer}>
          <div style={styles.card}>
            <img style={styles.img} src="/Image/full-stack-devlopment.jpeg" alt="Full Stack" />
            <div style={styles.cardBody}>
              <h3 style={styles.cardTitle}>Full Stack Development</h3>
              <p style={styles.cardText}>Learn React, Node.js, MongoDB & more.</p>
            </div>
          </div>

          <div style={styles.card}>
            <img style={styles.img} src="/Image/images.jpeg" alt="Frontend" />
            <div style={styles.cardBody}>
              <h3 style={styles.cardTitle}>Frontend Development</h3>
              <p style={styles.cardText}>Master UI design, HTML, CSS, JS.</p>
            </div>
          </div>

          <div style={styles.card}>
            <img style={styles.img} src="/Image/java.PNG" alt="Backend" />
            <div style={styles.cardBody}>
              <h3 style={styles.cardTitle}>Backend Development</h3>
              <p style={styles.cardText}>Learn server-side coding with Java.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Home;
