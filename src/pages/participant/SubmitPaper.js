import { useState } from "react";
import Layout from "../../components/Layout";

function SubmitPaper() {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ FIXED VALIDATION
    if (!title||  !abstract||  !file) {
      alert("All fields are required!");
      return;
    }

    try {
      const formData = new FormData();

      // ✅ MATCH BACKEND PARAM NAMES EXACTLY
      formData.append("title", title);
      formData.append("abstractText", abstract);   // 🔥 FIXED NAME
      formData.append("file", file);
      formData.append("email", localStorage.getItem("email")); // 🔥 REQUIRED

      const res = await fetch("https://conference-fullstack-backend-project-production.up.railway.app", {
        method: "POST",
        body: formData,
      });

      const data = await res.text();

      console.log("Response:", data);

      if (res.ok) {
        alert("Paper Submitted Successfully 🎉");

        // reset form
        setTitle("");
        setAbstract("");
        setFile(null);
      } else {
        alert("Error: " + data);
      }

    } catch (err) {
      console.error(err);
      alert("Backend connection failed ❌");
    }
  };

  return (
    <Layout role="participant">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          📄 Submit Research Paper
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-xl"
        >
          <div className="mb-4">
            <label className="block font-semibold mb-2">
              Paper Title
            </label>
            <input
              type="text"
              className="w-full border p-3 rounded"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-2">
              Abstract
            </label>
            <textarea
              rows="4"
              className="w-full border p-3 rounded"
              value={abstract}
              onChange={(e) => setAbstract(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2">
              Upload File
            </label>
            <input
              type="file"
              className="w-full border p-2 rounded"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
            Submit Paper
          </button>
        </form>
      </div>
    </Layout>
  );
}

export default SubmitPaper;