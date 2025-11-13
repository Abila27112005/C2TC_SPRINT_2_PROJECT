import React, { useState } from "react";
import axios from "axios";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

const AddCustomer = () => {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    membershipType: ""
  });

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:3000/customers/add", customer);
    navigate("/");
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom align="center">
        Add New Customer
      </Typography>
      <Box component="form" onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {["name", "email", "phone", "address", "city", "membershipType"].map((field) => (
          <TextField
            key={field}
            label={field.toUpperCase()}
            name={field}
            value={customer[field]}
            onChange={handleChange}
            required
          />
        ))}
        <Button type="submit" variant="contained" color="primary">
          Add Customer
        </Button>
      </Box>
    </Paper>
  );
};

export default AddCustomer;
