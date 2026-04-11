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

  // Fetch employees + attendance
  useEffect(() => {
    API.get("/employees?page=1&limit=100").then(res => setEmployees(res.data));
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [page]);

  const fetchAttendance = () => {
    API.get(`/attendance?page=${page}&limit=15`)
      .then(res => {
        setAttendance(res.data);
        setHasMore(res.data.length === 15);
      })
      .catch(err => console.log(err));
  };

  const handleSubmit = async () => {
    await API.post("/attendance", form);

    // reset to first page after add
    setPage(1);
    fetchAttendance();
  };

  return (
    <Layout>
      <h2>Attendance</h2>

      {/* Form */}
      <select
        onChange={(e) => setForm({ ...form, employee_id: e.target.value })}
      >
        <option>Select Employee</option>
        {employees.map(emp => (
          <option key={emp.employee_id} value={emp.employee_id}>
            {emp.employee_name}
          </option>
        ))}
      </select>

      <input
        type="date"
        onChange={(e) =>
          setForm({ ...form, attendance_date: e.target.value })
        }
      />

      <select
        onChange={(e) =>
          setForm({ ...form, is_full_day: e.target.value === "true" })
        }
      >
        <option value="true">Full Day</option>
        <option value="false">Half Day</option>
      </select>

      <button onClick={handleSubmit}>Add Attendance</button>

      <hr />

      {/* List */}
      {attendance.map((a, i) => (
        <div key={i}>
          {a.employee_name} -{" "}
          {a.attendance_date?.split("T")[0]} -{" "}
          {a.is_full_day ? "Full" : "Half"}
        </div>
      ))}

      <hr />

      {/* Pagination */}
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
      >
        Prev
      </button>

      <span style={{ margin: "10px" }}>
        Page {page}
      </span>

      <button
        onClick={() => setPage(page + 1)}
        disabled={!hasMore}
      >
        Next
      </button>
    </Layout>
  );
}