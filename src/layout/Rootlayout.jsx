import React from "react";
import { Outlet } from "react-router";
import Navber from "../Shared/Navber";

const Rootlayout = () => {
  return (
    <div>
      <Navber></Navber>
      <Outlet></Outlet>
    </div>
  );
};

export default Rootlayout;
