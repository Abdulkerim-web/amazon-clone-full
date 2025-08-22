const express = require("express");
const cors = require("cors");
const { Sequelize } = require("sequelize");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST,
  dialect: "mysql"
});

// Test connection
sequelize.authenticate().then(() => {
  console.log("✅ Database connected");
}).catch(err => {
  console.error("❌ Database error:", err);
});

app.get("/", (req, res) => {
  res.send("Amazon Clone Backend Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
