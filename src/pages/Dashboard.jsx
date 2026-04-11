import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import API from "../api/axios.js"
import Layout from '../Layout.jsx'

const Dashboard = () => {
    const [data,setData]=useState({})
    useEffect(()=>{
        API.get("/attendance/dashboard")
        .then(res=>setData(res.data))
        .catch(err=>console.log(err))
    },[])
  return (
    <div>
        <Layout>
        <h2>Dashboard</h2>
         <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ border: "1px solid #ccc", padding: "20px" }}>
          <h3>Total Employees</h3>
          <p>{data.total_employees}</p>
        </div>

        <div style={{ border: "1px solid #ccc", padding: "20px" }}>
          <h3>Total Days</h3>
          <p>{data.total_days}</p>
        </div>

        <div style={{ border: "1px solid #ccc", padding: "20px" }}>
          <h3>Avg Attendance</h3>
          <p>{data.avg_attendance_per_day}</p>
        </div>
      </div>
      </Layout>
    </div>
  )
}

export default Dashboard