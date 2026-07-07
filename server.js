require("dotenv").config();
const express = require("express");
const path = require("path");
const pool = require("./config/db");

const pageRoutes = require("./routes/pageRoutes");
const apiRoutes = require("./routes/apiRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true })); // for HTML form submissions
app.use(express.json()); // for the cart/checkout JSON requests
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", pageRoutes);
app.use("/api", apiRoutes);

// Confirm the MySQL connection works, then start the server
pool
  .query("SELECT 1")
  .then(() => {
    console.log("Connected to MySQL");
    app.listen(PORT, () => console.log(`ThriftHive running at http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect to MySQL:", err.message);
    process.exit(1);
  });
