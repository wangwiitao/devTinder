import React from "react";
import NavBar from "./Nav/NavBar";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";

function Body() {
  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
}

export default Body;
