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

const Sidebar = ({ strategies, setStrategies, addStrategy, updateStrategy }) => {
  const [editMode, setEditMode] = useState(false);
  const [currentEdit, setCurrentEdit] = useState(null);

  const handleEdit = (strategyId, type, index, item) => {
    setEditMode(true);
    setCurrentEdit({ strategyId, type, index, ...item });
  };

  const handleSaveEdit = (editedItem) => {
    const { strategyId, type, index } = currentEdit;
    updateStrategy(strategyId, type, editedItem, index);
    setEditMode(false);
    setCurrentEdit(null);
  };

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
        onClick={addStrategy}
        variant="contained"
      >
        Add Strategy
      </Button>

      {strategies.map((strategy) => (
        <div
          key={strategy.id}
          style={{
            width: "100%",
            marginTop: 20,
            padding: "0 16px",
            textAlign: "center",
          }}
        >
          <Typography variant="h6">{strategy.name}</Typography>
          <DetailsCall
            addCall={(call) => updateStrategy(strategy.id, "calls", call)}
            editMode={editMode && currentEdit?.type === "calls"}
            editItem={currentEdit}
            onSaveEdit={handleSaveEdit}
          />
          <List>
            {strategy.calls.map((call, index) => (
              <ListItem key={index}>
                <Typography>
                  Call {index + 1}: Position: {call.position}, Strike: $
                  {call.strikePrice}, Premium: ${call.premium}, Number:{" "}
                  {call.number}
                </Typography>
                <Button
                  onClick={() =>
                    handleEdit(strategy.id, "calls", index, call)
                  }
                >
                  Edit
                </Button>
              </ListItem>
            ))}
          </List>
          <DetailsPut
            addPut={(put) => updateStrategy(strategy.id, "puts", put)}
            editMode={editMode && currentEdit?.type === "puts"}
            editItem={currentEdit}
            onSaveEdit={handleSaveEdit}
          />
          <List>
            {strategy.puts.map((put, index) => (
              <ListItem key={index}>
                <Typography>
                  Put {index + 1}: Position: {put.position}, Strike: $
                  {put.strikePrice}, Premium: ${put.premium}, Number:{" "}
                  {put.number}
                </Typography>
                <Button
                  onClick={() =>
                    handleEdit(strategy.id, "puts", index, put)
                  }
                >
                  Edit
                </Button>
              </ListItem>
            ))}
          </List>
          <DetailsStock
            addStock={(stock) => updateStrategy(strategy.id, "stocks", stock)}
            editMode={editMode && currentEdit?.type === "stocks"}
            editItem={currentEdit}
            onSaveEdit={handleSaveEdit}
          />
          <List>
            {strategy.stocks.map((stock, index) => (
              <ListItem key={index}>
                <Typography>
                  Stock {index + 1}: Position: {stock.position}, Strike: $
                  {stock.strikePrice}, Number: {stock.number}
                </Typography>
                <Button
                  onClick={() =>
                    handleEdit(strategy.id, "stocks", index, stock)
                  }
                >
                  Edit
                </Button>
              </ListItem>
            ))}
          </List>
        </div>
      ))}
    </Drawer>
  );
};

export default Sidebar;
