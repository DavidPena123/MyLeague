// FOXTROT-189: Only officials can add sponsors.
const pool = require("../db.js");

async function requireOfficial(request, response, next) {
    const userId = Number(request.get("X-User-Id"));

    // No user (not logged in) -> 401
    if (!Number.isInteger(userId) || userId <= 0) {
        return response.status(401).json({ message: "Please log in first." });
    }

    try {
        const [rows] = await pool.execute(
            "SELECT role FROM `user` WHERE id = ?",
            [userId]
        );

        // Logged in, but not an official -> 403
        if (rows.length === 0 || rows[0].role !== "OFFICIAL") {
            return response.status(403).json({ message: "Only league officials can do this." });
        }

        next(); // an official: let the route run
    } catch (error) {
        console.error("Role check failed:", error);
        return response.status(500).json({ message: "Something went wrong. Please try again." });
    }
}

module.exports = requireOfficial;
