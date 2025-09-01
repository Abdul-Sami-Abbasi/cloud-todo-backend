// src/index.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const todoRoutes = require("./routes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
