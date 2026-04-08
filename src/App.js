import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Verify from "./pages/auth/Verify";   // ✅ ADDED

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageConferences from "./pages/admin/ManageConferences";
import Submissions from "./pages/admin/Submissions";
import Schedule from "./pages/admin/Schedule";

import ParticipantDashboard from "./pages/participant/ParticipantDashboard";
import Conferences from "./pages/participant/Conferences";
import SubmitPaper from "./pages/participant/SubmitPaper";
import MySubmissions from "./pages/participant/MySubmissions";

function App() {
  return (
    <Router>
      <Routes>
        {/* Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify" element={<Verify />} />  {/* ✅ ADDED */}

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/conferences" element={<ManageConferences />} />
        <Route path="/admin/submissions" element={<Submissions />} />
        <Route path="/admin/schedule" element={<Schedule />} />

        {/* Participant Routes */}
        <Route path="/participant" element={<ParticipantDashboard />} />
        <Route path="/participant/conferences" element={<Conferences />} />
        <Route path="/participant/submit" element={<SubmitPaper />} />
        <Route path="/participant/mysubmissions" element={<MySubmissions />} />
      </Routes>
    </Router>
  );
}

export default App;