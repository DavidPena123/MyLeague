require("dotenv").config();
const express = require("express");
const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session);
const path = require("path");
const pool = require("./db.js");

const app = express();

app.use(express.json());

// Sessions: remember who is logged in. The store keeps them in a "sessions" table in MySQL,
// which it creates by itself the first time the server starts. Must come before the API routes.
if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET is missing. Add it to .env.");
}
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false, // only create a session once something (like a login) is saved in it
    store: new MySQLStore({}, pool),
    cookie: {
      httpOnly: true, // JavaScript in the browser can't read the cookie
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production", // https only in production
      maxAge: 2 * 60 * 60 * 1000, // 2 hours
    },
  })
);

// API routes. Each new feature adds one line here.
app.use("/api/health", require("./routes/health.js"));
app.use("/api/auth", require("./routes/registration.js"));
app.use("/api/auth", require("./routes/login.js"));
app.use("/api/games", require("./routes/games.js"));
app.use("/api/documents", require("./routes/documents.js"));

// Unknown /api URLs get JSON, not a web page.
app.use("/api", (req, res) => {
  res.status(404).json({ message: "Not found" });
});

// Serve the built React app (created by "npm run build" in Part 5).
const clientDist = path.join(__dirname, "client", "dist");
app.use(express.static(clientDist));

// For any other URL, send the React app, so pages like /login still work when refreshed.
// (This is Express 5 syntax.)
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
