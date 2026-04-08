import { Link } from "react-router-dom";

function Sidebar({ role }) {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-6 space-y-4 hidden md:block">
      <h2 className="text-2xl font-bold mb-8 text-center">Dashboard</h2>

      {role === "participant" && (
        <>
          <Link to="/participant" className="block p-3 rounded hover:bg-gray-700 transition">
            🏠 Home
          </Link>

          <Link to="/participant/conferences" className="block p-3 rounded hover:bg-gray-700 transition">
            📅 Conferences
          </Link>

          <Link to="/participant/submit" className="block p-3 rounded hover:bg-gray-700 transition">
            📄 Submit Paper
          </Link>

          <Link to="/participant/mysubmissions" className="block p-3 rounded hover:bg-gray-700 transition">
            📊 My Submissions
          </Link>
        </>
      )}

      {role === "admin" && (
        <>
          <Link to="/admin" className="block p-3 rounded hover:bg-gray-700 transition">
            🏠 Home
          </Link>

          <Link to="/admin/conferences" className="block p-3 rounded hover:bg-gray-700 transition">
            📅 Conferences
          </Link>

          <Link to="/admin/submissions" className="block p-3 rounded hover:bg-gray-700 transition">
            📄 Submissions
          </Link>

          <Link to="/admin/schedule" className="block p-3 rounded hover:bg-gray-700 transition">
            🗓 Schedule
          </Link>
        </>
      )}
    </div>
  );
}

export default Sidebar;