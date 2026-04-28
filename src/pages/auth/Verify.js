import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Verify() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://conference-fullstack-backend-project-production.up.railway.appy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: localStorage.getItem("email"),
          otp: otp,
        }),
      });

      const data = await res.text();
      console.log(data);

      if (res.ok) {
        alert("Verified successfully ✅");
        navigate("/");
      } else {
        alert("Invalid OTP ❌");
      }

    } catch (err) {
      console.error(err);
      alert("Error verifying OTP");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleVerify} className="bg-white p-6 rounded shadow w-80">

        <h2 className="text-xl mb-4 text-center">Enter OTP</h2>

        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full border p-2 mb-4"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button className="w-full bg-green-600 text-white p-2">
          Verify
        </button>

      </form>
    </div>
  );
}

export default Verify;