import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

function Conferences() {
  const [conferences, setConferences] = useState([]);
  const [registered, setRegistered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState({});

  // 🔥 FETCH CONFERENCES FROM BACKEND
  useEffect(() => {
    setLoading(true);
    fetch("https://conference-fullstack-backend-project-production.up.railway.app")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch conferences");
        return res.json();
      })
      .then((data) => {
        console.log("Conferences loaded:", data);
        setConferences(data);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load conferences ❌");
      })
      .finally(() => setLoading(false));
  }, []);

  // 🔥 LOAD USER'S REGISTRATIONS
  useEffect(() => {
    const email = localStorage.getItem("email");
    if (!email) return;

    fetch(`https://conference-fullstack-backend-project-production.up.railway.app/${email}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("User registrations:", data);
        const ids = data.map((r) => r.conferenceId);
        setRegistered(ids);
      })
      .catch((err) => console.error("Failed to load registrations:", err));
  }, []);

  // 🔥 REGISTER FOR CONFERENCE
  const handleRegister = async (id) => {
    const email = localStorage.getItem("email");
    
    if (!email) {
      alert("Please login first!");
      return;
    }

    if (registered.includes(id)) {
      alert("Already registered for this conference!");
      return;
    }

    setRegistering((prev) => ({ ...prev, [id]: true }));

    try {
      const res = await fetch("https://conference-fullstack-backend-project-production.up.railway.app", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          conferenceId: id,
          email: email,
        }),
      });

      const data = await res.text();

      if (res.ok) {
        alert("Registered Successfully ✅");
        setRegistered([...registered, id]);
      } else {
        alert(`Registration failed: ${data}`);
      }
    } catch (err) {
      console.error(err);
      alert("Registration failed ❌");
    } finally {
      setRegistering((prev) => ({ ...prev, [id]: false }));
    }
  };

  if (loading) {
    return (
      <Layout role="participant">
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl animate-spin mb-4">🔄</div>
            <p className="text-xl text-gray-600">Loading conferences...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout role="participant">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            🎉 Available Conferences
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing conferences and register for your favorites
          </p>
        </div>

        {conferences.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl text-gray-300 mb-8">📭</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">No conferences available</h2>
            <p className="text-gray-600 max-w-md mx-auto">
              Check back later for upcoming conferences!
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {conferences.map((conf) => (
              <div 
                key={conf.id} 
                className="group bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl border border-white/50 hover:border-blue-200 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl opacity-75">🎤</div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors">
                  {conf.name || conf.title}
                </h3>
                
                <div className="space-y-2 mb-8">
                  <div className="flex items-center gap-2 text-gray-600">
                    <span className="text-lg">📅</span>
                    <span>{conf.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <span className="text-lg">📍</span>
                    <span>{conf.location}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleRegister(conf.id)}
                  disabled={registered.includes(conf.id) || registering[conf.id]}
                  className={`w-full py-4 px-6 rounded-2xl text-lg font-bold transition-all duration-300 transform shadow-lg ${
                    registered.includes(conf.id) || registering[conf.id]
                      ? "bg-gray-400 cursor-not-allowed opacity-75 scale-95"
                      : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 hover:scale-105 active:scale-95 hover:shadow-2xl text-white"
                  }`}
                >
                  {registering[conf.id] 
                    ? "⏳ Registering..." 
                    : registered.includes(conf.id) 
                    ? "✅ Registered" 
                    : "🎫 Register Now"
                  }
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Conferences;