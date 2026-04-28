import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

function ManageConferences() {
  const [conferences, setConferences] = useState([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState({});

  // FETCH
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://conference-fullstack-backend-project-production.up.railway.app");
      if (!res.ok) throw new Error("Failed to fetch conferences");
      const data = await res.json();
      console.log("Conferences:", data);
      setConferences(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load conferences ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ADD
  const addConference = async () => {
    console.log("VALUES:", name, date, location);

    if (!name || !date || !location) {
      alert("Fill all fields");
      return;
    }

    setSaving(true);

    try {
      const res = await fetch("https://conference-fullstack-backend-project-production.up.railway.app", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          date: date,
          location: location.trim(),
        }),
      });

      if (!res.ok) throw new Error("Failed to add conference");

      alert("Added Successfully ✅");
      setName("");
      setDate("");
      setLocation("");
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Failed to add conference ❌");
    } finally {
      setSaving(false);
    }
  };

  // DELETE
  const deleteConference = async (id) => {
    if (window.confirm(`Delete "${conferences.find(c => c.id === id)?.name}"?`)) return;

    setDeleting((prev) => ({ ...prev, [id]: true }));

    try {
      // ✅ Fixed template literal
      const res = await fetch(`https://conference-fullstack-backend-project-production.up.railway.app${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        alert("Deleted successfully ✅");
        fetchData();
      } else {
        alert("Failed to delete ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Delete failed ❌");
    } finally {
      setDeleting((prev) => ({ ...prev, [id]: false }));
    }
  };

  return (
    <Layout role="admin">
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
              🎯 Manage Conferences
            </h1>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
              Create, edit, and manage your conference listings with ease
            </p>
          </div>

          {/* Add Form */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">➕ Add New Conference</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Conference Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. React Summit 2024"
                  className="w-full p-5 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 text-lg shadow-sm hover:shadow-md"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={saving}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Date *
                </label>
                <input
                  type="date"
                  className="w-full p-5 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 text-lg shadow-sm hover:shadow-md"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  disabled={saving}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Location *
                </label>
                <input
                  type="text"
                  placeholder="e.g. San Francisco, CA"
                  className="w-full p-5 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 text-lg shadow-sm hover:shadow-md"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  disabled={saving}
                />
              </div>
            </div>

            <button
              onClick={addConference}
              disabled={saving || !name || !date || !location}
              className={`w-full mt-10 py-6 px-8 rounded-2xl text-xl font-bold shadow-xl transition-all duration-300 flex items-center justify-center gap-3 mx-auto max-w-md ${
                saving || !name || !date || !location
                  ? "bg-gray-400 cursor-not-allowed opacity-60 scale-95"
                  : "bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 hover:from-indigo-700 hover:via-purple-700 hover:to-blue-700 hover:scale-105 active:scale-95 hover:shadow-2xl text-white"
              }`}
            >
              {saving ? (
                <>
                  <div className="w-7 h-7 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving Conference...
                </>
              ) : (
                "➕ Create Conference"
              )}
            </button>
          </div>

          {/* Conferences List */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 px-8 py-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-4">
                📋 Conferences List ({conferences.length})
              </h2>
            </div>

            {loading ? (
              <div className="p-16 text-center">
                <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-500 rounded-full animate-spin mx-auto mb-6"></div>
                <h3 className="text-2xl font-semibold text-gray-700 mb-2">Loading...</h3>
                <p className="text-gray-500">Fetching conferences</p>
              </div>
            ) : conferences.length === 0 ? (
              <div className="p-16 text-center">
                <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl flex items-center justify-center">
                  <span className="text-4xl opacity-50">📭</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">No Conferences Yet</h3>
                <p className="text-lg text-gray-600">Create your first conference above!</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100 max-h-[60vh] overflow-y-auto">
                {conferences.map((conf) => (
                  <div key={conf.id} className="p-8 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all duration-300 group">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                          {conf.name}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-3 p-3 bg-indigo-50 rounded-2xl">
                            <span className="text-xl">📅</span>
                            <span className="font-semibold text-gray-800">{conf.date}</span>
                          </div>
                          <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-2xl">
                            <span className="text-xl">📍</span>
                            <span className="font-semibold text-gray-800">{conf.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl">
                          ID: {conf.id}
                        </span>
                        <button
                          onClick={() => deleteConference(conf.id)}
                          disabled={deleting[conf.id]}
                          className={`px-8 py-3 rounded-2xl font-bold transition-all duration-300 flex items-center gap-2 ${
                            deleting[conf.id]
                              ? "bg-gray-400 cursor-not-allowed text-white opacity-75"
                              : "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl text-white"
                          }`}
                        >
                          {deleting[conf.id] ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              Deleting...
                            </>
                          ) : (
                            "🗑️ Delete"
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ManageConferences;