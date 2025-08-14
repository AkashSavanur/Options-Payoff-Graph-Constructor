import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Typography,
  Modal,
  TextField,
  FormControl,
  MenuItem,
  Select,
  InputLabel,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

const DetailsStock = ({ addStock, editMode, editItem, onSaveEdit }) => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(editItem?.position || "");
  const [strikePrice, setStrikePrice] = useState(editItem?.strikePrice || "");
  const [number, setNumber] = useState(editItem?.number || "");

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    if (!editMode) {
      setPosition("");
      setStrikePrice("");
      setNumber("");
    }
  };

  useEffect(() => {
    if (editMode) {
      setOpen(true);
      setPosition(editItem.position);
      setStrikePrice(editItem.strikePrice);
      setNumber(editItem.number);
    }
  }, [editMode, editItem]);

  const handleSubmit = () => {
    const optionDetails = { type: "stock", position, strikePrice, number };
    if (editMode) {
      onSaveEdit(optionDetails);
    } else {
      addStock(optionDetails);
    }
    handleClose();
  };

  return (
    <div>
      {!editMode && (
        <Button startIcon={<AddIcon />} variant="outlined" onClick={handleOpen} sx={{ mb: 2 }}>
          Add Stock
        </Button>
      )}
      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 300,
            bgcolor: "background.paper",
            p: 4,
          }}
        >
          <Typography>{editMode ? "Edit Stock Details" : "Enter Stock Details"}</Typography>
          <FormControl fullWidth margin="normal">
            <InputLabel>Position</InputLabel>
            <Select
              value={position}
              label="Position"
              onChange={(e) => setPosition(e.target.value)}
            >
              <MenuItem value="Long">Long</MenuItem>
              <MenuItem value="Short">Short</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            margin="normal"
            label="Price"
            type="number"
            value={strikePrice}
            onChange={(e) => setStrikePrice(e.target.value)}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Number"
            type="number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />
          <Button onClick={handleSubmit} variant="contained" sx={{ mt: 2 }}>
            {editMode ? "Save Changes" : "Submit"}
          </Button>
        </Box>
      </Modal>
    </div>
  );
};

export default DetailsStock;
