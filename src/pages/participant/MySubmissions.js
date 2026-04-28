import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

function MySubmissions() {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    fetch("https://conference-fullstack-backend-project-production.up.railway.app")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setSubmissions(data);
        } else {
          setSubmissions([]);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const getStatusStyle = (status) => {
    if (status === "Accepted")
      return "bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold";
    if (status === "Rejected")
      return "bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-semibold";
    return "bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold";
  };

  return (
    <Layout role="participant">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        📊 My Submissions
      </h2>

      <div className="space-y-6">
        {submissions.length === 0 ? (
          <p className="text-gray-500">No submissions yet</p>
        ) : (
          submissions.map((sub) => (
            <div
              key={sub.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-semibold">
                  {sub.title}
                </h3>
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

export default MySubmissions;