import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API from "../api/axios.js"

export default function Login() {
  const [mobile_no, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post(
        "/auth/login", 
        {
          mobile_no,
          password,
        }
      );

      // store token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", res.data.name)

    
      alert("Login successful");
      navigate("/dashboard");

    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Mobile Number"
        value={mobile_no}
        onChange={(e) => setMobile(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>
      <br /><br />
      <button onClick={() => navigate("/register")}>Register new users</button>
    </div>
  );
}