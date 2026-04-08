import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Layout({ children, role }) {
  return (
    <div>
      <Navbar />
      <div className="flex">
        <Sidebar role={role} />
        <div className="flex-1 p-6">{children}</div>
      </div>
    </div>
  );
}

export default Layout;