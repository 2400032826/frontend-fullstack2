import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="font-bold text-xl tracking-wide">
        🎓 Academic Conference System
      </h1>

      <button
        onClick={handleLogout}
        className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
      >
        Logout
      </button>
    </div>
  );
}

export default Navbar;