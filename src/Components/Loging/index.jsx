import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

const LoginForm = () => {
  const [username, setUsername] = useState(""); 
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    const userDetails = {
      username: username,
      password: password,
    };

    const options = {
      method: "POST",
      body: JSON.stringify(userDetails),
    };

    const response = await fetch("https://apis.ccbp.in/login", options);
    const data = await response.json();

    if (response.ok === true) {
      localStorage.setItem("jwt_token", data.jwt_token);
      navigate("/header"); 
    } else {
      setErrorMsg(data.error_msg); 
    }
  };

  return (
    <div className="coffee-login-container">
      <div className="login-card">
        <h2 className="login-title">☕ Welcome Back to Coffee House</h2>
        <form className="login-form" onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
          {errorMsg && (
            <p style={{ color: "red", marginTop: "10px" }}>{errorMsg}</p>
          )}
        </form>
        
      </div>
    </div>
  );
};

export default LoginForm;
