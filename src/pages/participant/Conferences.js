import { useEffect, useState } from "react";
import Layout from "../../components/Layout";

function Conferences() {
  const [conferences, setConferences] = useState([]);

  useEffect(() => {
    fetch("https://conference-fullstack-backend-project-production.up.railway.app")
      .then((res) => res.json())
      .then((data) => {
        console.log("Participant Data:", data); // DEBUG
        setConferences(data);
      });
  }, []);

  return (
    <Layout role="participant">
      <h2 className="text-2xl font-bold mb-6">Available Conferences</h2>

      {conferences.length === 0 ? (
        <p>No conferences available</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {conferences.map((conf) => (
            <div key={conf.id} className="bg-white p-4 rounded shadow">
              <h3 className="font-bold">{conf.name}</h3>
              <p>Date: {conf.date}</p>
              <p>Location: {conf.location}</p>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}

export default Conferences;