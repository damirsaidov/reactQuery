import { Space } from "antd";
import React from "react";
import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div style={{ paddingLeft: "20px", paddingTop: "10px" }}>
      <div>
        <Space>
          <Link to={"/"}>Category</Link>
          <Link to={"/todo"}>Todos</Link>
        </Space>
      </div>
      <Outlet />
    </div>
  );
};

export default Layout;
