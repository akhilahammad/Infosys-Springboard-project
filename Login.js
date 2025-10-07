import React, { useState } from "react";
import "./Login.css";

const Login = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("username");
    const storedPass = localStorage.getItem("password");

    if (isSignup) {
      if (username && password) {
        localStorage.setItem("username", username);
        localStorage.setItem("password", password);
        alert("Account created successfully! You can now log in.");
        setIsSignup(false);
        setError("");
      } else {
        setError("Please fill all fields.");
      }
    } else {
      
      if (username === storedUser && password === storedPass) {
        onLogin(true);
      } else {
        setError("Invalid credentials. Try again or Sign up.");
      }
    }
  };

  return (
    <div className="login-container">
      <h1 className="login-title">Trendy News</h1>
      <div className="login-card">
        <h2>{isSignup ? "Create Account" : "Login"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>
        <p className="toggle">
          {isSignup ? "Already have an account?" : "New user?"}{" "}
          <span onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Login here" : "Create account"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;

