import { useEffect, useState } from "react";
import API from "../api/axios.js";
import Layout from "../Layout.jsx";

export default function Dashboard() {
  const [data, setData] = useState({});

  useEffect(() => {
    API.get("/attendance/dashboard")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <Layout>
      <div className="px-6 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
            Dashboard
          </h1>
         
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
            <p className="text-sm text-gray-500">Total Employees</p>
            <h2 className="text-3xl font-semibold text-gray-900 mt-2">
              {data.total_employees || 0}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
            <p className="text-sm text-gray-500">Total Days</p>
            <h2 className="text-3xl font-semibold text-gray-900 mt-2">
              {data.total_days || 0}
            </h2>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 hover:shadow-md transition-all">
            <p className="text-sm text-gray-500">Avg Attendance</p>
            <h2 className="text-3xl font-semibold text-gray-900 mt-2">
              {data.avg_attendance_per_day || 0}
            </h2>
          </div>
        </div>
      </div>
    </Layout>
  );
}
