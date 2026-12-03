const express = require("express");
const pool = require("../db.js");
const { verifyPassword } = require("../utils/Password.js");

const router = express.Router();

// POST /api/auth/login: check the email and password, then remember who is logged in
router.post("/login", async (req, res) => {
    const { email, password } = req.body || {};

    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
        return res.status(400).json({ message: "Email and password are required." });
    }

    try {
        const [rows] = await pool.execute(
            "SELECT id, role, password_hash FROM `user` WHERE email = ?",
            [email.trim().toLowerCase()]
        );
        const user = rows[0];

        // Same message for an unknown email and a wrong password, so nobody can tell which emails have accounts.
        if (!user || !(await verifyPassword(password, user.password_hash))) {
            return res.status(401).json({ message: "Incorrect email or password." });
        }

        // Later requests read req.session.user to know who is logged in.
        req.session.user = { id: user.id, role: user.role };

        return res.status(200).json({ message: "Logged in", user: { id: user.id, role: user.role } });
    } catch (err) {
        console.error("Login failed:", err);
        return res.status(500).json({ message: "Something went wrong. Please try again." });
    }
});

module.exports = router;