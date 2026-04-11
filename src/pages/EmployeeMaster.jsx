import { useState, useEffect } from "react";
import API from "../api/axios.js";
import Layout from "../Layout.jsx";

const EmployeeMaster = () => {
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

  //Fetch employees
  const fetchEmployees = () => {
    API.get(`/employees?page=${page}&limit=3`)
      .then((res) => {
        setEmployees(res.data);
        setHasMore(res.data.length === 3);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchEmployees();
  }, [page]);

  //Handle input
  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? e.target.checked : value,
    });
  };

  //create and upadte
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

  //Edit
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

  //delete fnction
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");

    if (!confirmDelete) return;

    try {
      await API.delete(`/employees/${id}`);

      // refresh list
      fetchEmployees();
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <Layout>
      <h2>Employee Master</h2>
      <input
        name="employee_name"
        placeholder="Name"
        value={form.employee_name}
        onChange={handleChange}
      />
      <label >DOB</label>
      <input
        type="date"
        name="employee_dob"
        value={form.employee_dob}
        onChange={handleChange}
      />

      <input
        name="father_name"
        placeholder="Father Name"
        value={form.father_name}
        onChange={handleChange}
      />
      
      <label >Joining date</label>
      <input
        type="date"
        name="joining_date"
        value={form.joining_date}
        onChange={handleChange}
      />

      <input
        name="designation"
        placeholder="Designation"
        value={form.designation}
        onChange={handleChange}
      />

      <label>
        Active:
        <input
          type="checkbox"
          name="is_active"
          checked={form.is_active}
          onChange={handleChange}
        />
      </label>

      <br />
      <br />

      <button onClick={handleSubmit}>{editId ? "Update" : "Add"}</button>

      <hr />

      {employees.map((emp) => (
        <div key={emp.employee_id}>
          <b>{emp.employee_name}</b> - {emp.designation}
          <br />
          DOB: {emp.employee_dob?.split("T")[0]}
          <br />
          Father: {emp.father_name}
          <br />
          Joining: {emp.joining_date?.split("T")[0]}
          <br />
          Status: {emp.is_active ? "Active" : "Inactive"}
          <br />
          <button onClick={() => handleEdit(emp)}>Edit</button>
          <button onClick={() => handleDelete(emp.employee_id)}>Delete</button>
          <hr />
        </div>
      ))}
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>

      <span style={{ margin: "10px" }}>Page {page}</span>

      <button onClick={() => setPage(page + 1)} disabled={!hasMore}>
        Next
      </button>
    </Layout>
  );
};

export default EmployeeMaster;
