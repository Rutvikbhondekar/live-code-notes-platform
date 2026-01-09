import React, { useState } from "react";
import { loginUser } from "../services/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await loginUser({ username, password });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>

      <input
        style={styles.input}
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        style={styles.input}
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button style={styles.button} onClick={handleLogin}>
        Login
      </button>

      <p
        style={styles.link}
        onClick={() => (window.location.href = "/register")}
      >
        Create account
      </p>
    </div>
  );
}

const styles = {
  container: {
    width: 300,
    margin: "100px auto",
    textAlign: "center",
    padding: 20,
    border: "1px solid #ccc",
    borderRadius: 8
  },
  input: {
    width: "100%",
    padding: 10,
    margin: "10px 0"
  },
  button: {
    width: "100%",
    padding: 10,
    background: "#000",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  },
  link: {
    color: "blue",
    cursor: "pointer",
    marginTop: 10
  }
};

export default Login;
