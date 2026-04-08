import Layout from "../../components/Layout";
import Card from "../../components/Card";

function AdminDashboard() {
  return (
    <Layout role="admin">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <Card title="Total Conferences">
          <p className="text-2xl font-bold">2</p>
        </Card>

        <Card title="Total Submissions">
          <p className="text-2xl font-bold">5</p>
        </Card>

        <Card title="Accepted Papers">
          <p className="text-2xl font-bold">1</p>
        </Card>
      </div>
    </Layout>
  );
}

export default AdminDashboard;