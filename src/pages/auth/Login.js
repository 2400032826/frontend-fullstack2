import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "PARTICIPANT",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Enter all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("https://conference-fullstack-backend-project-production.up.railway.app", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.text();

      console.log("Login response:", data);

      if (res.ok) {

        // ✅ SAVE EMAIL FOR REGISTRATION USE
        localStorage.setItem("email", formData.email);

        alert("Login Successful ✅");

        // ✅ SINGLE NAVIGATION (FIXED)
        if (formData.role === "ADMIN") {
          navigate("/admin");
        } else {
          navigate("/participant");
        }

      } else {
        alert("Invalid credentials ❌");
      }

    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          🎓 Conference Mangement Login Page(KLU)
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full border p-3 mb-4 rounded"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full border p-3 mb-4 rounded"
          value={formData.password}
          onChange={handleChange}
        />

        {/* ROLE SELECT */}
        <select
          name="role"
          className="w-full border p-3 mb-4 rounded"
          value={formData.role}
          onChange={handleChange}
        >
          <option value="PARTICIPANT">Participant</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button
          disabled={loading}
          className="bg-blue-600 text-white w-full py-3 rounded"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm mt-4 text-center">
          Don't have account?{" "}
          <Link to="/register" className="text-blue-600">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;