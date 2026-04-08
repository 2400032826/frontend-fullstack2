import { useState } from "react";
import Layout from "../../components/Layout";

function Schedule() {
  const [sessions, setSessions] = useState([]);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const addSession = (e) => {
    e.preventDefault();

    if (!title || !date || !time) {
      alert("All fields required!");
      return;
    }

    const newSession = {
      id: Date.now(),
      title,
      date,
      time,
    };

    setSessions([...sessions, newSession]);
    setTitle("");
    setDate("");
    setTime("");
  };

  const deleteSession = (id) => {
    setSessions(sessions.filter((session) => session.id !== id));
  };

  return (
    <Layout role="admin">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          🗓 Conference Schedule
        </h2>

        {/* Add Session Form */}
        <form
          onSubmit={addSession}
          className="bg-white p-6 rounded-xl shadow-xl mb-8"
        >
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Session Title"
              className="border p-3 rounded focus:ring-2 focus:ring-blue-400"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="date"
              className="border p-3 rounded focus:ring-2 focus:ring-blue-400"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <input
              type="time"
              className="border p-3 rounded focus:ring-2 focus:ring-blue-400"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          <button className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold">
            Add Session
          </button>
        </form>

        {/* Sessions List */}
        <div className="space-y-6">
          {sessions.length === 0 && (
            <p className="text-gray-500 text-center">
              No sessions added yet.
            </p>
          )}

          {sessions.map((session) => (
            <div
              key={session.id}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-semibold">
                  {session.title}
                </h3>

                <div className="mt-2 flex gap-3">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    📅 {session.date}
                  </span>

                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                    ⏰ {session.time}
                  </span>
                </div>
              </div>

              <button
                onClick={() => deleteSession(session.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Schedule;