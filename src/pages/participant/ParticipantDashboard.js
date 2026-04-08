import Layout from "../../components/Layout";

function ParticipantDashboard() {
  return (
    <Layout role="participant">
      <div>
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Welcome Participant 👋
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
            <h2 className="text-lg font-semibold mb-2 text-blue-600">
              📅 Conferences
            </h2>
            <p className="text-3xl font-bold">2</p>
            <p className="text-gray-500 text-sm mt-2">
              Available conferences
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
            <h2 className="text-lg font-semibold mb-2 text-green-600">
              📄 Submitted Papers
            </h2>
            <p className="text-3xl font-bold">1</p>
            <p className="text-gray-500 text-sm mt-2">
              Papers submitted
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
            <h2 className="text-lg font-semibold mb-2 text-purple-600">
              📊 Status
            </h2>
            <p className="text-3xl font-bold text-green-600">
              Active
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Your account status
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default ParticipantDashboard;