import { useState, useEffect } from "react";
import API from "../api/axios.js";
import Layout from "../Layout.jsx";

export default function EmployeeMaster() {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const [form, setForm] = useState({
    employee_name: "",
    employee_dob: "",
    father_name: "",
    joining_date: "",
    designation: "",
    is_active: true,
  });

  const [editId, setEditId] = useState(null);

  const fetchEmployees = () => {
    API.get(`/employees?page=${page}&limit=5`)
      .then((res) => {
        setEmployees(res.data);
        setHasMore(res.data.length === 5);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchEmployees();
  }, [page]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async () => {
    try {
      if (editId) {
        await API.put(`/employees/${editId}`, form);
        setEditId(null);
      } else {
        await API.post("/employees", form);
      }

      setForm({
        employee_name: "",
        employee_dob: "",
        father_name: "",
        joining_date: "",
        designation: "",
        is_active: true,
      });

      setPage(1);
      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = (emp) => {
    setForm({
      employee_name: emp.employee_name || "",
      employee_dob: emp.employee_dob?.split("T")[0] || "",
      father_name: emp.father_name || "",
      joining_date: emp.joining_date?.split("T")[0] || "",
      designation: emp.designation || "",
      is_active: emp.is_active,
    });
    setEditId(emp.employee_id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    try {
      await API.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <div className="px-6 py-6 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Employee Management
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Add, update and manage employees
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <input name="employee_name" placeholder="Full Name" value={form.employee_name} onChange={handleChange} className="input" />
          <input type="date" name="employee_dob" value={form.employee_dob} onChange={handleChange} className="input" />
          <input name="father_name" placeholder="Father Name" value={form.father_name} onChange={handleChange} className="input" />
          <input type="date" name="joining_date" value={form.joining_date} onChange={handleChange} className="input" />
          <input name="designation" placeholder="Designation" value={form.designation} onChange={handleChange} className="input" />

          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" name="is_active" checked={form.is_active} onChange={handleChange} /> Active
          </label>
        </div>

        <button onClick={handleSubmit} className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-900 transition">
          {editId ? "Update Employee" : "Add Employee"}
        </button>

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Designation</th>
                <th className="p-4 text-left">DOB</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.employee_id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-4 font-medium text-gray-900">{emp.employee_name}</td>
                  <td className="p-4">{emp.designation}</td>
                  <td className="p-4">{emp.employee_dob?.split("T")[0]}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${emp.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {emp.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    <button onClick={() => handleEdit(emp)} className="px-3 py-1 text-xs border rounded-lg hover:bg-gray-50">Edit</button>
                    <button onClick={() => handleDelete(emp.employee_id)} className="px-3 py-1 text-xs border rounded-lg text-red-600 hover:bg-red-50">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>


        <div className="flex items-center gap-4">
          <button onClick={() => setPage(page - 1)} disabled={page === 1} className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40">
            Prev
          </button>

          <span className="text-sm text-gray-600">Page {page}</span>

          <button onClick={() => setPage(page + 1)} disabled={!hasMore} className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40">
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
