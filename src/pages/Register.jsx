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
        setError("registeration failed")
    }
}
  return (
   
    <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
            Create account
          </h1>
        </div>
        {error && <p className="text-sm text-red-500 mb-4" >{error}</p>}
    <div className='space-y-5'>
      <div>
        <label className="text-sm text-gray-600 mb-1 block">
              Full Name
            </label>
      <input
      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl"
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
     </div>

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
       onClick={handleRegister}>Register</button>

     
      <button
      className="w-full py-3 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50"
      onClick={() => navigate("/")}>Go to Login</button>

    </div>
    </div>
    </div>
  )
}

export default Register