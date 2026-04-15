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
    
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
            Welcome back
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Enter your details to continue
          </p>
        </div>

     <div className="space-y-5">
      <div>
            <label className="text-sm text-gray-600 mb-1 block">
              Mobile Number
            </label>
      <input
      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl"
        type="text"
        placeholder="Mobile Number"
        value={mobile_no}
        onChange={(e) => setMobile(e.target.value)}
      />
     
      </div>
      
      
      <div>
        <label className="text-sm text-gray-600 mb-1 block">
              Password
            </label>
      <input
      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      </div>
  

      <button 
      className="w-full py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-900"
      onClick={handleLogin}>Login</button>
     
      <button 
      className="w-full py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50"
      onClick={() => navigate("/register")}>Register new users</button>
    </div>
     </div>
     </div>
  );
}