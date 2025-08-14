import React, { useState } from "react";
import Header from "./Header";
import SideBlack from "./SideBlack";
import { LineChart } from "@mui/x-charts/LineChart";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import "../index.css";

const Black = () => {

  return (
    <div className="home">
      <Header />
      <SideBlack />
      </div>
  );
};

export default Black;
