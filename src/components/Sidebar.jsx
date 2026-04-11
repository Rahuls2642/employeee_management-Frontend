import {Link} from "react-router-dom";

const Sidebar = () => {
  return (
    <div>
        <h3>Menu</h3>
         <Link to="/dashboard">Dashboard</Link>
      <br /><br />

      <Link to="/employee">Employee Master</Link>
      <br /><br />

      <Link to="/attendance">Attendance</Link>
      <br /><br />

      <Link to="/report">Report</Link>
    </div>
  )
}

export default Sidebar