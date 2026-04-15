import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <header className="w-full px-6 py-4 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div>
        <h1 className="text-lg font-semibold text-gray-900 tracking-tight">
          Employee Management
        </h1>
      </div>
      <div className="flex items-center gap-4">
  
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-gray-50 border border-gray-100">
          
          <span className="text-sm text-gray-700 font-medium">
            {user || "User"}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-xl text-sm font-medium border border-gray-200 text-gray-700 hover:bg-gray-50 transition-all"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
