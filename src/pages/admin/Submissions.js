import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

function Submissions() {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    fetch("https://conference-fullstack-backend-project-production.up.railway.app") // ✅ GET API
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched:", data);
        if (Array.isArray(data)) {
          setSubmissions(data);
        } else {
          setSubmissions([]);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const getStatusStyle = (status) => {
    if (status === "Accepted")
      return "bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold";
    if (status === "Rejected")
      return "bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold";
    return "bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold";
  };

  return (
    <Layout role="admin">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        📄 Paper Submissions
      </h2>

      <div className="space-y-6">
        {submissions.length === 0 ? (
          <p className="text-gray-500">No submissions found</p>
        ) : (
          submissions.map((sub) => (
            <div
              key={sub.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all flex justify-between items-start gap-4"
            >
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold mb-2 truncate">{sub.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-3">
                  {sub.abstractText}
                </p>
              </div>

              <span className={getStatusStyle(sub.status)}>
                {sub.status}
              </span>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}

export default Submissions;