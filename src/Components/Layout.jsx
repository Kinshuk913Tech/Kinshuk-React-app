// components/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Headers";
import Footer from "./Footer";

const Layout = () => {
  return (
  <div className="flex flex-col min-h-screen bg-white">
  {/* <Header /> */}
    

  <main className="grow p-6">
    <Outlet />
  </main>

  <Footer />
</div>
  );
};

export default Layout;