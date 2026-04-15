import { useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../Layout";

export default function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [form, setForm] = useState({
    employee_id: "",
    attendance_date: "",
    is_full_day: true,
  });

  useEffect(() => {
    API.get("/employees?page=1&limit=100").then((res) =>
      setEmployees(res.data)
    );
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [page]);

  const fetchAttendance = () => {
    API.get(`/attendance?page=${page}&limit=15`)
      .then((res) => {
        setAttendance(res.data);
        setHasMore(res.data.length === 15);
      })
      .catch((err) => console.log(err));
  };

  const handleSubmit = async () => {
    await API.post("/attendance", form);
    setPage(1);
    fetchAttendance();
  };

  return (
    <Layout>
      <div className="px-6 py-6 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Attendance
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Track employee attendance records
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 md:items-end">
          <div className="flex-1">
            <label className="text-sm text-gray-600">Employee</label>
            <select
              className="input"
              onChange={(e) =>
                setForm({ ...form, employee_id: e.target.value })
              }
            >
              <option>Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.employee_id} value={emp.employee_id}>
                  {emp.employee_name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">Date</label>
            <input
              type="date"
              className="input"
              onChange={(e) =>
                setForm({ ...form, attendance_date: e.target.value })
              }
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Type</label>
            <select
              className="input"
              onChange={(e) =>
                setForm({
                  ...form,
                  is_full_day: e.target.value === "true",
                })
              }
            >
              <option value="true">Full Day</option>
              <option value="false">Half Day</option>
            </select>
          </div>

          <button
            onClick={handleSubmit}
            className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-900 transition"
          >
            Add
          </button>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm min-w-[500px]">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-4 text-left">Employee</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Type</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((a, i) => (
                <tr key={i} className="border-t hover:bg-gray-50 transition">
                  <td className="p-4 font-medium text-gray-900">
                    {a.employee_name}
                  </td>
                  <td className="p-4">
                    {a.attendance_date?.split("T")[0]}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        a.is_full_day
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {a.is_full_day ? "Full Day" : "Half Day"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40"
          >
            Prev
          </button>

          <span className="text-sm text-gray-600">Page {page}</span>

          <button
            onClick={() => setPage(page + 1)}
            disabled={!hasMore}
            className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      <style>{`
        .input {
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid #e5e7eb;
          outline: none;
          width: 100%;
          transition: all 0.2s;
        }
        .input:focus {
          border-color: black;
          box-shadow: 0 0 0 2px rgba(0,0,0,0.1);
        }
      `}</style>
    </Layout>
  );
}
