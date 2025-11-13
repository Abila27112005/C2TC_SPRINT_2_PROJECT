import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { TextField, Button, Box, Typography, Paper } from "@mui/material";

const EditCustomer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    membershipType: ""
  });

  useEffect(() => {
    loadCustomer();
  }, []);

  const loadCustomer = async () => {
    const result = await axios.get(`http://localhost:3000/customers/${id}`);
    setCustomer(result.data);
  };

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:3000/customers/update/${id}`, customer);
    navigate("/");
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom align="center">
        Edit Customer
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
        <Button type="submit" variant="contained" color="success">
          Update Customer
        </Button>
      </Box>
    </Paper>
  );
};

export default EditCustomer;
