require("dotenv").config();
const express = require("express");
const path = require("path");
const pool = require("./db.js");

const app = express();

app.use(express.json());

// API routes
app.use("/api/health", require("./routes/health.js"));
app.use("/api/auth", require("./routes/registration.js"));
app.use("/api/documents", require("./routes/documents.js"));
app.use("/api/sponsors", require("./routes/sponsors.js"));


app.use("/api", (req, res) => {
  res.status(404).json({ message: "Not found" });
});


const clientDist = path.join(__dirname, "client", "dist");
app.use(express.static(clientDist));


app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(clientDist, "index.html"));
});

// Check the database connection when the server starts.
pool
  .query("SELECT 1")
  .then(() => console.log("Connected to MySQL"))
  .catch((err) => console.error("MySQL connection failed:", err.message));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
