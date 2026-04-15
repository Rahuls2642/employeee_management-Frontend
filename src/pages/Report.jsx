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
      <div className="px-6 py-6 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Report</h1>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div>
            <label className="text-sm text-gray-600">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="input"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="input"
            />
          </div>

          <button
            onClick={() => {
              setPage(1);
              fetchReport();
            }}
            className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-900 transition"
          >
            Search
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Total Present</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index} className="border-t hover:bg-gray-50 transition">
                  <td className="p-4">
                    {item.attendance_date?.split("T")[0]}
                  </td>
                  <td className="p-4 font-medium text-gray-900">
                    {item.total_present}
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
            className="px-4 py-2 border rounded-lg text-sm"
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
