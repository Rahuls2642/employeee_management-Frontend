import React from 'react'
import axios from "axios"
import {useNavigate} from "react-router-dom"
import { useState } from 'react'
const Register = () => {
const [name,setName]=useState('')
const [mobile_no,setMobile]=useState('')
const [password,setPassword]=useState('')
const [error,setError]=useState('')

const navigate=useNavigate();
const handleRegister=async()=>{
    try {
        setError("");
        const res=await axios.post(
            "http://localhost:3000/api/auth/register",
            {
                name,
                mobile_no,
                password
            }
        );
        alert(res.data.message)
        navigate("/")
    } catch (error) {
        setError(error.response?.data?.error||"registeration failed")
    }
}
  return (
   
    <div>
        <h2>Register</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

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

      <button onClick={handleRegister}>Register</button>

      <br /><br />
      <button onClick={() => navigate("/")}>Go to Login</button>

    </div>
  )
}

export default Register