const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const complaintRoutes = require("./routes/complaints");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);

app.listen(5000,"0.0.0.0", () => {
  console.log("Server running on port 5000");
});
app.get("/", (req, res) => {
  res.send("Backend is running!");
});