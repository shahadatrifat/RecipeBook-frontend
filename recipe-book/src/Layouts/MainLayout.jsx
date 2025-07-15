import React from "react";

import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";
import { Toaster } from "react-hot-toast";
import BackToTop from "../components/BackToTop";
const MainLayout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
      <BackToTop></BackToTop>
      <Toaster position="top-center" reverseOrder={false} />
    </div>
  );
};

export default MainLayout;
