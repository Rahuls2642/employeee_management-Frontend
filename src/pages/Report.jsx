import { useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../Layout";

export default function Report() {
  const [data, setData] = useState([]);
  const [startDate, setStartDate] = useState("2026-04-01");
  const [endDate, setEndDate] = useState("2026-04-10");
  const [page, setPage] = useState(1);

  const fetchReport = () => {
    API.get(
      `/attendance/report?start_date=${startDate}&end_date=${endDate}&page=${page}&limit=5`
    )
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchReport();
  }, [page]);

  return (
    <Layout>
      <h2>Report</h2>

      {/* Filters */}
      <input
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
      />

      <input
        type="date"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
      />

      <button onClick={fetchReport}>Search</button>

      <hr />

     
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Date</th>
            <th>Total Employee Present</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.attendance_date?.split("T")[0]} {" "}</td>
              <td>{item.total_present}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>

      <span style={{ margin: "10px" }}>Page {page}</span>

      <button onClick={() => setPage(page + 1)}>
        Next
      </button>
      
    </Layout>
  );
}