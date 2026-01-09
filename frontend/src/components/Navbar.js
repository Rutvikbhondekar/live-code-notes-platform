import React from "react";

function Navbar() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={styles.navbar}>
      <div style={styles.logo}>Live Code Notes</div>
      <button style={styles.logoutBtn} onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  navbar: {
    height: "60px",
    background: "#000",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px"
  },
  logo: {
    fontSize: "18px",
    fontWeight: "bold"
  },
  logoutBtn: {
    padding: "8px 14px",
    background: "#fff",
    color: "#000",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px"
  }
};

export default Navbar;
