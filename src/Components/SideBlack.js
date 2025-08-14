import React, { useState } from "react";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import DetailsCall from "./DetailsCall";
import DetailsPut from "./DetailsPut";
import DetailsStock from "./DetailsStock";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";

const SideBlack = () => {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "start",
          mt: 9.2,
          paddingY: 2,
          overflowY: "auto",
          height: "100vh",
        },
      }}
    >
      <Button
        style={{ marginTop: 6 }}
        variant="contained"
      >
        Add Strategy
      </Button>
    </Drawer>
  );
};

export default SideBlack;
