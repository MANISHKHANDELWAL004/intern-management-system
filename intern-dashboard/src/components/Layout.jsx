import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar />
      <div style={{ flex: 1, height: "100vh", overflowY: "auto", overflowX: "hidden" }}>
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;